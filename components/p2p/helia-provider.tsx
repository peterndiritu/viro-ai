'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { type Helia } from '@helia/interface';
import { type UnixFS } from '@helia/unixfs';
import { getHelia } from '@/lib/helia';

interface HeliaContextType {
  helia: Helia | null;
  fs: UnixFS | null;
  starting: boolean;
  error: Error | null;
}

const HeliaContext = createContext<HeliaContextType>({
  helia: null,
  fs: null,
  starting: true,
  error: null,
});

export function HeliaProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<HeliaContextType>({
    helia: null,
    fs: null,
    starting: true,
    error: null,
  });

  useEffect(() => {
    let mounted = true;

    async function init() {
      try {
        const { helia, fs } = await getHelia();
        if (mounted) {
          setState({ helia, fs: fs || null, starting: false, error: null });
        }
      } catch (err) {
        if (mounted) {
          setState(prev => ({ ...prev, starting: false, error: err as Error }));
        }
      }
    }

    init();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <HeliaContext.Provider value={state}>
      {children}
    </HeliaContext.Provider>
  );
}

export const useHelia = () => useContext(HeliaContext);
