import { createContext, useContext } from 'react';
import type { SectionId } from '../data/site';

export interface SectionContextValue {
  activeSection: SectionId | null;
  navigateToSection: (id: SectionId) => void;
}

export const SectionContext = createContext<SectionContextValue | undefined>(undefined);

export function useSectionNavigation() {
  const ctx = useContext(SectionContext);
  if (!ctx) {
    throw new Error('useSectionNavigation must be used inside SectionProvider');
  }
  return ctx;
}
