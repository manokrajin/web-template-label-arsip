'use client';

import React from 'react';
import { LabelFontSizes, LabelSlots } from '../types/label';
import { SpineLabelCard } from './SpineLabelCard';

interface PrintSheetA4Props {
  slots: LabelSlots;
  activeSlot: number;
  showLogo: boolean;
  showCutGuides: boolean;
  fontSizes: LabelFontSizes;
  logoUrl: string | null;
  onSelectSlot: (index: number) => void;
}

export function PrintSheetA4({
  slots,
  activeSlot,
  showLogo,
  showCutGuides,
  fontSizes,
  logoUrl,
  onSelectSlot,
}: PrintSheetA4Props) {
  return (
    <div className="print:m-0 print:p-0">
      <style media="print">{`@page { size: A4 portrait; margin: 0; }`}</style>

      <div
        className="bg-white shadow-md border border-slate-200 print:shadow-none print:border-0 flex items-center justify-center mx-auto"
        style={{
          width: '210mm',
          height: '297mm',
          padding: '10mm',
          boxSizing: 'border-box',
        }}
      >
        <div className="grid grid-cols-4 gap-[4mm] items-center justify-items-center">
          {slots.map((slotData, index) => {
            const isActive = index === activeSlot;
            return (
              <div
                key={index}
                role="button"
                tabIndex={0}
                onClick={() => onSelectSlot(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectSlot(index);
                  }
                }}
                aria-label={`Pilih Slot Label ${index + 1}`}
                className={`relative cursor-pointer transition rounded-sm print:cursor-default ${
                  isActive
                    ? 'ring-2 ring-[#144A8F] ring-offset-2 print:ring-0 print:ring-offset-0'
                    : 'hover:ring-1 hover:ring-slate-300 print:ring-0'
                }`}
              >
                <span
                  className={`print:hidden absolute -top-6 left-0 text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                    isActive
                      ? 'bg-[#144A8F] text-white'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  Slot {index + 1}
                </span>
                <SpineLabelCard
                  data={slotData}
                  showLogo={showLogo}
                  showCutGuides={showCutGuides}
                  fontSizes={fontSizes}
                  logoUrl={logoUrl}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
