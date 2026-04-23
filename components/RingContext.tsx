"use client";

import { createContext, useContext, useState } from "react";

type RingCtx = {
  connected: boolean;
  connect: () => void;
  disconnect: () => void;
  ready: boolean;
};

const RingContext = createContext<RingCtx | null>(null);

/**
 * 链接状态 Provider — 内存保存 (每次进入/刷新都从未连接状态开始).
 * 这是 demo 的默认体验: 每次加载都从链接画面开始.
 */
export function RingProvider({ children }: { children: React.ReactNode }) {
  const [connected, setConnected] = useState(false);

  return (
    <RingContext.Provider
      value={{
        connected,
        connect: () => setConnected(true),
        disconnect: () => setConnected(false),
        ready: true,
      }}>
      {children}
    </RingContext.Provider>
  );
}

export function useRing(): RingCtx {
  const ctx = useContext(RingContext);
  if (!ctx) throw new Error("useRing must be used within RingProvider");
  return ctx;
}
