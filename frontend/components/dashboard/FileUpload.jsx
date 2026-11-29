"use client";

import { useState, useRef } from "react";

export default function FileUpload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const fileInputRef = useRef(null);

  // Allowed MIME types for PDF and DOCX
  const allowedTypes = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    setError("");
    setStatus("");

    if (!file) return;

    // Validate file type on the frontend before sending to backend
    if (!allowedTypes.includes(file.type)) {
      setError("Invalid file format. Please select a PDF or DOCX file.");
      setSelectedFile(null);
      return;
    }

    // Validate file size (e.g., max 10MB)
    const maxSizeInBytes = 10 * 1024 * 1024;
    if (file.size > maxSizeInBytes) {
      setError("File is too large. Maximum allowed size is 10MB.");
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
  };

  const handleBrowseClick = () => {
    // Programmatically triggers the hidden <input type="file" />
    fileInputRef.current?.click();
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    setStatus("Ready to connect to FastAPI upload endpoint...");
    // Next step: We will wire this to backend/app/routes/documents.py using FormData
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm p-8">
      {/* Hidden native file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".pdf,.docx"
        className="hidden"
      />

      {/* Dropzone / Browse Box */}
      <div
        onClick={handleBrowseClick}
        className="border-2 border-dashed border-slate-300 hover:border-blue-500 hover:bg-blue-50/40 transition-colors rounded-xl p-10 text-center cursor-pointer"
      >
        <div className="mx-auto w-12 h-12 mb-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xl">
          +
        </div>
        <p className="text-slate-800 font-medium text-lg">
          Click to browse your files
        </p>
        <p className="text-slate-500 text-sm mt-1">
          Supports PDF and DOCX documents (Max 10MB)
        </p>
        <button
          type="button"
          className="mt-5 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors"
        >
          Browse Computer
        </button>
      </div>

      {/* Validation Error Display */}
      {error && (
        <div className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Selected File Preview & Action */}
      {selectedFile && (
        <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
          <div className="truncate pr-4">
            <p className="text-sm font-semibold text-slate-800 truncate">
              {selectedFile.name}
            </p>
            <p className="text-xs text-slate-500">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
          <button
            type="button"
            onClick={handleUpload}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition-colors shrink-0"
          >
            Upload Document
          </button>
        </div>
      )}

      {/* Status Message */}
      {status && (
        <p className="mt-4 text-center text-sm text-blue-600 font-medium">
          {status}
        </p>
      )}
    </div>
  );
}