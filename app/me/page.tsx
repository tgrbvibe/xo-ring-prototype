"use client";

import { useState } from "react";
import StatusBar from "@/components/StatusBar";
import GNB from "@/components/GNB";

/* ── 通用页头 ── */
function PageHeader({
  title, onBack, right,
}: { title: string; onBack: () => void; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between px-4 pt-2 pb-4">
      <button onClick={onBack}
        className="w-9 h-9 rounded-full bg-white flex items-center justify-center card-press"
        style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.1)" }}>
        <svg width="9" height="16" viewBox="0 0 9 16" fill="none">
          <path d="M8 1L1 8l7 7" stroke="#202020" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <span className="text-[17px] font-semibold text-[#202020]">{title}</span>
      <div className="w-9 flex justify-end">{right}</div>
    </div>
  );
}

/* ── 通用列表卡片 ── */
function ListCard({ items }: {
  items: { label: string; value?: string; right?: React.ReactNode; onPress?: () => void }[]
}) {
  return (
    <div className="bg-white rounded-[21px] overflow-hidden mx-4">
      {items.map((item, i) => (
        <button key={item.label}
          onClick={item.onPress}
          className={`w-full flex items-center justify-between px-5 card-press text-left ${
            i !== items.length - 1 ? "border-b border-[#f5f5f5]" : ""
          }`}
          style={{ paddingTop: 15, paddingBottom: 15 }}>
          <span className="text-[14.5px] text-[#202020]">{item.label}</span>
          <div className="flex items-center gap-2">
            {item.right ?? (
              item.value
                ? <span className="text-[14px] text-[#adadad]">{item.value}</span>
                : null
            )}
            <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
              <path d="M1 1l5 5-5 5" stroke="#c8c8c8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </button>
      ))}
    </div>
  );
}

