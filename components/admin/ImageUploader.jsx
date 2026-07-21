'use client';

import React, { useState, useRef } from 'react';
import { Upload, X, Check, AlertCircle, Copy, CheckCircle2 } from 'lucide-react';
import { COLORS } from '@/lib/tokens';
import { uploadImage } from '@/lib/storage-service';

/**
 * ImageUploader Component
 *
 * Props:
 * - bucket: 'products' | 'headers' (default: 'products')
 * - folder: optional subfolder (e.g. 'products/puffy-fishy')
 * - onUploadSuccess({ url, path, originalName, size, type })
 * - maxSize: max file size in MB (default 5)
 */
export default function ImageUploader({
  bucket = 'products',
  folder = '',
  onUploadSuccess,
  maxSize = 5,
}) {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('idle'); // 'idle' | 'uploading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('');
  const [uploadedUrl, setUploadedUrl] = useState('');
  const [uploadedPath, setUploadedPath] = useState('');
  const [copied, setCopied] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const accepted_formats = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];

  function handleFileSelect(file) {
    if (!file) return;
    if (!accepted_formats.includes(file.type)) {
      setErrorMsg('Format tidak didukung. Gunakan PNG, JPG, atau WebP.');
      setStatus('error');
      return;
    }
    const fileSizeInMB = file.size / (1024 * 1024);
    if (fileSizeInMB > maxSize) {
      setErrorMsg(`File terlalu besar (${fileSizeInMB.toFixed(2)} MB). Maksimal ${maxSize} MB.`);
      setStatus('error');
      return;
    }

    setFileName(file.name);
    setFileSize(file.size);
    setErrorMsg('');
    setStatus('idle');
    setUploadedUrl('');
    setUploadedPath('');

    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(file);
  }

  function handleFileInputChange(e) {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  }

  function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }
  function handleDragLeave(e) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }
  function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelect(file);
  }

  async function handleUpload() {
    const file = fileInputRef.current?.files?.[0] || preview;
    // Fallback: if user dropped a file but no input ref, we need to re-derive.
    if (!fileInputRef.current?.files?.[0]) {
      setErrorMsg('Pilih file terlebih dahulu.');
      setStatus('error');
      return;
    }
    const actual = fileInputRef.current.files[0];

    setUploading(true);
    setStatus('uploading');
    setProgress(20);
    setErrorMsg('');

    try {
      const { url, path } = await uploadImage({ file: actual, bucket, folder });
      setProgress(100);
      setUploadedUrl(url);
      setUploadedPath(path);
      setStatus('success');

      onUploadSuccess?.({
        url,
        path,
        originalName: actual.name,
        size: actual.size,
        type: actual.type,
      });
    } catch (err) {
      console.error('Upload error:', err);
      setErrorMsg(err.message || 'Upload gagal.');
      setStatus('error');
      setProgress(0);
    } finally {
      setUploading(false);
    }
  }

  function resetForm() {
    setPreview('');
    setFileName('');
    setFileSize(0);
    setProgress(0);
    setStatus('idle');
    setErrorMsg('');
    setUploadedUrl('');
    setUploadedPath('');
    setCopied(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(uploadedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for older browsers
      const ta = document.createElement('textarea');
      ta.value = uploadedUrl;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch {}
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <div className="w-full space-y-4">
      {/* Upload Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
          isDragging ? 'scale-105' : ''
        }`}
        style={{
          borderColor: isDragging ? COLORS.primary : COLORS.border,
          backgroundColor: isDragging ? `${COLORS.primary}15` : `${COLORS.primary}05`,
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileInputChange}
          disabled={uploading}
          accept=".png,.jpg,.jpeg,.webp"
          className="hidden"
        />

        <div className="space-y-2">
          {!preview ? (
            <>
              <Upload size={48} style={{ color: COLORS.primary, margin: '0 auto' }} />
              <p style={{ color: COLORS.text }} className="font-semibold">
                Drag & drop gambar di sini
              </p>
              <p style={{ color: COLORS.textMuted }} className="text-sm">
                atau klik untuk memilih file
              </p>
              <p style={{ color: COLORS.textMuted }} className="text-xs mt-2">
                Format: PNG, JPG, WebP | Max: {maxSize}MB
              </p>
            </>
          ) : (
            <>
              <img
                src={preview}
                alt="Preview"
                className="max-w-xs max-h-48 mx-auto rounded-lg"
              />
              <p style={{ color: COLORS.text }} className="text-sm font-medium mt-2">
                {fileName}
              </p>
            </>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      {uploading && (
        <div className="space-y-2">
          <div
            className="h-2 rounded-full overflow-hidden"
            style={{ backgroundColor: COLORS.border }}
          >
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${progress}%`,
                background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.secondary})`,
              }}
            />
          </div>
          <p style={{ color: COLORS.textMuted }} className="text-xs text-center">
            Uploading... {progress}%
          </p>
        </div>
      )}

      {/* Status Messages */}
      {status === 'error' && errorMsg && (
        <div
          className="flex items-center gap-2 p-3 rounded-lg"
          style={{ backgroundColor: `#FF475720`, borderLeft: `4px solid #FF4757` }}
        >
          <AlertCircle size={20} style={{ color: '#FF4757' }} />
          <p style={{ color: '#FF4757' }} className="text-sm">
            {errorMsg}
          </p>
          <button
            onClick={resetForm}
            className="ml-auto"
            style={{ color: '#FF4757' }}
          >
            <X size={18} />
          </button>
        </div>
      )}

      {status === 'success' && (
        <div
          className="flex items-center gap-2 p-3 rounded-lg"
          style={{ backgroundColor: `${COLORS.success}15`, borderLeft: `4px solid ${COLORS.success}` }}
        >
          <Check size={20} style={{ color: COLORS.success }} />
          <p style={{ color: COLORS.success }} className="text-sm font-medium">
            Upload berhasil.
          </p>
        </div>
      )}

      {/* Uploaded URL */}
      {uploadedUrl && (
        <div
          className="p-4 rounded-lg space-y-2"
          style={{ backgroundColor: `${COLORS.primary}15`, border: `1px solid ${COLORS.primary}` }}
        >
          <p style={{ color: COLORS.textMuted }} className="text-xs font-medium">
            Public URL:
          </p>
          <div className="flex items-center gap-2">
            <code
              className="flex-1 text-xs break-all p-2 rounded"
              style={{ backgroundColor: COLORS.card, color: COLORS.primary }}
            >
              {uploadedUrl}
            </code>
            <button
              onClick={copyToClipboard}
              className="px-3 py-2 rounded text-xs font-medium transition-all flex items-center gap-1.5"
              style={{
                background: COLORS.primary,
                color: 'white',
                opacity: copied ? 0.8 : 1,
              }}
            >
              {copied ? <CheckCircle2 size={13} /> : <Copy size={13} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          {uploadedPath && (
            <p style={{ color: COLORS.textMuted }} className="text-[10px]">
              path: <code>{uploadedPath}</code>
            </p>
          )}
        </div>
      )}

      {/* Upload Button */}
      {preview && !uploading && status !== 'success' && (
        <div className="flex gap-2">
          <button
            onClick={handleUpload}
            disabled={uploading}
            className="flex-1 py-3 rounded-lg font-semibold transition-all"
            style={{
              background: COLORS.primary,
              color: 'white',
              opacity: uploading ? 0.6 : 1,
              cursor: uploading ? 'not-allowed' : 'pointer',
            }}
          >
            {uploading ? 'Uploading...' : 'Upload Image'}
          </button>
          <button
            onClick={resetForm}
            disabled={uploading}
            className="px-4 py-3 rounded-lg font-semibold transition-all"
            style={{
              background: COLORS.card,
              color: COLORS.text,
              border: `1px solid ${COLORS.border}`,
              cursor: uploading ? 'not-allowed' : 'pointer',
            }}
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Info Box */}
      <div
        className="p-3 rounded-lg text-xs"
        style={{
          backgroundColor: `${COLORS.primary}10`,
          borderLeft: `3px solid ${COLORS.primary}`,
          color: COLORS.text,
        }}
      >
        <p className="font-medium mb-1">Tips:</p>
        <ul className="space-y-1" style={{ color: COLORS.textMuted }}>
          <li>• Format: PNG (transparan), JPG (foto), WebP (optimal)</li>
          <li>• Maks {maxSize}MB per file</li>
          <li>• Gambar produk: 600x600 px (rasio 1:1)</li>
          <li>• Banner: 1920x600 px (rasio 16:5)</li>
        </ul>
      </div>
    </div>
  );
}
