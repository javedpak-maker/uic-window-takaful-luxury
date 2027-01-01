import React, { createContext, useContext, useEffect, useState } from 'react';

export type Direction = 'ltr' | 'rtl';

interface DirectionContextValue {
  dir: Direction;
  isRtl: boolean;
  toggleDir: () => void;
  setDir: (dir: Direction) => void;
  t: (en: string, ar: string) => string;
}

const DirectionContext = createContext<DirectionContextValue | undefined>(undefined);

export const DirectionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [dir, setDirState] = useState<Direction>('ltr');

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = dir === 'rtl' ? 'ar' : 'en';
  }, [dir]);

  const setDir = (next: Direction) => setDirState(next);
  const toggleDir = () => setDirState((prev) => (prev === 'ltr' ? 'rtl' : 'ltr'));
  const t = (en: string, ar: string) => (dir === 'rtl' ? ar : en);

  return (
    <DirectionContext.Provider value={{ dir, isRtl: dir === 'rtl', toggleDir, setDir, t }}>
      {children}
    </DirectionContext.Provider>
  );
};

export function useDirection() {
  const ctx = useContext(DirectionContext);
  if (!ctx) {
    throw new Error('useDirection must be used within DirectionProvider');
  }
  return ctx;
}
