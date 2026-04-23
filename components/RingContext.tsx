"use client";

import { createContext, useContext, useEffect, useState } from "react";

type RingCtx = {
  connected: boolean;
  connect: () => void;
  disconnect: () => void;
  ready: boolean;
};

const RingContext = createContext<RingCtx | null>(null);

const STORAGE_KEY = "xo-ring-connected";

export function RingProvider({ children }: { children: React.ReactNode }) {
  const [connected, setConnected] = useState(false);
  const [ready, setReady] = useState(false);

  // hydrate from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "true") setConnected(true);
    } catch {}
    setReady(true);
  }, []);

  const connect = () => {
    setConnected(true);
    try { localStorage.setItem(STORAGE_KEY, "true"); } catch {}
  };
  const disconnect = () => {
    setConnected(false);
    try { localStorage.setItem(STORAGE_KEY, "false"); } catch {}
  };

  return (
    <RingContext.Provider value={{ connected, connect, disconnect, ready }}>
      {children}
    </RingContext.Provider>
  );
}

export function useRing(): RingCtx {
  const ctx = useContext(RingContext);
  if (!ctx) throw new Error("useRing must be used within RingProvider");
  return ctx;
}