/* ── 子页面: Personal Info ── */
function PersonalInfoPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col h-full page-bg">
      <StatusBar />
      <PageHeader title="Personal Info" onBack={onBack}
        right={<button><svg width="4" height="18" viewBox="0 0 4 18" fill="#aaa"><circle cx="2" cy="2" r="2"/><circle cx="2" cy="9" r="2"/><circle cx="2" cy="16" r="2"/></svg></button>}/>
      <div className="flex-1 overflow-y-auto pb-28 pt-2">
        <div className="bg-white rounded-[21px] overflow-hidden mx-4">
          {[
            { label: "Profile Photo", right: <img src="/profile.jpg" className="w-9 h-9 rounded-full object-cover"/> },
            { label: "Nickname", value: "xo_user01" },
            { label: "Status Message", value: "" },
            { label: "Gender", value: "Female" },
            { label: "Height", value: "165cm" },
            { label: "Weight", value: "52.0kg" },
            { label: "Date of Birth", value: "1998-04-15" },
          ].map((item, i, arr) => (
            <div key={item.label}
              className={`flex items-center justify-between px-5 ${i !== arr.length-1?"border-b border-[#f5f5f5]":""}`}
              style={{ paddingTop: 15, paddingBottom: 15 }}>
              <span className="text-[14.5px] text-[#202020]">{item.label}</span>
              <div className="flex items-center gap-2">
                {item.right ?? <span className="text-[14px] text-[#adadad]">{item.value}</span>}
                <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
                  <path d="M1 1l5 5-5 5" stroke="#c8c8c8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
      <GNB />
    </div>
  );
}

/* ── 子页面: FAQ ── */
function FAQPage({ onBack }: { onBack: () => void }) {
  const faqs = [
    "Why is the Bluetooth of the device dropped abnormally?",
    "Why can't my device connect to my Android phone?",
    "Why does the Apple phone keep not connecting to the device?",
    "Why is the device not automatically reconnecting with the App?",
    "Why is there some difference between device pedimeter and mobile phone pedimeter?",
    "Why is the wrist turn screen not very sensitive?",
  ];
  return (
    <div className="flex flex-col h-full page-bg">
      <StatusBar />
      <PageHeader title="frequently asked questions" onBack={onBack}
        right={<button><svg width="4" height="18" viewBox="0 0 4 18" fill="#aaa"><circle cx="2" cy="2" r="2"/><circle cx="2" cy="9" r="2"/><circle cx="2" cy="16" r="2"/></svg></button>}/>
      <div className="flex-1 overflow-y-auto pb-28 pt-2">
        <div className="bg-white rounded-[21px] overflow-hidden mx-4">
          {faqs.map((q, i) => (
            <div key={i} className={`flex items-center justify-between px-5 py-4 ${i!==faqs.length-1?"border-b border-[#f5f5f5]":""}`}>
              <span className="text-[13.5px] text-[#202020] flex-1 pr-3 leading-snug">{i+1}. {q}</span>
              <svg width="7" height="12" viewBox="0 0 7 12" fill="none" className="shrink-0">
                <path d="M1 1l5 5-5 5" stroke="#c8c8c8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          ))}
        </div>
      </div>
      <GNB />
    </div>
  );
}

/* ── 子页面: Feedback ── */
function FeedbackPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col h-full page-bg">
      <StatusBar />
      <PageHeader title="Feedback" onBack={onBack}
        right={<button><svg width="4" height="18" viewBox="0 0 4 18" fill="#aaa"><circle cx="2" cy="2" r="2"/><circle cx="2" cy="9" r="2"/><circle cx="2" cy="16" r="2"/></svg></button>}/>
      <div className="flex-1 overflow-y-auto pb-28 pt-2 px-4 space-y-3">
        <div className="bg-white rounded-[21px] px-5 py-4 flex items-center justify-between">
          <span className="text-[14.5px] text-[#202020]">Feedback Type</span>
          <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
            <path d="M1 1l5 5-5 5" stroke="#c8c8c8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="bg-white rounded-[21px] px-5 py-4" style={{ minHeight: 140 }}>
          <p className="text-[14px] text-[#c0c0c0]">Describe your issue or suggestion</p>
        </div>
        <div className="bg-white rounded-[21px] px-5 py-4">
          <p className="text-[14px] text-[#c0c0c0]">Attachments</p>
        </div>
        <div className="w-16 h-16 bg-white rounded-[21px] flex items-center justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" stroke="#c0c0c0" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <div className="flex items-center gap-2 px-1">
          <div className="w-4 h-4 rounded-full border border-[#c0c0c0]" />
          <span className="text-[13px] text-[#808080]">Share app logs to help diagnose the issue</span>
        </div>
      </div>
      <div className="px-4 pb-28">
        <button className="w-full bg-[#242424] text-white text-[15px] font-semibold py-4 rounded-[100px] card-press">
          Submit
        </button>
        <p className="text-center text-[11px] text-[#adadad] mt-3 leading-relaxed">
          Note: XORING provides app services only.<br/>For device-related issues, please contact the seller.
        </p>
      </div>
      <GNB />
    </div>
  );
}

/* ── 子页面: Settings ── */
function SettingsPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col h-full page-bg">
      <StatusBar />
      <PageHeader title="Settings" onBack={onBack}
        right={<button><svg width="4" height="18" viewBox="0 0 4 18" fill="#aaa"><circle cx="2" cy="2" r="2"/><circle cx="2" cy="9" r="2"/><circle cx="2" cy="16" r="2"/></svg></button>}/>
      <div className="flex-1 overflow-y-auto pb-28 pt-2">
        <ListCard items={[
          { label: "Register Account" },
          { label: "Privacy Policy" },
          { label: "Terms of Service" },
          { label: "Check for Updates" },
          { label: "App Version", value: "1.0.0" },
          { label: "About" },
        ]} />
      </div>
      <div className="px-4 pb-28">
        <button className="w-full bg-[#e8e8e8] text-[#202020] text-[15px] font-medium py-4 rounded-[100px] card-press">
          Log Out
        </button>
      </div>
      <GNB />
    </div>
  );
}

/* ── 等级定义 (策划方案 12 阶段) ── */
const GRADES = [
  { level: 1,  name: "Awakened",  tier: "初级" },
  { level: 2,  name: "Initiate",  tier: "初级" },
  { level: 3,  name: "Mover",     tier: "初级" },
  { level: 4,  name: "Striver",   tier: "中级" },
  { level: 5,  name: "Performer", tier: "中级" },
  { level: 6,  name: "Athlete",   tier: "中级" },
  { level: 7,  name: "Elite",     tier: "高级" },
  { level: 8,  name: "Warrior",   tier: "高级" },
  { level: 9,  name: "Champion",  tier: "高级" },
  { level: 10, name: "Legend",    tier: "顶级" },
  { level: 11, name: "Mythic",    tier: "顶级" },
  { level: 12, name: "Ascendant", tier: "顶级" },
];

