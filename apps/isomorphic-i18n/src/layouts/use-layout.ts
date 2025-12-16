'use client';

import { LAYOUT_OPTIONS } from '@/config/enums';

// useLayout hook simplified to always return Beryllium layout
export function useLayout() {
  return {
    layout: LAYOUT_OPTIONS.BERYLLIUM,
    setLayout: () => {}, // No-op since we only have one layout
  };
}
