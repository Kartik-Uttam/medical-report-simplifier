import { encodeBase64 } from "jsr:@std/encoding@1/base64";

// ---------- Settings ----------
const MAX_BYTES = 8 * 1024 * 1024; // 8 MB, same as frontend
const ALLOWED = ["application/pdf", "image/jpeg", "image/png"];
const MODEL = Deno.env.get("GEMINI_MODEL") ?? "gemini-3.5-flash-lite";

const cors = {
  "Access-Control-Allow-Origin": Deno.env.get("ALLOWED_ORIGIN") ?? "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });

// ---------- Helpers ----------
const num = (x: unknown): number | null => {
  const n = typeof x === "number" ? x : parseFloat(String(x ?? "").replace(/,/g, ""));
  return Number.isFinite(n) ? n : null;
};
const normName = (s: unknown) => String(s ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
const normUnit = (s: unknown) =>
  String(s ?? "").toLowerCase().replace(/\s/g, "").replace(/[µμ]/g, "u");

const parseJSON = (t: string) => JSON.parse(t.replace(/```json|```/g, "").trim());

// ---------- Fallback ranges (used ONLY if the report has no printed range) ----------
// TODO (teammate): verify every row against a trusted source.
const FALLBACK = [
  { names: ["hemoglobin", "haemoglobin", "hb", "hgb"], units: ["g/dl", "gm/dl", "g%"], low: 12, high: 17 },
  { names: ["wbc", "wbccount", "totalwbccount", "totalleucocytecount", "tlc"], units: ["/ul", "cells/ul", "/cumm", "cells/cumm", "/mm3", "cells/mm3"], low: 4000, high: 11000 },
  { names: ["platelets", "plateletcount", "plt"], units: ["/ul", "cells/ul", "/cumm", "cells/cumm", "/mm3"], low: 150000, high: 450000 },
  { names: ["fastingglucose", "fastingbloodsugar", "fbs", "glucosefasting"], units: ["mg/dl"], low: 70, high: 99 },
  { names: ["ldlcholesterol", "ldl", "ldlc"], units: ["mg/dl"], low: 0, high: 100 },
  { names: ["totalcholesterol", "cholesteroltotal", "cholesterol"], units: ["mg/dl"], low: 0, high: 200 },
  { names: ["triglycerides", "tg"], units: ["mg/dl"], low: 0, high: 150 },
  { names: ["tsh", "thyroidstimulatinghormone"], units: ["miu/l", "uiu/ml"], low: 0.4, high: 4.0 },
];

function findFallback(name: unknown, unit: unknown) {
  const n = normName(name);
  const u = normUnit(unit);
  return FALLBACK.find((f) => f.names.includes(n) && f.units.includes(u)) ?? null;
}

// ---------- Status is decided in CODE, never by the AI ----------
function computeStatus(value: number | null, low: number | null, high: number | null) {
  if (value === null || (low === null && high === null)) {
    return { status: "unreadable", severity: "normal", dev: 0 };
  }
  let status = "normal";
  let dev = 0;
  if (low !== null && value < low) {
    status = "low";
    dev = (low - value) / (Math.abs(low) || 1);
  } else if (high !== null && value > high) {
    status = "high";
    dev = (value - high) / (Math.abs(high) || 1);
  }
  const severity = status === "normal" ? "normal" : dev > 0.25 ? "clear" : "slight";
  return { status, severity, dev };
}

// ---------- Safety filter on AI text ----------
const BANNED =
  /\byou (have|are suffering from|may have|might have) (a |an |the )?(\w+ ){0,2}(diabetes|anemia|anaemia|cancer|disease|infection|disorder|deficiency|syndrome)|diagnosed with|prescrib\w*|dosage|\btake (a |an |the )?(\w+ )?(tablet|capsule|pill|medicine|medication|supplement)s?\b|\byou should (take|stop taking|start taking)\b/i;
const SAFE_FALLBACK =
  "This value is outside the usual range. Please discuss it with your doctor.";
const clean = (s: unknown) => {
  const t = typeof s === "string" ? s.trim() : "";
  return !t || BANNED.test(t) ? SAFE_FALLBACK : t;
};

// ---------- Prompts ----------
const EXTRACT_SYSTEM = `You are reading a lab report. Extract every test with name, value, unit, range_low and range_high exactly as printed. Never guess or correct a value. value, range_low and range_high must be plain numbers. If a value is not a plain number (for example "<5" or "Positive") or is unreadable, set it to null. If a range is printed like "13 - 17", range_low is 13 and range_high is 17; for "<100" use range_low null and range_high 100. Return only JSON: {"is_lab_report": true, "tests":[{"name":"","value":0,"unit":"","range_low":null,"range_high":null}]}. If the file is not a lab report return {"is_lab_report": false, "tests": []}. Do not include any patient names or personal details.`;

const EXPLAIN_SYSTEM = `You help ordinary adults understand lab results in plain language. For each test given, write two or three simple sentences: what the test measures, and what a result in that status (low, normal or high) can generally mean. Rules: never name a disease as the person's condition, never recommend medicines, doses, supplements or diets, never say the person "has" anything, keep a calm tone, avoid alarming words. Also write a 2-3 sentence overall summary (mention if some tests could not be read), and 3 to 5 short practical questions the person could ask their doctor, based only on the tests that are not normal. If all tests are normal or none could be judged, give one generic question. Return only JSON: {"explanations":[{"name":"","explanation":""}],"summary":"","questions":[""]} with explanations in exactly the same order as the input tests.`;

// ---------- Gemini call ----------
async function callGemini(parts: unknown[], system: string) {
  const key = Deno.env.get("GEMINI_API_KEY");
  if (!key) throw new Error("MISSING_GEMINI_API_KEY");

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: system }] },
    contents: [{ role: "user", parts }],
    generationConfig: { responseMimeType: "application/json", maxOutputTokens: 8000 },
  });

  const MAX_TRIES = 4;
  for (let attempt = 1; attempt <= MAX_TRIES; attempt++) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body,
      });
      if (res.status === 429) throw new Error("AI_RATE_LIMITED");
      if (!res.ok) {
        console.error("Gemini error", res.status, (await res.text()).slice(0, 300));
        // 5xx (like 503 "high demand") is temporary, so it is worth retrying
        throw new Error(res.status >= 500 ? "AI_BUSY" : "AI_FAILED");
      }
      const data = await res.json();
      const text = (data?.candidates?.[0]?.content?.parts ?? [])
        .map((p: any) => p.text ?? "")
        .join("");
      return parseJSON(text);
    } catch (e) {
      const m = (e as Error).message;
      // Retry only for: busy model, network hiccup, or broken JSON from the AI
      const retryable = m === "AI_BUSY" || e instanceof TypeError || e instanceof SyntaxError;
      if (!retryable || attempt === MAX_TRIES) throw e;
      await new Promise((r) => setTimeout(r, attempt * 1500)); // wait 1.5s, 3s, 4.5s
    }
  }
  throw new Error("AI_FAILED");
}

