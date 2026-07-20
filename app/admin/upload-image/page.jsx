'use client';

import React, { useState } from 'react';
import { COLORS, SHADOWS } from '@/lib/tokens';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminTopbar from '@/components/admin/AdminTopbar';
import ImageUploader from '@/components/admin/ImageUploader';
import Button from '@/components/ui/Button';

export default function UploadImagePage() {
  const [uploadType, setUploadType] = useState('products'); // 'products' or 'headers'
  const [uploadHistory, setUploadHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const handleUploadSuccess = (fileData) => {
    console.log('✅ File uploaded:', fileData);

    // Add to history
    setUploadHistory((prev) => [
      {
        id: Date.now(),
        originalName: fileData.originalName,
        url: fileData.url,
        bucket: uploadType,
        size: (fileData.size / 1024).toFixed(2),
        timestamp: new Date().toLocaleString('id-ID'),
      },
      ...prev,
    ]);

    // Show success notification
    alert(`✅ ${fileData.originalName} berhasil diupload!\n\nURL: ${fileData.url}`);
  };

  return (
    <div className="flex h-screen" style={{ background: COLORS.bg }}>
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <AdminTopbar title="Upload Gambar" />

        {/* Content */}
        <div className="flex-1 overflow-auto p-6 space-y-6">
          {/* Tab Selection */}
          <div className="flex gap-3">
            <button
              onClick={() => setUploadType('products')}
              className="px-4 py-2 rounded-lg font-medium transition-all"
              style={{
                background: uploadType === 'products' ? COLORS.primary : COLORS.card,
                color: uploadType === 'products' ? '#FFFFFF' : COLORS.text,
                border: `1px solid ${uploadType === 'products' ? 'transparent' : COLORS.border}`,
              }}
            >
              📦 Gambar Produk
            </button>
            <button
              onClick={() => setUploadType('headers')}
              className="px-4 py-2 rounded-lg font-medium transition-all"
              style={{
                background: uploadType === 'headers' ? COLORS.primary : COLORS.card,
                color: uploadType === 'headers' ? '#FFFFFF' : COLORS.text,
                border: `1px solid ${uploadType === 'headers' ? 'transparent' : COLORS.border}`,
              }}
            >
              🎨 Gambar Header/Banner
            </button>
          </div>

          {/* Upload Card */}
          <div
            className="rounded-2xl p-6"
            style={{
              background: COLORS.card,
              border: `1px solid ${COLORS.border}`,
              boxShadow: SHADOWS.md,
            }}
          >
            <h2 className="text-xl font-bold mb-4" style={{ color: COLORS.text }}>
              {uploadType === 'products' ? '📦 Upload Gambar Produk' : '🎨 Upload Gambar Header'}
            </h2>

            <p style={{ color: COLORS.textMuted }} className="text-sm mb-6">
              {uploadType === 'products'
                ? 'Upload gambar produk Fish It dan Robux. Format: PNG, JPG. Ukuran ideal: 600x600px'
                : 'Upload banner atau header gambar. Format: PNG, JPG. Ukuran ideal: 1920x600px'}
            </p>

            <ImageUploader
              bucket={uploadType}
              onUploadSuccess={handleUploadSuccess}
              maxSize={10}
            />
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              className="p-4 rounded-lg"
              style={{
                background: `${COLORS.primary}15`,
                border: `1px solid ${COLORS.primary}`,
              }}
            >
              <h3 style={{ color: COLORS.primary }} className="font-bold text-sm mb-2">
                📝 Format Gambar
              </h3>
              <ul style={{ color: COLORS.textMuted }} className="text-xs space-y-1">
                <li>✅ PNG - Untuk gambar dengan transparency</li>
                <li>✅ JPG - Untuk foto dan gambar berwarna</li>
                <li>✅ WebP - Optimized format (recommended)</li>
                <li>❌ SVG - Gunakan untuk icons saja</li>
              </ul>
            </div>

            <div
              className="p-4 rounded-lg"
              style={{
                background: `${COLORS.secondary}15`,
                border: `1px solid ${COLORS.secondary}`,
              }}
            >
              <h3 style={{ color: COLORS.secondary }} className="font-bold text-sm mb-2">
                📏 Ukuran Ideal
              </h3>
              <ul style={{ color: COLORS.textMuted }} className="text-xs space-y-1">
                <li>📦 Produk: 600x600px (square)</li>
                <li>🎨 Header: 1920x600px (wide)</li>
                <li>🏞️ Banner: 1200x400px (medium)</li>
                <li>💾 Max size: 10MB per file</li>
              </ul>
            </div>
          </div>

          {/* Upload History */}
          <div>
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="flex items-center gap-2 font-semibold mb-3"
              style={{ color: COLORS.text }}
            >
              📋 Riwayat Upload ({uploadHistory.length})
              <span style={{ color: COLORS.textMuted }}>
                {showHistory ? '▼' : '▶'}
              </span>
            </button>

            {showHistory && uploadHistory.length > 0 && (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {uploadHistory.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-lg flex items-center gap-3"
                    style={{
                      background: COLORS.card,
                      border: `1px solid ${COLORS.border}`,
                    }}
                  >
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-sm font-medium truncate"
                        style={{ color: COLORS.text }}
                      >
                        {item.originalName}
                      </p>
                      <p className="text-xs" style={{ color: COLORS.textMuted }}>
                        {item.bucket} • {item.size} KB • {item.timestamp}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(item.url);
                        alert('✅ URL copied!');
                      }}
                      className="px-2 py-1 text-xs rounded"
                      style={{
                        background: COLORS.primary,
                        color: 'white',
                      }}
                    >
                      Copy URL
                    </button>
                  </div>
                ))}
              </div>
            )}

            {showHistory && uploadHistory.length === 0 && (
              <p style={{ color: COLORS.textMuted }} className="text-sm text-center py-4">
                Belum ada file yang diupload
              </p>
            )}
          </div>

          {/* Database Integration Info */}
          <div
            className="p-4 rounded-lg"
            style={{
              background: `${COLORS.primary}10`,
              border: `1px solid ${COLORS.primary}`,
            }}
          >
            <h3 style={{ color: COLORS.primary }} className="font-bold text-sm mb-2">
              💡 Cara Menggunakan URL di Database
            </h3>
            <div
              className="text-xs p-3 rounded mt-2"
              style={{
                background: COLORS.card,
                color: COLORS.text,
                fontFamily: 'monospace',
              }}
            >
              <p className="mb-2">1. Copy URL dari upload history di atas</p>
              <p className="mb-2">2. Update produk di database:</p>
              <code style={{ color: COLORS.primary }}>
                UPDATE products SET image_url = '[PASTE_URL_HERE]'
                <br />
                WHERE id = [PRODUCT_ID];
              </code>
              <p className="mt-2">3. Atau update via Supabase dashboard langsung</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
