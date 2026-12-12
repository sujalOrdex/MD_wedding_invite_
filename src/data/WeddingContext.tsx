import { createContext, useContext, type ReactNode } from 'react';
import type { WeddingConfig } from './types';

const WeddingContext = createContext<WeddingConfig | null>(null);

interface WeddingProviderProps {
  value: WeddingConfig;
  children: ReactNode;
}

export function WeddingProvider({ value, children }: WeddingProviderProps) {
  return <WeddingContext.Provider value={value}>{children}</WeddingContext.Provider>;
}

export function useWedding(): WeddingConfig {
  const ctx = useContext(WeddingContext);
  if (!ctx) {
    throw new Error('useWedding must be used inside a WeddingProvider');
  }
  return ctx;
}
