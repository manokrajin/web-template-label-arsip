'use client';

import React, { useState } from 'react';
import { LabelControls } from '../src/components/LabelControls';
import { PrintSheetA4 } from '../src/components/PrintSheetA4';
import { SpineLabelCard } from '../src/components/SpineLabelCard';
import { useLabelState } from '../src/hooks/useLabelState';

export default function Home() {
  const {
    state,
    activeLabel,
    logoUrl,
    logoError,
    updateActiveSlotField,
    applyPreset,
    setModeCetak,
    setActiveSlot,
    duplicateActiveSlotToAll,
    toggleShowLogo,
    toggleShowCutGuides,
    updateFontSize,
    resetFontSizes,
    uploadLogo,
    clearLogo,
  } = useLabelState();

  const [stubNotice, setStubNotice] = useState<string | null>(null);

  const showStubNotice = (message: string) => {
    setStubNotice(message);
    window.setTimeout(() => {
      setStubNotice((prev) => (prev === message ? null : prev));
    }, 2500);
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-slate-100 flex flex-col lg:flex-row print:min-h-0 print:h-auto print:overflow-visible print:bg-white">
      <LabelControls
        activeLabel={activeLabel}
        showLogo={state.showLogo}
        showCutGuides={state.showCutGuides}
        fontSizes={state.fontSizes}
        logoUrl={logoUrl}
        logoError={logoError}
        preset={state.preset}
        modeCetak={state.modeCetak}
        activeSlot={state.activeSlot}
        onToggleShowLogo={() => toggleShowLogo()}
        onToggleShowCutGuides={() => toggleShowCutGuides()}
        onUpdateFontSize={updateFontSize}
        onResetFontSizes={resetFontSizes}
        onUploadLogo={uploadLogo}
        onClearLogo={clearLogo}
        onUpdateField={updateActiveSlotField}
        onApplyPreset={applyPreset}
        onChangeModeCetak={setModeCetak}
        onSelectSlot={setActiveSlot}
        onDuplicateToAllSlots={duplicateActiveSlotToAll}
        onExportPdf={() => window.print()}
        onExportPngStub={() => showStubNotice('Ekspor PNG (300 DPI) akan diaktifkan pada Step 4.')}
        onCopyFigmaSpecStub={() => showStubNotice('Copy Spek Figma akan diaktifkan pada Step 4.')}
      />

      {/* Right Live Preview Canvas */}
      <main className="flex-1 flex flex-col min-w-0 min-h-0 print:overflow-visible">
        {/* Preview Top Bar */}
        <header className="print:hidden shrink-0 bg-white border-b border-slate-200 px-6 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-semibold text-slate-800">
              Pratinjau Cetak Langsung
            </span>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
              {state.modeCetak === 'single'
                ? '1 Label Arsip · 100% Ukuran Asli'
                : 'Grid A4 (4-up) · Portrait 210×297 mm'}
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-500">
            Frame: 520 × 2031 px · Padding Aman: 5 mm
          </span>
        </header>

        {/* Stub Toast */}
        {stubNotice && (
          <div className="print:hidden fixed bottom-4 right-4 z-50 bg-slate-900 text-white text-xs px-3 py-2 rounded-md shadow-lg">
            {stubNotice}
          </div>
        )}

        {/* Canvas Area */}
        <div className="flex-1 flex flex-col items-center justify-center p-8 overflow-auto print:p-0 print:overflow-visible">
          {state.modeCetak === 'single' ? (
            <>
              <div className="print:hidden mb-2 text-[11px] font-mono text-slate-500">
                4.4 cm (520 px)
              </div>

              <div className="flex items-center gap-3">
                <SpineLabelCard
                  data={activeLabel}
                  showLogo={state.showLogo}
                  showCutGuides={state.showCutGuides}
                  fontSizes={state.fontSizes}
                  logoUrl={logoUrl}
                />
                <div className="print:hidden text-[11px] font-mono text-slate-500 [writing-mode:vertical-rl]">
                  17.2 cm (2031 px)
                </div>
              </div>

              <p className="print:hidden mt-4 text-[11px] text-slate-500 text-center">
                Area dalam garis sudut menandakan <strong>5 mm padding aman</strong> dari tepi potong.
              </p>
            </>
          ) : (
            <PrintSheetA4
              slots={state.slots}
              activeSlot={state.activeSlot}
              showLogo={state.showLogo}
              showCutGuides={state.showCutGuides}
              fontSizes={state.fontSizes}
              logoUrl={logoUrl}
              onSelectSlot={setActiveSlot}
            />
          )}
        </div>
      </main>
    </div>
  );
}
