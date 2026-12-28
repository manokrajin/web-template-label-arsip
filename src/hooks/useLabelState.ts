'use client';

import { useCallback, useEffect, useState } from 'react';
import { clearLogoFile, loadLogoUrl, saveLogoFile } from '../lib/logoStorage';
import {
  BLANK_TEMPLATE_DATA,
  createDefaultSlots,
  DEFAULT_FONT_SIZES,
  FILLED_TEMPLATE_DATA,
  LabelData,
  LabelFontSizes,
  LabelPreset,
  LabelSlots,
  LabelState,
  PrintMode,
} from '../types/label';

const STORAGE_KEY = 'bulog-spine-label-state-v1';

const DEFAULT_STATE: LabelState = {
  showLogo: true,
  showCutGuides: true,
  preset: 'filled',
  modeCetak: 'single',
  activeSlot: 0,
  slots: createDefaultSlots('filled'),
  fontSizes: { ...DEFAULT_FONT_SIZES },
};

function sanitizeSlot(raw: unknown, fallback: LabelData): LabelData {
  if (!raw || typeof raw !== 'object') return { ...fallback };
  const obj = raw as Partial<LabelData>;
  return {
    kategori: typeof obj.kategori === 'string' ? obj.kategori : fallback.kategori,
    judul: typeof obj.judul === 'string' ? obj.judul : fallback.judul,
    subjudul: typeof obj.subjudul === 'string' ? obj.subjudul : fallback.subjudul,
    bulan: typeof obj.bulan === 'string' ? obj.bulan : fallback.bulan,
    tahun: typeof obj.tahun === 'string' ? obj.tahun : fallback.tahun,
    kodeArsip: typeof obj.kodeArsip === 'string' ? obj.kodeArsip : fallback.kodeArsip,
  };
}

