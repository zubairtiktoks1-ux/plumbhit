import React, { createContext, useContext } from 'react';
import { BlogPost } from '../types';

export interface SsrPayload {
  initialPost?: BlogPost | null;
  isSsr404?: boolean;
}

const SsrDataContext = createContext<SsrPayload>({});

export const SsrDataProvider: React.FC<{ value: SsrPayload; children: React.ReactNode }> = ({
  value,
  children
}) => {
  return <SsrDataContext.Provider value={value}>{children}</SsrDataContext.Provider>;
};

export const useSsrData = (): SsrPayload => useContext(SsrDataContext);
