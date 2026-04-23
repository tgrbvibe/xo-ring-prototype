"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Tab = {
  id: string;
  href: string;
  label: string;
  isCenter?: boolean;
  icon?: (active: boolean) => React.ReactElement;
};

const tabs: Tab[] = [
  {
    id: "vitals",
    href: "/vitals",
    label: "VITALS",
    icon: (active: boolean) => (
      <svg width="22" height="20" viewBox="0 0 24 22" fill="none">
        <path d="M2 11h4l2-4 4 8 3-6 2 2h7"
          stroke={active ? "#fff" : "#888"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "workout",
    href: "/workout",
    label: "WORKOUT",
    icon: (active: boolean) => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill={active ? "#fff" : "#888"}>
        <path d="M6 4l14 8-14 8V4z"/>
      </svg>
    ),
  },
  {
    id: "human-hub",
    href: "/human-hub",
    label: "",
    isCenter: true,
  },
  {
    id: "chat",
    href: "/chat",
    label: "CHAT",
    icon: (active: boolean) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
          stroke={active ? "#fff" : "#888"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "me",
    href: "/me",
    label: "ME",
    icon: (active: boolean) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" stroke={active ? "#fff" : "#888"} strokeWidth="2"/>
        <path d="M4 20c0-4 3.582-7 8-7s8 3 8 7"
          stroke={active ? "#fff" : "#888"} strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function GNB() {
  const pathname = usePathname();

  return (
    <nav className="absolute bottom-0 left-0 right-0 z-50"
         style={{ paddingBottom: "max(env(safe-area-inset-bottom), 14px)" }}>
      {/* 内容与 GNB 之间的渐变阴影 (视觉分隔) */}
      <div className="absolute left-0 right-0 pointer-events-none"
           style={{
             bottom: 0,
             height: 140,
             background: "linear-gradient(to top, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.18) 55%, rgba(0,0,0,0) 100%)",
             zIndex: -1,
           }}/>
      <div className="mx-5">
        <div className="bg-[#141414] rounded-[36px] px-2 py-2 flex items-end justify-around"
             style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.45)" }}>
          {tabs.map((tab) => {
            const isActive = pathname.startsWith(tab.href);
            return (
              <Link key={tab.id} href={tab.href}
                className="flex flex-col items-center justify-end card-press">
                {tab.isCenter ? (
                  <div className="relative w-[76px] h-[76px] rounded-full bg-[#2a2a2a] flex items-center justify-center transition-all"
                       style={{
                         boxShadow: isActive
                           ? "0 0 0 3px rgba(255,255,255,0.28), 0 6px 16px rgba(0,0,0,0.55)"
                           : "0 6px 16px rgba(0,0,0,0.55)",
                         marginTop: -16,
                       }}>
                    <img src="/XO_RING.png" alt="XO Ring"
                      className="w-[60px] h-[60px] object-contain" />
                  </div>
                ) : (
                  <>
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center transition-all ${
                      isActive ? "bg-white/10" : ""
                    }`}>
                      {tab.icon!(isActive)}
                    </div>
                    <span className={`mt-0.5 text-[8.5px] font-black tracking-[0.06em] leading-none ${isActive ? "text-white" : "text-[#666]"}`}>
                      {tab.label}
                    </span>
                  </>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
