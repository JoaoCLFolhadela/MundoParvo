import type { Confidence, Source } from '../types';

export interface VaticanRow { label: string; value: string; confidence: Confidence; source: Source; note?: string }
export interface VaticanPhoto { image: string; caption: string; credit: string; page: string }
/** One titled block of a tab: rows like a ledger's, named things that open on a press, or a timeline */
export interface VaticanBlock {
  title: string;
  intro?: string;
  rows?: VaticanRow[];
  items?: { name: string; detail: string }[];
  timeline?: { year: string; event: string }[];
}
export type VaticanTab = 'rule' | 'people' | 'place' | 'treasures' | 'history';
export interface VaticanView { photo?: VaticanPhoto; blocks: VaticanBlock[]; sources: Source[] }
