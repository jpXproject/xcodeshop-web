'use client';

import React, { useState, useRef } from 'react';
import { Upload, X, Check, AlertCircle } from 'lucide-react';
import { COLORS, SHADOWS } from '@/lib/tokens';
import { supabase } from '@/lib/supabase';

/**
 * ImageUploader Component
 * 
 * Features:
 * - Drag & drop support
 * - File preview
 * - Progress bar
 * - Error handling
 * - Success confirmation
 * 
 * Props:
 * - bucket: 'products' | 'headers' (default: 'products')
 * - onUploadSuccess: callback function
 * - maxSize: max file size in MB (default: 5)
 */
export default function ImageUploader({
  bucket = 'products',
  onUploadSuccess,
  maxSize = 5,
  accepted_formats = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'],
}) {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState('');
  const [fileName, setFileName] = useState('');
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState(''); // 'idle' | 'uploading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('');
  const [uploadedUrl, setUploadedUrl] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  // Handle file selection (from input or drag-drop)
  const handleFileSelect = (file) => {
    if (!file) return;

    // Validate file type
    if (!accepted_formats.includes(file.type)) {
      setErrorMsg(`❌ Format tidak didukung. Gunakan: PNG, JPG, WebP`);
      setStatus('error');
      return;
    }

    // Validate file size
    const fileSizeInMB = file.size / (1024 * 1024);
    if (fileSizeInMB > maxSize) {
      setErrorMsg(`❌ File terlalu besar. Max ${maxSize}MB, file Anda ${fileSizeInMB.toFixed(2)}MB`);
      setStatus('error');
      return;
    }

    setFileName(file.name);
    setErrorMsg('');
    setStatus('idle');

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(file);
  };

  // Click to upload
  const handleFileInputChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  // Drag & drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelect(file);
  };

  // Upload to Supabase
  const handleUpload = async () => {
    if (!fileInputRef.current?.files?.[0]) {
      setErrorMsg('❌ Pilih file terlebih dahulu');
      setStatus('error');
      return;
    }

    const file = fileInputRef.current.files[0];

    setUploading(true);
    setStatus('uploading');
    setProgress(0);

    try {
      // Generate unique filename
      const timestamp = Date.now();
      const randomStr = Math.random().toString(36).substr(2, 9);
      const ext = file.name.split('.').pop();
      const filename = `${timestamp}-${randomStr}.${ext}`;

      console.log(`📤 Uploading to bucket: ${bucket}`);
      console.log(`📁 Filename: ${filename}`);

      // Upload to Supabase storage
      const { data, error } = await supabase.storage
        .from(bucket)
        .upload(filename, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (error) throw error;

      setProgress(50);

      // Get public URL
      const { data: publicData } = supabase.storage
        .from(bucket)
        .getPublicUrl(filename);

      const publicUrl = publicData.publicUrl;

      setProgress(100);
      setUploadedUrl(publicUrl);
      setStatus('success');

      console.log('✅ Upload success:', publicUrl);

      // Call callback
      onUploadSuccess?.({
        url: publicUrl,
        filename: filename,
        originalName: file.name,
        size: file.size,
        type: file.type,
      });

      // Reset after 2 seconds
      setTimeout(() => {
        resetForm();
      }, 2000);
    } catch (err) {
      console.error('❌ Upload error:', err);
      setErrorMsg(`❌ Upload gagal: ${err.message}`);
      setStatus('error');
      setProgress(0);
    } finally {
      setUploading(false);
    }
  };

  const resetForm = () => {
    setPreview('');
    setFileName('');
    setProgress(0);
    setStatus('idle');
    setErrorMsg('');
    setUploadedUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(uploadedUrl);
    alert('✅ URL copied to clipboard!');
  };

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
          style={{ backgroundColor: `#06FFA520`, borderLeft: `4px solid #06FFA5` }}
        >
          <Check size={20} style={{ color: '#06FFA5' }} />
          <p style={{ color: '#06FFA5' }} className="text-sm font-medium">
            ✅ Upload berhasil!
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
            📎 Public URL:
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
              className="px-3 py-2 rounded text-xs font-medium transition-all"
              style={{
                background: COLORS.primary,
                color: 'white',
              }}
              onMouseEnter={(e) => (e.target.style.opacity = '0.8')}
              onMouseLeave={(e) => (e.target.style.opacity = '1')}
            >
              Copy
            </button>
          </div>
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
            {uploading ? '⏳ Uploading...' : '✅ Upload Image'}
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
            ✕ Cancel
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
        <p className="font-medium mb-1">💡 Tips:</p>
        <ul className="space-y-1" style={{ color: COLORS.textMuted }}>
          <li>• Format: PNG (transparent), JPG (photo), WebP (optimized)</li>
          <li>• Max size: {maxSize}MB per file</li>
          <li>• Product images: 600x600px recommended</li>
          <li>• Banners: 1920x600px recommended</li>
        </ul>
      </div>
    </div>
  );
}
