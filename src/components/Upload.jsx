import { useEffect, useRef, useState } from "react";

const MAX_FILE_SIZE_BYTES = 8 * 1024 * 1024; // 8 MB
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
]);
const ALLOWED_EXTENSIONS = [".pdf", ".jpg", ".jpeg", ".png"];

// Format file size cleanly for display (KB or MB)
function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

// Check MIME type (with extension fallback if browser omits MIME)
function isAllowedFileType(file) {
  if (file.type) {
    return ALLOWED_MIME_TYPES.has(file.type.toLowerCase());
  }
  const lowerName = (file.name || "").toLowerCase();
  return ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
}

// Check if file is an image (MIME type with extension fallback)
function isImageFile(file) {
  if (file.type) {
    return file.type.toLowerCase().startsWith("image/");
  }
  const lowerName = (file.name || "").toLowerCase();
  return [".jpg", ".jpeg", ".png"].some((ext) => lowerName.endsWith(ext));
}

export default function Upload({ onSubmit, isSubmitting }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [validationError, setValidationError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef(null);

  // Create and revoke object URL whenever an image file is selected or removed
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

  function validateAndSelectFile(file) {
    if (!file) return;

    if (!isAllowedFileType(file)) {
      setSelectedFile(null);
      setValidationError(
        "This file type is not supported. Please choose a PDF, JPG, or PNG file."
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setSelectedFile(null);
      setValidationError("This file is too large. Maximum size is 8 MB.");
      return;
    }

    setValidationError("");
    setSelectedFile(file);
  }

  function handleInputChange(event) {
    const file = event.target.files?.[0];
    validateAndSelectFile(file);
    // Reset input value so selecting the same file again still fires onChange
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

  function handleRemove() {
    setSelectedFile(null);
    setValidationError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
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
    <section className="card upload-card" aria-labelledby="upload-heading">
      <h2 id="upload-heading" className="upload-heading">
        Upload your lab report
      </h2>

      <form onSubmit={handleFormSubmit} noValidate>
        <div
          className={isDragging ? "dropzone dropzone-active" : "dropzone"}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="dropzone-icon" aria-hidden="true">
            📄
          </div>
          <p className="dropzone-title">
            Drag and drop your report here, or choose from your phone
          </p>
          <p className="dropzone-hint">
            Supports PDF, JPG, or PNG • Maximum size 8 MB
          </p>

          <label htmlFor="report-file-input" className="sr-only">
            Choose lab report file (PDF, JPG, or PNG)
          </label>
          <input
            ref={fileInputRef}
            id="report-file-input"
            type="file"
            accept="image/*,application/pdf"
            className="file-input-hidden"
            onChange={handleInputChange}
          />

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => fileInputRef.current?.click()}
            disabled={isSubmitting}
          >
            Choose file
          </button>
        </div>

        {validationError && (
          <div className="inline-error" role="alert">
            {validationError}
          </div>
        )}

        {selectedFile && (
          <div className="file-preview" aria-label="Selected file preview">
            <div className="preview-media">
              {isPdf ? (
                <div className="pdf-badge" aria-hidden="true">
                  PDF
                </div>
              ) : (
                previewUrl && (
                  <img
                    src={previewUrl}
                    alt={`Preview of ${selectedFile.name}`}
                    className="preview-thumb"
                  />
                )
              )}

              <div className="preview-meta">
                <p className="preview-name">{selectedFile.name}</p>
                <p className="preview-size">
                  {formatFileSize(selectedFile.size)}
                </p>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={handleRemove}
              disabled={isSubmitting}
            >
              Remove
            </button>
          </div>
        )}

        <div className="upload-actions">
          <button
            type="submit"
            className="btn btn-primary btn-full"
            disabled={!selectedFile || isSubmitting}
          >
            Explain my report
          </button>
        </div>
      </form>
    </section>
  );
}