/* ── 徽章数据 (使用 image 68~108) ── */
const acquiredMedals = [
  { id: 1, image: "/image 68.png", name: "First Run",   date: "2026.02.14" },
  { id: 2, image: "/image 69.png", name: "10k Steps",   date: "2026.02.21" },
  { id: 3, image: "/image 70.png", name: "Mover Up",    date: "2026.03.02" },
  { id: 4, image: "/image 71.png", name: "Group Joiner",date: "2026.03.10" },
  { id: 5, image: "/image 82.png", name: "Striver",     date: "2026.03.18" },
  { id: 6, image: "/image 85.png", name: "Performer",   date: "2026.03.25" },
  { id: 7, image: "/image 86.png", name: "Athlete",     date: "2026.04.05" },
  { id: 8, image: "/image 87.png", name: "Elite Reach", date: "2026.04.20" },
];
const lockedMedals = [
  { id: 9,  image: "/image 90.png", name: "Warrior",   req: "完成 100 次任务" },
  { id: 10, image: "/image 92.png", name: "Champion",  req: "完成 500 次任务" },
  { id: 11, image: "/image 97.png", name: "Legend",    req: "连续活动 1,000 天" },
  { id: 12, image: "/image 98.png", name: "Ascendant", req: "未公开" },
];

/* ── 头像 + 等级徽标 (移除环形进度条, 简单圆形图片) ── */
function ProfileRing({ image, level }: { image: string; level: number }) {
  const SIZE = 104;
  return (
    <div className="relative" style={{ width: SIZE, height: SIZE }}>
      <div className="rounded-full overflow-hidden bg-[#d8d8d8]"
           style={{ width: SIZE, height: SIZE }}>
        <img src={image} alt="profile" className="w-full h-full object-cover" />
      </div>
      {/* 等级徽标 (右下角, 白色边框) */}
      <div className="absolute bottom-0 right-0 flex items-center justify-center rounded-full"
           style={{
             width: 34, height: 34,
             background: "linear-gradient(135deg, #2a2a2a 0%, #0a0a0a 100%)",
             border: "3px solid white",
             boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
           }}>
        <span className="text-[13px] font-black text-white leading-none">{level}</span>
      </div>
    </div>
  );
}

/* ── ME 主页 ── */
type SubPage = "personal" | "faq" | "feedback" | "settings" | null;

