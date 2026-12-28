'use client';

import React, { useRef } from 'react';
import { LabelData, LabelFontSizes, LabelPreset, PrintMode } from '../types/label';

interface LabelControlsProps {
  activeLabel: LabelData;
  showLogo: boolean;
  showCutGuides: boolean;
  fontSizes: LabelFontSizes;
  logoUrl: string | null;
  logoError: string | null;
  preset: LabelPreset;
  modeCetak: PrintMode;
  activeSlot: number;
  onToggleShowLogo: () => void;
  onToggleShowCutGuides: () => void;
  onUpdateFontSize: <K extends keyof LabelFontSizes>(key: K, value: number) => void;
  onResetFontSizes: () => void;
  onUploadLogo: (file: File) => void;
  onClearLogo: () => void;
  onUpdateField: <K extends keyof LabelData>(field: K, value: LabelData[K]) => void;
  onApplyPreset: (preset: LabelPreset) => void;
  onChangeModeCetak: (mode: PrintMode) => void;
  onSelectSlot: (index: number) => void;
  onDuplicateToAllSlots: () => void;
  onExportPdf: () => void;
  onExportPngStub: () => void;
  onCopyFigmaSpecStub: () => void;
}

export function LabelControls({
  activeLabel,
  showLogo,
  showCutGuides,
  fontSizes,
  logoUrl,
  logoError,
  preset,
  modeCetak,
  activeSlot,
  onToggleShowLogo,
  onToggleShowCutGuides,
  onUpdateFontSize,
  onResetFontSizes,
  onUploadLogo,
  onClearLogo,
  onUpdateField,
  onApplyPreset,
  onChangeModeCetak,
  onSelectSlot,
  onDuplicateToAllSlots,
  onExportPdf,
  onExportPngStub,
  onCopyFigmaSpecStub,
}: LabelControlsProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadLogo(file);
    }
    e.target.value = '';
  };

  return (
    <aside className="print:hidden w-full lg:w-[340px] lg:h-full lg:min-h-0 shrink-0 bg-white border-r border-slate-200 flex flex-col">
      {/* App Header */}
      <div className="p-4 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
        <div>
          <h1 className="text-sm font-bold text-slate-900">Label Punggung Arsip</h1>
          <p className="text-xs text-slate-500">Perum BULOG Kanwil Aceh</p>
        </div>
        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-blue-50 text-[#144A8F] border border-blue-100">
          4.4×17.2 cm
        </span>
      </div>

      {/* Scrollable Form Controls */}
      <div className="p-4 space-y-5 flex-1 min-h-0 overflow-y-auto">
        {/* 1. IDENTITAS & KATEGORI */}
        <section className="space-y-3">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            1. Identitas &amp; Kategori
          </h2>

          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-700">Tampilkan Logo BULOG</span>
            <button
              type="button"
              role="switch"
              aria-checked={showLogo}
              onClick={onToggleShowLogo}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                showLogo ? 'bg-[#144A8F]' : 'bg-slate-300'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
                  showLogo ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-700">
              Unggah Logo (PNG, JPG, SVG)
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept=".png,.jpg,.jpeg,.svg,image/png,image/jpeg,image/svg+xml"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-md transition"
              >
                Pilih Berkas Logo
              </button>
              <button
                type="button"
                onClick={onClearLogo}
                disabled={!logoUrl}
                className="px-3 py-1.5 text-xs font-medium text-slate-600 bg-white hover:bg-slate-50 border border-slate-300 rounded-md disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                Hapus
              </button>
            </div>
            {logoError ? (
              <p className="text-[11px] text-red-600">{logoError}</p>
            ) : (
              <p className="text-[11px] text-slate-500">
                {logoUrl
                  ? 'Logo tersimpan lokal di memori/IndexedDB.'
                  : 'Belum ada logo diunggah. Disimpan lokal di memori/IndexedDB.'}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label
              htmlFor="input-kategori"
              className="block text-xs font-medium text-slate-700"
            >
              Kategori / Unit Kerja
            </label>
            <input
              id="input-kategori"
              type="text"
              value={activeLabel.kategori}
              onChange={(e) => onUpdateField('kategori', e.target.value)}
              placeholder="Contoh: PEMASARAN"
              className="w-full px-2.5 py-1.5 text-xs text-slate-900 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#144A8F]/30 focus:border-[#144A8F]"
            />
          </div>
        </section>

        <hr className="border-slate-200" />

        {/* 2. KONTEN ARSIP UTAMA */}
        <section className="space-y-3">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            2. Konten Arsip Utama
          </h2>

          <div className="space-y-1">
            <span className="block text-xs font-medium text-slate-700">Preset Tata Letak</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onApplyPreset('filled')}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition ${
                  preset === 'filled'
                    ? 'border-[#144A8F] bg-blue-50 text-[#144A8F]'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Template Terisi
              </button>
              <button
                type="button"
                onClick={() => onApplyPreset('blank')}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition ${
                  preset === 'blank'
                    ? 'border-[#144A8F] bg-blue-50 text-[#144A8F]'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Template Kosong
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="input-judul" className="block text-xs font-medium text-slate-700">
              Judul Utama
            </label>
            <input
              id="input-judul"
              type="text"
              value={activeLabel.judul}
              onChange={(e) => onUpdateField('judul', e.target.value)}
              placeholder="Contoh: ADMINISTRASI SIMIRAH"
              className="w-full px-2.5 py-1.5 text-xs text-slate-900 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#144A8F]/30 focus:border-[#144A8F]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="input-subjudul" className="block text-xs font-medium text-slate-700">
              Subjudul
            </label>
            <input
              id="input-subjudul"
              type="text"
              value={activeLabel.subjudul}
              onChange={(e) => onUpdateField('subjudul', e.target.value)}
              placeholder="Contoh: DOKUMEN & ARSIP MITRA"
              className="w-full px-2.5 py-1.5 text-xs text-slate-900 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#144A8F]/30 focus:border-[#144A8F]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label htmlFor="input-bulan" className="block text-xs font-medium text-slate-700">
                Bulan
              </label>
              <input
                id="input-bulan"
                type="text"
                value={activeLabel.bulan}
                onChange={(e) => onUpdateField('bulan', e.target.value)}
                placeholder="DESEMBER"
                className="w-full px-2.5 py-1.5 text-xs text-slate-900 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#144A8F]/30 focus:border-[#144A8F]"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="input-tahun" className="block text-xs font-medium text-slate-700">
                Tahun
              </label>
              <input
                id="input-tahun"
                type="text"
                value={activeLabel.tahun}
                onChange={(e) => onUpdateField('tahun', e.target.value)}
                placeholder="2026"
                className="w-full px-2.5 py-1.5 text-xs text-slate-900 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#144A8F]/30 focus:border-[#144A8F]"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="input-kode" className="block text-xs font-medium text-slate-700">
              Kode Arsip (Opsional)
            </label>
            <input
              id="input-kode"
              type="text"
              value={activeLabel.kodeArsip}
              onChange={(e) => onUpdateField('kodeArsip', e.target.value)}
              placeholder="Contoh: ORD-01"
              className="w-full px-2.5 py-1.5 text-xs text-slate-900 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#144A8F]/30 focus:border-[#144A8F]"
            />
          </div>

          {/* Font Size Sliders */}
          <div className="pt-2 space-y-2.5 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-700">Ukuran Font</span>
              <button
                type="button"
                onClick={onResetFontSizes}
                className="text-[11px] font-medium text-[#144A8F] hover:underline"
              >
                Reset Ukuran Font
              </button>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-600">
                <label htmlFor="font-category">Kategori</label>
                <span className="font-mono">{fontSizes.category}px</span>
              </div>
              <input
                id="font-category"
                type="range"
                min={11}
                max={20}
                value={fontSizes.category}
                onChange={(e) => onUpdateFontSize('category', Number(e.target.value))}
                className="w-full accent-[#144A8F]"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-600">
                <label htmlFor="font-title">Judul Utama</label>
                <span className="font-mono">{fontSizes.title}px</span>
              </div>
              <input
                id="font-title"
                type="range"
                min={16}
                max={30}
                value={fontSizes.title}
                onChange={(e) => onUpdateFontSize('title', Number(e.target.value))}
                className="w-full accent-[#144A8F]"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-600">
                <label htmlFor="font-subtitle">Subjudul</label>
                <span className="font-mono">{fontSizes.subtitle}px</span>
              </div>
              <input
                id="font-subtitle"
                type="range"
                min={10}
                max={18}
                value={fontSizes.subtitle}
                onChange={(e) => onUpdateFontSize('subtitle', Number(e.target.value))}
                className="w-full accent-[#144A8F]"
              />
            </div>
          </div>
        </section>

        <hr className="border-slate-200" />

        {/* 3. LEMBAR CETAK & EKSPOR */}
        <section className="space-y-3">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            3. Lembar Cetak &amp; Ekspor
          </h2>

          <div className="space-y-1">
            <span className="block text-xs font-medium text-slate-700">Mode Lembar Cetak</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChangeModeCetak('single')}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition ${
                  modeCetak === 'single'
                    ? 'border-[#144A8F] bg-blue-50 text-[#144A8F]'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                1 Label Arsip
              </button>
              <button
                type="button"
                onClick={() => onChangeModeCetak('grid-4up')}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition ${
                  modeCetak === 'grid-4up'
                    ? 'border-[#144A8F] bg-blue-50 text-[#144A8F]'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Grid A4 (4-up)
              </button>
            </div>
          </div>

          {modeCetak === 'grid-4up' && (
            <div className="space-y-2 p-2.5 rounded-md bg-blue-50/60 border border-blue-100">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#144A8F]">
                  Pilih Slot Aktif
                </span>
                <button
                  type="button"
                  onClick={onDuplicateToAllSlots}
                  className="text-[11px] font-medium text-[#144A8F] hover:underline"
                >
                  Duplikat ke Semua
                </button>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {[0, 1, 2, 3].map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onSelectSlot(idx)}
                    className={`py-1 text-xs font-semibold rounded border transition ${
                      activeSlot === idx
                        ? 'bg-[#144A8F] text-white border-[#144A8F]'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    #{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-medium text-slate-700">Tampilkan Garis Potong</span>
            <button
              type="button"
              role="switch"
              aria-checked={showCutGuides}
              onClick={onToggleShowCutGuides}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                showCutGuides ? 'bg-[#144A8F]' : 'bg-slate-300'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
                  showCutGuides ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="p-2.5 rounded-md bg-slate-50 border border-slate-200 text-[11px] text-slate-600 leading-relaxed">
            Cetak pada skala <strong>100% Ukuran Asli</strong> menggunakan kertas{' '}
            <strong>Brief Card / Karton Manila 150–200 gsm</strong>.
          </div>
        </section>
      </div>

      {/* Footer Action Buttons */}
      <div className="p-4 border-t border-slate-200 space-y-2 bg-white">
        <button
          type="button"
          onClick={onExportPdf}
          className="w-full py-2 px-3 rounded-md bg-[#144A8F] hover:bg-[#0f3a72] text-white text-xs font-semibold transition"
        >
          Ekspor PDF
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onExportPngStub}
            className="py-1.5 px-2.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition"
          >
            PNG (300 DPI)
          </button>
          <button
            type="button"
            onClick={onCopyFigmaSpecStub}
            className="py-1.5 px-2.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition"
          >
            Spek Figma
          </button>
        </div>
      </div>
    </aside>
  );
}
