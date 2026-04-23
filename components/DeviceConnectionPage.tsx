"use client";

import { useRing } from "./RingContext";
import StatusBar from "./StatusBar";
import GNB from "./GNB";

/**
 * HUB 탭의 첫 화면 (미연결 상태) — GNB 포함.
 * 전원 버튼을 누르면 connect() → HUB가 자동으로 정상 콘텐츠로 전환됨.
 */
export default function DeviceConnectionPage() {
  const { connected, connect } = useRing();

  return (
    <div className="flex flex-col h-full page-bg">
      <StatusBar />

      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-28">

        {/* XO Ring 이미지 + 제목 */}
        <div className="flex flex-col items-center mb-8">
          <img src="/XO_RING.png" alt="XO Ring"
            className="w-[180px] h-[180px] object-contain mb-3"
            style={{ filter: "drop-shadow(0 12px 32px rgba(0,0,0,0.25))" }}/>
          <h1 className="text-[32px] font-black text-[#0f0f0f] tracking-tight">XO Ring</h1>
        </div>

        {/* Click to start / Activated 카드 */}
        <div className="w-full max-w-[340px] rounded-[28px] p-7 flex flex-col items-center"
             style={{
               background: "linear-gradient(180deg, #ffffff 0%, #ededed 100%)",
               boxShadow: "0 12px 36px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.7)",
               border: "1px solid rgba(0,0,0,0.04)",
             }}>
          <p className="text-[26px] font-black text-[#0f0f0f] mb-5">
            {connected ? "Activated" : "Click to start"}
          </p>

          {/* 큰 전원 버튼 */}
          <button onClick={connect} disabled={connected}
            className="relative w-[88px] h-[88px] rounded-full flex items-center justify-center transition-all card-press disabled:cursor-default"
            style={{
              background: "linear-gradient(180deg, #1f1f1f 0%, #060606 100%)",
              boxShadow: connected
                ? "0 0 0 4px rgba(255,255,255,0.95), 0 0 0 6px rgba(0,0,0,0.6), 0 8px 24px rgba(0,0,0,0.45)"
                : "0 8px 20px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)",
            }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M12 3v9"
                stroke={connected ? "#ffffff" : "#dddddd"}
                strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M5.5 8a8 8 0 1 0 13 0"
                stroke={connected ? "#ffffff" : "#dddddd"}
                strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </button>

          <div className="mt-6 text-center">
            <p className="text-[12px] text-[#606060]">
              {connected ? "Connected to the human network" : "Your entry point to the human network"}
            </p>
            <p className="text-[15px] font-bold text-[#0f0f0f] mt-0.5">Human Mining</p>
          </div>
        </div>

        <p className="text-[11px] text-[#888] mt-6 text-center leading-relaxed">
          戴上戒指后按下电源按钮以激活。<br/>
          仅激活用户可创建·参与任务。
        </p>
      </div>

      <GNB />
    </div>
  );
}
