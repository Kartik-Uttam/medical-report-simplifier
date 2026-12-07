import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Camera,
  CheckCircle2,
  FileText,
  FolderOpen,
  Sparkles,
  Trash2,
  UploadCloud,
} from "lucide-react";

const MAX_FILE_SIZE_BYTES = 8 * 1024 * 1024; // 8 MB
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
]);
const ALLOWED_EXTENSIONS = [".pdf", ".jpg", ".jpeg", ".png"];

function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function isAllowedFileType(file) {
  if (file.type) {
    return ALLOWED_MIME_TYPES.has(file.type.toLowerCase());
  }
  const lowerName = (file.name || "").toLowerCase();
  return ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
}

function isImageFile(file) {
  if (file.type) {
    return file.type.toLowerCase().startsWith("image/");
  }
  const lowerName = (file.name || "").toLowerCase();
  return [".jpg", ".jpeg", ".png"].some((ext) => lowerName.endsWith(ext));
}

export default function Upload({
  onSubmit,
  onTrySample,
  isSubmitting,
  reduceEffects,
}) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [validationError, setValidationError] = useState("");
  const [errorKey, setErrorKey] = useState(0);
  const [scanKey, setScanKey] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const cardRef = useRef(null);

  // Create and revoke object URL cleanly for image previews
  useEffect(() => {
    if (!selectedFile || !isImageFile(selectedFile)) {
      setPreviewUrl(null);
      return undefined;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [selectedFile]);

  // Bonus keyboard shortcut: "U" opens the file chooser
  useEffect(() => {
    function handleKeyDown(event) {
      if (isSubmitting) return;
      const tag = event.target?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        event.target?.isContentEditable ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }

      if (event.key.toLowerCase() === "u") {
        event.preventDefault();
        fileInputRef.current?.click();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSubmitting]);

  function validateAndSelectFile(file) {
    if (!file) return;

    if (!isAllowedFileType(file)) {
      setSelectedFile(null);
      setValidationError(
        "This file type is not supported. Please choose a PDF, JPG, or PNG file."
      );
      setErrorKey((prev) => prev + 1);
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setSelectedFile(null);
      setValidationError("This file is too large. Maximum size is 8 MB.");
      setErrorKey((prev) => prev + 1);
      return;
    }

    setValidationError("");
    setSelectedFile(file);
    setScanKey((prev) => prev + 1);
  }

  function handleInputChange(event) {
    const file = event.target.files?.[0];
    validateAndSelectFile(file);
    event.target.value = "";
  }

  function handleDragOver(event) {
    event.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(event) {
    event.preventDefault();
    setIsDragging(false);
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    validateAndSelectFile(file);
  }

  function handleDropzoneKeyDown(event) {
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      fileInputRef.current?.click();
    }
  }

  function handlePointerMove(event) {
    if (reduceEffects || event.pointerType !== "mouse" || !cardRef.current) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    cardRef.current.style.setProperty("--spot-x", `${x}px`);
    cardRef.current.style.setProperty("--spot-y", `${y}px`);

    // Subtle 3D tilt (max 4 deg) on desktop hover
    const rotateY = ((x / rect.width - 0.5) * 8).toFixed(2);
    const rotateX = ((0.5 - y / rect.height) * 8).toFixed(2);
    cardRef.current.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }

  function handlePointerLeave() {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "";
  }

  function handleRemove() {
    setSelectedFile(null);
    setValidationError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (cameraInputRef.current) cameraInputRef.current.value = "";
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    if (!selectedFile || isSubmitting) return;
    onSubmit(selectedFile);
  }

  const isPdf =
    selectedFile &&
    (selectedFile.type === "application/pdf" ||
      selectedFile.name.toLowerCase().endsWith(".pdf"));

  return (
    <div className="upload-tilt-wrap">
      <section
        ref={cardRef}
        className="glass-card spotlight-surface upload-card"
        aria-labelledby="upload-heading"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="upload-card-header">
          <h2 id="upload-heading" className="upload-heading">
            Upload your lab report
          </h2>
          <span className="upload-formats-pill">PDF, JPG, PNG • 8 MB max</span>
        </div>

        <form onSubmit={handleFormSubmit} noValidate>
          <div
            className={
              isDragging
                ? "dropzone scanner-corners dropzone-active"
                : "dropzone scanner-corners"
            }
            tabIndex={0}
            role="region"
            aria-label="Report file dropzone. Press Enter or Space to choose a file."
            onKeyDown={handleDropzoneKeyDown}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {isDragging && !reduceEffects && (
              <div className="scan-beam-line scan-beam-loop" aria-hidden="true" />
            )}

            <div className="dropzone-icon-wrap" aria-hidden="true">
              <UploadCloud size={28} />
            </div>

            <p className="dropzone-title">
              {isDragging
                ? "Drop your report here"
                : "Drag & drop your report here"}
            </p>
            <p className="dropzone-hint">
              Works with phone camera photos or lab PDFs
            </p>

            <label htmlFor="report-file-input" className="sr-only">
              Choose lab report file (PDF, JPG, or PNG)
            </label>
            <input
              ref={fileInputRef}
              id="report-file-input"
              type="file"
              accept="image/*,application/pdf"
              className="sr-only"
              onChange={handleInputChange}
            />

            <label htmlFor="report-camera-input" className="sr-only">
              Take a photo of your lab report
            </label>
            <input
              ref={cameraInputRef}
              id="report-camera-input"
              type="file"
              accept="image/*"
              capture="environment"
              className="sr-only"
              onChange={handleInputChange}
            />

            <div className="upload-picker-row">
              <button
                type="button"
                className="btn btn-secondary btn-camera-mobile"
                onClick={() => cameraInputRef.current?.click()}
                disabled={isSubmitting}
              >
                <Camera size={18} aria-hidden="true" />
                <span>Take a photo</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => fileInputRef.current?.click()}
                disabled={isSubmitting}
              >
                <FolderOpen size={18} aria-hidden="true" />
                <span>Choose file</span>
              </button>
            </div>

            <p className="upload-tip">
              Tip: a clear, flat photo in good light works best.
            </p>
          </div>

          {validationError && (
            <div key={errorKey} className="inline-error" role="alert">
              <AlertCircle size={18} aria-hidden="true" />
              <span>{validationError}</span>
            </div>
          )}

          {selectedFile && (
            <div className="file-preview" aria-label="Selected file preview">
              <div className="preview-media">
                {isPdf ? (
                  <div className="pdf-badge" aria-hidden="true">
                    <FileText size={20} />
                    <span>PDF</span>
                  </div>
                ) : (
                  previewUrl && (
                    <div className="preview-thumb-box">
                      <img
                        src={previewUrl}
                        alt={`Preview of ${selectedFile.name}`}
                        className="preview-thumb"
                      />
                      {!reduceEffects && (
                        <div
                          key={scanKey}
                          className="scan-beam-line scan-beam-once"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  )
                )}

                <div className="preview-meta">
                  <p className="preview-name">{selectedFile.name}</p>
                  <div className="preview-sub">
                    <span className="mono-num">
                      {formatFileSize(selectedFile.size)}
                    </span>
                    <span className="ready-pill">
                      <CheckCircle2 size={13} aria-hidden="true" />
                      <span>Ready to analyze</span>
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={handleRemove}
                disabled={isSubmitting}
              >
                <Trash2 size={16} aria-hidden="true" />
                <span>Remove</span>
              </button>
            </div>
          )}

          <div
            className={
              selectedFile
                ? "upload-cta-wrap upload-cta-sticky"
                : "upload-cta-wrap"
            }
          >
            <button
              type="submit"
              className="btn btn-primary btn-lg btn-full"
              disabled={!selectedFile || isSubmitting}
            >
              <span>Explain my report</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>

          {selectedFile && (
            <div className="mobile-sticky-cta-spacer" aria-hidden="true" />
          )}

          <div className="upload-secondary-action">
            <button
              type="button"
              className="btn btn-text"
              onClick={onTrySample}
              disabled={isSubmitting}
            >
              <Sparkles size={16} aria-hidden="true" />
              <span>Try with a sample report</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
