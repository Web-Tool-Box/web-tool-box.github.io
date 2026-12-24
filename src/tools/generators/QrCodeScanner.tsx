'use client';

import React, { useState, useRef } from 'react';
import jsQR from 'jsqr';
import QRCode from 'qrcode';
import { Upload, Copy, Check, ScanLine, Sparkles, AlertCircle, ExternalLink } from 'lucide-react';

export default function QrCodeScanner() {
  const [scannedText, setScannedText] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [decoding, setDecoding] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const decodeImageDataUrl = async (dataUrl: string) => {
    setDecoding(true);
    setErrorMsg(null);
    setScannedText(null);
    setPreviewUrl(dataUrl);

    try {
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Could not load the selected image file.'));
        img.src = dataUrl;
      });

      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) throw new Error('Canvas 2D context is unavailable.');

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

      // 1. Primary cross-browser pixel decoding via jsQR
      const result = jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: 'attemptBoth',
      });

      if (result?.data) {
        setScannedText(result.data);
        return;
      }

      // 2. Fallback to native BarcodeDetector when supported (e.g., dense/angled codes)
      if ('BarcodeDetector' in window) {
        try {
          const detector = new (window as any).BarcodeDetector({ formats: ['qr_code'] });
          const barcodes = await detector.detect(canvas);
          if (barcodes.length > 0 && barcodes[0].rawValue) {
            setScannedText(barcodes[0].rawValue);
            return;
          }
        } catch {
          // Ignore BarcodeDetector failure and show clear message below
        }
      }

      setErrorMsg('No QR code could be detected in this image. Try cropping closer to the QR code or uploading a higher-contrast image.');
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to decode the uploaded image.');
    } finally {
      setDecoding(false);
    }
  };

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        decodeImageDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleLoadSample = async () => {
    const sampleDataUrl = await QRCode.toDataURL('https://web-tool-box.github.io/tools/qr-code-scanner/', {
      width: 280,
      margin: 2,
    });
    await decodeImageDataUrl(sampleDataUrl);
  };

  const handleCopy = () => {
    if (scannedText) {
      navigator.clipboard.writeText(scannedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isUrl = scannedText ? /^https?:\/\//i.test(scannedText.trim()) : false;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          In-Browser Pixel Decoder (PNG, JPG, WebP, SVG)
        </span>
        <button
          onClick={handleLoadSample}
          className="inline-flex items-center gap-1.5 text-xs text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Test with Sample QR Image</span>
        </button>
      </div>

      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const f = e.dataTransfer.files?.[0];
          if (f) handleFile(f);
        }}
        className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-500 rounded-3xl p-8 text-center cursor-pointer transition-colors bg-slate-50/50 dark:bg-slate-950/50 space-y-3"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          className="hidden"
        />
        {previewUrl ? (
          <img
            src={previewUrl}
            alt="Uploaded QR code preview"
            className="w-36 h-36 object-contain mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white p-2"
          />
        ) : (
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
            <ScanLine className="w-7 h-7" />
          </div>
        )}
        <div>
          <p className="font-bold text-sm text-slate-800 dark:text-slate-200 flex items-center justify-center gap-2">
            <Upload className="w-4 h-4 text-indigo-500" />
            <span>{decoding ? 'Decoding QR pixels...' : 'Upload or drop a QR code image to scan'}</span>
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Decoded locally via HTML5 Canvas + jsQR in every browser (nothing uploaded)
          </p>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {scannedText && (
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Decoded Content
            </span>
            <div className="flex items-center gap-2">
              {isUrl && (
                <a
                  href={scannedText.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open URL</span>
                </a>
              )}
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
          </div>
          <p className="font-mono text-sm font-bold text-slate-800 dark:text-slate-200 break-all select-all">
            {scannedText}
          </p>
        </div>
      )}
    </div>
  );
}
