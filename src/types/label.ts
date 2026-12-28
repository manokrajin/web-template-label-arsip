export type LabelPreset = 'filled' | 'blank';

export type PrintMode = 'single' | 'grid-4up';

export interface LabelData {
  kategori: string;
  judul: string;
  subjudul: string;
  bulan: string;
  tahun: string;
  kodeArsip: string;
}

export type LabelSlots = [LabelData, LabelData, LabelData, LabelData];

export interface LabelFontSizes {
  category: number;
  title: number;
  subtitle: number;
}

export const DEFAULT_FONT_SIZES: LabelFontSizes = {
  category: 15,
  title: 22,
  subtitle: 13,
};

export interface LabelState {
  showLogo: boolean;
  showCutGuides: boolean;
  preset: LabelPreset;
  modeCetak: PrintMode;
  activeSlot: number;
  slots: LabelSlots;
  fontSizes: LabelFontSizes;
}

export const FILLED_TEMPLATE_DATA: LabelData = {
  kategori: 'PEMASARAN',
  judul: '',
  subjudul: '',
  bulan: '',
  tahun: '',
  kodeArsip: '',
};

export const BLANK_TEMPLATE_DATA: LabelData = {
  kategori: '',
  judul: '',
  subjudul: '',
  bulan: '',
  tahun: '',
  kodeArsip: '',
};

export function createDefaultSlots(preset: LabelPreset = 'filled'): LabelSlots {
  const base = preset === 'filled' ? FILLED_TEMPLATE_DATA : BLANK_TEMPLATE_DATA;
  return [{ ...base }, { ...base }, { ...base }, { ...base }];
}
