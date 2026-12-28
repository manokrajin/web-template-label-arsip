'use client';

import React from 'react';
import { DEFAULT_FONT_SIZES, LabelData, LabelFontSizes } from '../types/label';

interface SpineLabelCardProps {
  data: LabelData;
  showLogo: boolean;
  logoUrl: string | null;
  showCutGuides?: boolean;
  fontSizes?: LabelFontSizes;
}

export function SpineLabelCard({
  data,
  showLogo,
  logoUrl,
  showCutGuides = true,
  fontSizes = DEFAULT_FONT_SIZES,
}: SpineLabelCardProps) {
  const hasMonthOrYear = Boolean(data.bulan.trim() || data.tahun.trim());
  const periodText = [data.bulan.trim(), data.tahun.trim()].filter(Boolean).join(' ');

  return (
    <div
      className={`relative bg-white text-slate-900 shadow-sm print:shadow-none select-none overflow-hidden ${
        showCutGuides
          ? 'border border-dashed border-slate-400 print:border print:border-dashed print:border-slate-400'
          : 'border border-slate-200 print:border-0'
      }`}
      style={{
        width: '44mm',
        height: '172mm',
        padding: '5mm',
        boxSizing: 'border-box',
      }}
    >
      {/* Safe-area corner guides (screen only) */}
      <div className="pointer-events-none absolute inset-[5mm] print:hidden">
        <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-slate-300" />
        <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-slate-300" />
        <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-slate-300" />
        <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-slate-300" />
      </div>

      {/* Main vertical stack: top-aligned, footer anchored at bottom */}
      <div className="relative z-10 flex flex-col h-full">
        {/* 1. Uploaded Logo Slot (client-side only; placeholder hidden in @media print) */}
        {showLogo && (
          <div className="mb-2.5 shrink-0">
            {logoUrl ? (
              <div className="flex items-center justify-center min-h-[11mm] max-h-[16mm]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logoUrl}
                  alt="Logo BULOG"
                  className="max-h-[14mm] w-auto object-contain"
                />
              </div>
            ) : (
              <div
                data-logo-placeholder="true"
                className="print:hidden flex items-center justify-center text-center border border-dashed border-slate-300 rounded bg-slate-50/70 px-1.5 py-2 text-[9px] leading-tight text-slate-500"
              >
                Slot Logo (PNG/JPG/SVG)
              </div>
            )}
          </div>
        )}

        {/* 2. Category / Unit Kerja */}
        <div className="shrink-0 mb-3">
          <div className="h-[2.5px] w-full bg-[#F0A51E] mb-1.5" />
          <div className="bg-[#14487F] text-white px-2 py-2 text-center">
            <p
              className="font-bold uppercase tracking-wide leading-snug line-clamp-2 break-words"
              style={{ fontSize: `${fontSizes.category}px` }}
            >
              {data.kategori.trim() || '\u00A0'}
            </p>
          </div>
        </div>

        {/* 3. Title & Subtitle grouped tightly below Category */}
        <div className="flex flex-col shrink-0 text-center">
          <h2
            className="font-extrabold uppercase tracking-tight leading-tight text-slate-900 break-words"
            style={{ fontSize: `${fontSizes.title}px` }}
          >
            {data.judul.trim() || '\u00A0'}
          </h2>
          {data.subjudul.trim() ? (
            <>
              <div className="h-[1px] w-full bg-slate-300 my-1.5" />
              <p
                className="font-semibold uppercase tracking-wide leading-snug text-slate-700 break-words"
                style={{ fontSize: `${fontSizes.subtitle}px` }}
              >
                {data.subjudul}
              </p>
            </>
          ) : null}
        </div>

        {/* 4. Footer anchored at bottom; remaining whitespace stays above */}
        <div className="mt-auto pt-2 shrink-0">
          <div className="h-[2.5px] w-full bg-[#F0A51E] mb-1.5" />
          <div className="flex items-baseline justify-between gap-2 text-[9px] font-bold uppercase tracking-wide text-slate-800">
            <span className="truncate">{hasMonthOrYear ? periodText : '\u00A0'}</span>
            {data.kodeArsip.trim() ? (
              <span className="shrink-0 font-mono text-[8.5px] text-slate-500">
                {data.kodeArsip}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
