import { createClient } from "@supabase/supabase-js";
import fakeResult from "../data/fakeResult";

const KNOWN_ERROR_CODES = new Set([
  "NO_FILE",
  "WRONG_TYPE",
  "TOO_LARGE",
  "NOT_A_REPORT",
  "RATE_LIMITED",
  "SERVER_ERROR",
  "TIMEOUT",
]);

const REQUEST_TIMEOUT_MS = 60000;
const FAKE_DELAY_MS = 3500;

let supabaseClient = null;

// Lazily create the Supabase client so missing keys do not crash fake-data mode
function getSupabaseClient() {
  if (supabaseClient) return supabaseClient;

  const url = import.meta.env.VITE_SUPABASE_URL;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return null;
  }

  supabaseClient = createClient(url, anonKey);
  return supabaseClient;
}

// Custom error carrying a known backend/client error code
export class ReportApiError extends Error {
  constructor(code, message) {
    super(message || code);
    this.name = "ReportApiError";
    this.code = KNOWN_ERROR_CODES.has(code) ? code : "SERVER_ERROR";
  }
}

// Ensure missing or unexpected response fields never break the UI
function normalizeReportResponse(raw) {
  const safeTests = Array.isArray(raw?.tests)
    ? raw.tests.map((test) => {
        const status = ["low", "normal", "high", "unreadable"].includes(
          test?.status
        )
          ? test.status
          : "unreadable";

        const severity = ["normal", "slight", "clear"].includes(test?.severity)
          ? test.severity
          : "normal";

        return {
          name:
            typeof test?.name === "string" && test.name.trim()
              ? test.name.trim()
              : "Unnamed test",
          value: typeof test?.value === "number" ? test.value : null,
          unit: typeof test?.unit === "string" ? test.unit : "",
          range_low:
            typeof test?.range_low === "number" ? test.range_low : null,
          range_high:
            typeof test?.range_high === "number" ? test.range_high : null,
          status,
          severity,
          explanation:
            typeof test?.explanation === "string" ? test.explanation : "",
        };
      })
    : [];

  const safeQuestions = Array.isArray(raw?.questions_for_doctor)
    ? raw.questions_for_doctor.filter(
        (item) => typeof item === "string" && item.trim().length > 0
      )
    : [];

  return {
    tests: safeTests,
    summary:
      typeof raw?.summary === "string" && raw.summary.trim()
        ? raw.summary
        : "Your report has been processed. Please review each test below with your doctor.",
    questions_for_doctor: safeQuestions,
    urgent_flag: Boolean(raw?.urgent_flag),
  };
}

// Wait helper that cleans up properly if the caller aborts (e.g. unmount)
function waitWithAbort(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }

    const timer = setTimeout(() => {
      cleanup();
      resolve();
    }, ms);

    function onAbort() {
      clearTimeout(timer);
      cleanup();
      reject(new DOMException("Aborted", "AbortError"));
    }

    function cleanup() {
      signal?.removeEventListener("abort", onAbort);
    }

    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

// Extract { error: "CODE" } from error.context.json() per backend contract
async function extractErrorCode(error) {
  try {
    if (error?.context && typeof error.context.json === "function") {
      const payload = await error.context.json();
      if (payload?.error && KNOWN_ERROR_CODES.has(payload.error)) {
        return payload.error;
      }
    }
  } catch {
    // Ignore JSON parse failures and fall back to SERVER_ERROR
  }
  return "SERVER_ERROR";
}

/**
 * Return normalized sample data immediately for the "Try with a sample report" button.
 */
export function getSampleReport() {
  return normalizeReportResponse(fakeResult);
}

/**
 * Send a lab report file to the "analyze-report" Supabase Edge Function
 * (or return sample data after ~3.5s when VITE_USE_FAKE_DATA is "true").
 */
export async function analyzeReport(file, { signal, language = "en" } = {}) {
  if (!file) {
    throw new ReportApiError("NO_FILE");
  }

  const useFakeData = import.meta.env.VITE_USE_FAKE_DATA === "true";
  if (useFakeData) {
    await waitWithAbort(FAKE_DELAY_MS, signal);
    return normalizeReportResponse(fakeResult);
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new ReportApiError("SERVER_ERROR");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("language", language);

  let timedOut = false;
  let timeoutId;

  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      timedOut = true;
      reject(new ReportApiError("TIMEOUT"));
    }, REQUEST_TIMEOUT_MS);
  });

  const abortPromise = new Promise((_, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    signal?.addEventListener(
      "abort",
      () => reject(new DOMException("Aborted", "AbortError")),
      { once: true }
    );
  });

  try {
    const invokePromise = supabase.functions.invoke("analyze-report", {
      body: formData,
    });

    const { data, error } = await Promise.race([
      invokePromise,
      timeoutPromise,
      abortPromise,
    ]);

    if (error) {
      const code = await extractErrorCode(error);
      throw new ReportApiError(code);
    }

    if (data?.error && KNOWN_ERROR_CODES.has(data.error)) {
      throw new ReportApiError(data.error);
    }

    return normalizeReportResponse(data);
  } catch (err) {
    if (err?.name === "AbortError") {
      throw err;
    }
    if (timedOut || err?.code === "TIMEOUT") {
      throw new ReportApiError("TIMEOUT");
    }
    if (err instanceof ReportApiError) {
      throw err;
    }
    throw new ReportApiError("SERVER_ERROR");
  } finally {
    clearTimeout(timeoutId);
  }
}