export default function MePage() {
  const [subPage, setSubPage] = useState<SubPage>(null);

  if (subPage === "personal") return <PersonalInfoPage onBack={() => setSubPage(null)} />;
  if (subPage === "faq")      return <FAQPage onBack={() => setSubPage(null)} />;
  if (subPage === "feedback") return <FeedbackPage onBack={() => setSubPage(null)} />;
  if (subPage === "settings") return <SettingsPage onBack={() => setSubPage(null)} />;

  /* 用户数据 */
  const userLevel = 7; // Elite
  const currentGrade = GRADES.find(g => g.level === userLevel)!;
  const nextGrade = GRADES.find(g => g.level === userLevel + 1);
  const xpCurrent = 7500;
  const xpNext = 10000;

  return (
    <div className="flex flex-col h-full page-bg">
      <StatusBar />

      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-2 pb-4">
        <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center"
             style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.1)" }}>
          <svg width="9" height="16" viewBox="0 0 9 16" fill="none">
            <path d="M8 1L1 8l7 7" stroke="#202020" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span className="text-[17px] font-semibold text-[#202020]">ME</span>
        <button className="text-[14px] font-medium text-[#606060]">Export</button>
      </div>

      <div className="flex-1 overflow-y-auto pb-28">
        {/* Profile photo + level + XP */}
        <div className="flex flex-col items-center pt-2 pb-5">
          <div className="mb-3">
            <ProfileRing image="/profile.jpg" level={userLevel} />
          </div>
          <h2 className="text-[20px] font-semibold text-[#202020]">xo_user01</h2>
          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-[10px] font-black text-white px-2 py-0.5 rounded-full"
                  style={{ background: "#0f0f0f" }}>
              LV.{userLevel} · {currentGrade.name}
            </span>
            <span className="text-[11px] text-[#888]">{currentGrade.tier} 阶段</span>
          </div>
          <p className="text-[11px] text-[#adadad] mt-2">
            距离下一等级 <b className="text-[#0f0f0f]">{nextGrade?.name ?? "MAX"}</b> 还差
            <span className="text-[#0f0f0f] font-bold"> {(xpNext - xpCurrent).toLocaleString()} XP</span>
          </p>
          <p className="text-[10px] text-[#c0c0c0] mt-0.5 font-mono">{xpCurrent.toLocaleString()} / {xpNext.toLocaleString()} XP</p>
        </div>

        {/* Ring device card — list style */}
        <div className="bg-white rounded-[21px] overflow-hidden mx-4 mb-4">
          {/* Ring row */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-[#f5f5f5]">
            <img src="/XO_RING.png" alt="XO Ring" className="w-10 h-10 object-contain shrink-0" />
            <div className="flex-1">
              <p className="text-[14.5px] text-[#202020] font-medium">XO Ring Elite</p>
              <div className="flex items-center gap-1 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#888888]" />
                <span className="text-[11px] text-[#606060] font-medium">Connected</span>
              </div>
            </div>
            <span className="text-[14px] text-[#adadad]">72%</span>
            <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
              <path d="M1 1l5 5-5 5" stroke="#c8c8c8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          {/* Serial */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#f5f5f5]">
            <span className="text-[14.5px] text-[#202020]">Serial Number</span>
            <span className="text-[13px] text-[#adadad] font-mono">XOR-E-2026-A1B2C3D4</span>
          </div>
          {/* KYC */}
          <div className="flex items-center justify-between px-5 py-4">
            <span className="text-[14.5px] text-[#202020]">KYC Verification</span>
            <div className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="7" fill="#242424"/>
                <path d="M4 7l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="text-[13px] text-[#606060] font-medium">认证完成</span>
            </div>
          </div>
        </div>

        {/* Medals (已获得 + 未获得) */}
        <div className="bg-white rounded-[21px] mx-4 mb-4 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[14.5px] font-semibold text-[#202020]">Achievements</p>
              <p className="text-[11px] text-[#adadad] mt-0.5">
                已获得 <b className="text-[#0f0f0f]">{acquiredMedals.length}</b> / {acquiredMedals.length + lockedMedals.length} 个
              </p>
            </div>
            <button className="text-[11px] font-bold text-[#606060]">
              SHOW ALL
            </button>
          </div>
          {/* 已获得徽章网格 */}
          <div className="grid grid-cols-4 gap-y-4 gap-x-2 mb-4">
            {acquiredMedals.map(m => (
              <div key={m.id} className="flex flex-col items-center card-press">
                <div className="w-14 h-14 flex items-center justify-center mb-1.5">
                  <img src={`/${encodeURIComponent(m.image.replace(/^\//, ""))}`} alt={m.name}
                    className="w-full h-full object-contain"/>
                </div>
                <span className="text-[10px] font-semibold text-[#202020] leading-tight text-center">{m.name}</span>
                <span className="text-[9px] text-[#adadad] mt-0.5">{m.date.slice(5)}</span>
              </div>
            ))}
          </div>
          {/* 未获得徽章 (灰阶) */}
          <div className="pt-4 border-t border-[#f5f5f5]">
            <p className="text-[10px] font-bold text-[#888] tracking-wider uppercase mb-3">已锁定</p>
            <div className="grid grid-cols-4 gap-y-4 gap-x-2">
              {lockedMedals.map(m => (
                <div key={m.id} className="flex flex-col items-center opacity-30">
                  <div className="w-14 h-14 flex items-center justify-center mb-1.5"
                       style={{ filter: "grayscale(1)" }}>
                    <img src={`/${encodeURIComponent(m.image.replace(/^\//, ""))}`} alt={m.name}
                      className="w-full h-full object-contain"/>
                  </div>
                  <span className="text-[10px] font-semibold text-[#606060] leading-tight text-center">{m.name}</span>
                  <span className="text-[9px] text-[#adadad] mt-0.5 leading-tight text-center px-1">{m.req}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Menu */}
        <ListCard items={[
          { label: "Personal Info",    onPress: () => setSubPage("personal") },
          { label: "My Rewards" },
          { label: "My Wallet" },
          { label: "FAQ",              onPress: () => setSubPage("faq") },
          { label: "Feedback",         onPress: () => setSubPage("feedback") },
          { label: "Data & Permissions" },
          { label: "Privacy & Terms" },
          { label: "Settings",         onPress: () => setSubPage("settings") },
        ]} />
      </div>
      <GNB />
    </div>
  );
}