function loadInitialState(): LabelState {
  if (typeof window === 'undefined') return DEFAULT_STATE;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;

    const parsed = JSON.parse(raw) as Partial<LabelState>;
    const preset: LabelPreset = parsed.preset === 'blank' ? 'blank' : 'filled';
    const modeCetak: PrintMode = parsed.modeCetak === 'grid-4up' ? 'grid-4up' : 'single';
    const showLogo = typeof parsed.showLogo === 'boolean' ? parsed.showLogo : true;
    const showCutGuides = typeof parsed.showCutGuides === 'boolean' ? parsed.showCutGuides : true;
    const activeSlot =
      typeof parsed.activeSlot === 'number' && parsed.activeSlot >= 0 && parsed.activeSlot < 4
        ? parsed.activeSlot
        : 0;

    const fallback = preset === 'filled' ? FILLED_TEMPLATE_DATA : BLANK_TEMPLATE_DATA;
    const rawSlots = Array.isArray(parsed.slots) ? parsed.slots : [];
    const slots: LabelSlots = [
      sanitizeSlot(rawSlots[0], fallback),
      sanitizeSlot(rawSlots[1], fallback),
      sanitizeSlot(rawSlots[2], fallback),
      sanitizeSlot(rawSlots[3], fallback),
    ];

    const clamp = (val: unknown, min: number, max: number, fallbackVal: number) =>
      typeof val === 'number' && Number.isFinite(val)
        ? Math.min(max, Math.max(min, val))
        : fallbackVal;

    const rawFontSizes = (parsed.fontSizes ?? {}) as Partial<LabelFontSizes>;
    const fontSizes: LabelFontSizes = {
      category: clamp(rawFontSizes.category, 11, 20, DEFAULT_FONT_SIZES.category),
      title: clamp(rawFontSizes.title, 16, 30, DEFAULT_FONT_SIZES.title),
      subtitle: clamp(rawFontSizes.subtitle, 10, 18, DEFAULT_FONT_SIZES.subtitle),
    };

    return { showLogo, showCutGuides, preset, modeCetak, activeSlot, slots, fontSizes };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useLabelState() {
  const [state, setState] = useState<LabelState>(DEFAULT_STATE);
  const [isHydrated, setIsHydrated] = useState(false);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [logoError, setLogoError] = useState<string | null>(null);
  const [isLogoLoading, setIsLogoLoading] = useState(true);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      setState(loadInitialState());
      setIsHydrated(true);
    });
    loadLogoUrl()
      .then((url) => {
        if (active) {
          setLogoUrl(url);
        }
      })
      .finally(() => {
        if (active) {
          setIsLogoLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isHydrated || typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore localStorage quota/availability errors
    }
  }, [state, isHydrated]);

  useEffect(() => {
    return () => {
      if (logoUrl) {
        URL.revokeObjectURL(logoUrl);
      }
    };
  }, [logoUrl]);

  const updateActiveSlotField = useCallback(
    <K extends keyof LabelData>(field: K, value: LabelData[K]) => {
      setState((prev) => {
        const nextSlots = [...prev.slots] as LabelSlots;
        nextSlots[prev.activeSlot] = {
          ...nextSlots[prev.activeSlot],
          [field]: value,
        };
        return { ...prev, slots: nextSlots };
      });
    },
    [],
  );

  const applyPreset = useCallback((preset: LabelPreset) => {
    const template = preset === 'filled' ? FILLED_TEMPLATE_DATA : BLANK_TEMPLATE_DATA;
    setState((prev) => {
      const nextSlots = [...prev.slots] as LabelSlots;
      nextSlots[prev.activeSlot] = { ...template };
      return { ...prev, preset, slots: nextSlots };
    });
  }, []);

  const setModeCetak = useCallback((modeCetak: PrintMode) => {
    setState((prev) => ({
      ...prev,
      modeCetak,
      activeSlot: modeCetak === 'single' ? 0 : prev.activeSlot,
    }));
  }, []);

  const setActiveSlot = useCallback((index: number) => {
    if (index < 0 || index > 3) return;
    setState((prev) => ({ ...prev, activeSlot: index }));
  }, []);

  const duplicateActiveSlotToAll = useCallback(() => {
    setState((prev) => {
      const source = prev.slots[prev.activeSlot];
      const nextSlots: LabelSlots = [
        { ...source },
        { ...source },
        { ...source },
        { ...source },
      ];
      return { ...prev, slots: nextSlots };
    });
  }, []);

  const toggleShowLogo = useCallback((show?: boolean) => {
    setState((prev) => ({
      ...prev,
      showLogo: typeof show === 'boolean' ? show : !prev.showLogo,
    }));
  }, []);

  const toggleShowCutGuides = useCallback((show?: boolean) => {
    setState((prev) => ({
      ...prev,
      showCutGuides: typeof show === 'boolean' ? show : !prev.showCutGuides,
    }));
  }, []);

  const updateFontSize = useCallback(
    <K extends keyof LabelFontSizes>(key: K, value: number) => {
      setState((prev) => ({
        ...prev,
        fontSizes: {
          ...prev.fontSizes,
          [key]: value,
        },
      }));
    },
    [],
  );

  const resetFontSizes = useCallback(() => {
    setState((prev) => ({
      ...prev,
      fontSizes: { ...DEFAULT_FONT_SIZES },
    }));
  }, []);

  const uploadLogo = useCallback(async (file: File) => {
    setLogoError(null);
    setIsLogoLoading(true);
    try {
      const nextUrl = await saveLogoFile(file);
      setLogoUrl(nextUrl);
      setState((prev) => ({ ...prev, showLogo: true }));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal mengunggah logo.';
      setLogoError(message);
    } finally {
      setIsLogoLoading(false);
    }
  }, []);

  const clearLogo = useCallback(async () => {
    setLogoError(null);
    await clearLogoFile();
    setLogoUrl(null);
  }, []);

  return {
    state,
    activeLabel: state.slots[state.activeSlot],
    logoUrl,
    logoError,
    isLogoLoading,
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
  };
}