// ---------- Tiny rate limit: 5 requests/minute per IP ----------
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

// ---------- Main handler ----------
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "SERVER_ERROR" }, 405);

  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (limited(ip)) return json({ error: "RATE_LIMITED" }, 429);

  try {
    const form = await req.formData();
    const file = form.get("file");
    const requestedLanguage = String(form.get("language") ?? "en");
    const languageNames: Record<string, string> = { en: "English", hi: "Hindi", kn: "Kannada", bn: "Bengali" };
    const outputLanguage = languageNames[requestedLanguage] ?? "English";
    if (!(file instanceof File)) return json({ error: "NO_FILE" }, 400);
    if (!ALLOWED.includes(file.type)) return json({ error: "WRONG_TYPE" }, 400);
    if (file.size > MAX_BYTES) return json({ error: "TOO_LARGE" }, 413);

    const b64 = encodeBase64(new Uint8Array(await file.arrayBuffer()));
    const extracted = await callGemini(
      [{ inline_data: { mime_type: file.type, data: b64 } }, { text: "Extract the tests." }],
      EXTRACT_SYSTEM,
    );
    if (!extracted?.is_lab_report || !Array.isArray(extracted.tests) || !extracted.tests.length) {
      // Safe debug info only: a flag and a count, no report content
      console.error("NOT_A_REPORT", "is_lab_report:", extracted?.is_lab_report, "tests:", extracted?.tests?.length ?? 0);
      return json({ error: "NOT_A_REPORT" }, 422);
    }

    let urgent = false;
    const tests = extracted.tests.slice(0, 60).map((t: any) => {
      const value = num(t.value);
      let low = num(t.range_low);
      let high = num(t.range_high);
      if (low === null && high === null) {
        const fb = findFallback(t.name, t.unit);
        if (fb) {
          low = fb.low;
          high = fb.high;
        }
      }
      const s = computeStatus(value, low, high);
      if (s.dev > 0.5) urgent = true;
      return {
        name: String(t.name ?? "").trim() || "Unnamed test",
        value,
        unit: typeof t.unit === "string" ? t.unit : "",
        range_low: low,
        range_high: high,
        status: s.status,
        severity: s.severity,
      };
    });

    const readable = tests.filter((t: any) => t.status !== "unreadable");
    let explanations: any[] = [];
    let summary = "";
    let questions: string[] = [];
    if (readable.length) {
      const unreadableCount = tests.length - readable.length;
      const languageInstruction = outputLanguage === "English"
        ? "Write all explanations, the summary, and doctor questions in English."
        : `Write all explanations, the summary, and doctor questions in ${outputLanguage}. Keep laboratory test names, numeric values, units, and reference ranges unchanged. Do not translate or alter measurements. Preserve the same safe, non-diagnostic medical wording.`;
      const ex = await callGemini(
        [{ text: JSON.stringify({ tests: readable, unreadable_test_count: unreadableCount }) }],
        `${EXPLAIN_SYSTEM}\n\nLANGUAGE REQUIREMENT: ${languageInstruction}`,
      );
      explanations = Array.isArray(ex?.explanations) ? ex.explanations : [];
      summary = clean(ex?.summary);
      questions = (Array.isArray(ex?.questions) ? ex.questions : []).map(clean).slice(0, 5);
    }
    if (!questions.length) questions = ["Are my results normal for my age and health history?"];
    if (!summary) summary = "Some values could not be read clearly. Please review the original report with your doctor.";

    let i = 0;
    const final = tests.map((t: any) =>
      t.status === "unreadable"
        ? { ...t, explanation: "" }
        : { ...t, explanation: clean(explanations[i++]?.explanation) },
    );

    return json({ tests: final, summary, questions_for_doctor: questions, urgent_flag: urgent });
  } catch (e) {
    const msg = (e as Error).message;
    console.error("analyze-report failed:", msg);
    if (msg === "AI_RATE_LIMITED") return json({ error: "RATE_LIMITED" }, 429);
    return json({ error: "SERVER_ERROR" }, 500);
  }
});