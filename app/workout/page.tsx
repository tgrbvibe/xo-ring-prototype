"use client";

import { useState } from "react";
import StatusBar from "@/components/StatusBar";
import GNB from "@/components/GNB";
import {
  RunIcon, TreadmillIcon, DumbbellIcon, MountainIcon,
  SwimmerIcon, CompassIcon, WalkIcon, SparkleIcon,
  PlusIcon, StarIcon,
} from "@/components/icons";

/* ─────────────────────────────────────────
   1. 数据定义
───────────────────────────────────────── */

type ActivityId = string;

type Activity = {
  id: ActivityId;
  name: string;
  Icon: (p: { size?: number; stroke?: string }) => React.ReactElement;
  desc: string;
  extras: { label: string; value: string }[];
  hasGps: boolean;
  custom?: boolean;
};

const ACTIVITIES: Activity[] = [
  { id: "running",   name: "跑步",     Icon: RunIcon,       desc: "户外跑",  hasGps: true,
    extras: [{ label: "配速", value: "5'12\"/km" }, { label: "步频", value: "176 spm" }, { label: "平均配速", value: "5'24\"" }] },
  { id: "treadmill", name: "跑步机", Icon: TreadmillIcon, desc: "室内跑",   hasGps: false,
    extras: [{ label: "配速", value: "5'30\"/km" }, { label: "步频", value: "168 spm" }, { label: "平均配速", value: "5'42\"" }] },
  { id: "strength",  name: "力量训练", Icon: DumbbellIcon,  desc: "重量训练", hasGps: false,
    extras: [{ label: "组数", value: "8 / 12" }, { label: "休息时间", value: "90s" }, { label: "训练部位", value: "胸部" }] },
  { id: "hiking",    name: "登山",     Icon: MountainIcon,  desc: "山地徒步",  hasGps: true,
    extras: [{ label: "海拔", value: "428m" }, { label: "预计时间", value: "2h 30m" }, { label: "进度", value: "62%" }] },
  { id: "swimming",  name: "游泳",     Icon: SwimmerIcon,   desc: "泳池 / 自由泳", hasGps: false,
    extras: [{ label: "圈数", value: "24 / 40" }, { label: "划水", value: "32 spm" }, { label: "心率反应", value: "Optimal" }] },
  { id: "tracking",  name: "跟踪",   Icon: CompassIcon,   desc: "位置活动", hasGps: true,
    extras: [{ label: "海拔", value: "112m" }, { label: "路线", value: "Loop 2.4km" }, { label: "位置", value: "On Route" }] },
  { id: "walking",   name: "步行",     Icon: WalkIcon,      desc: "散步 / 走路",  hasGps: true,
    extras: [{ label: "配速", value: "8'42\"/km" }, { label: "步数", value: "3,128" }, { label: "平均配速", value: "8'58\"" }] },
];

const RECOMMEND = {
  primary: ACTIVITIES[0],   // 跑步
  reason: "恢复度 88% · 户外气温 17°C · 推荐汉江路线",
};

const RECENT_WORKOUTS = [
  { id: 1, activity: "跑步",     Icon: RunIcon,      date: "昨天",   dist: "5.2km", time: "28:14", kcal: 312, bpm: 158 },
  { id: 2, activity: "力量训练", Icon: DumbbellIcon, date: "2 天前", dist: "—",     time: "52:08", kcal: 248, bpm: 134 },
  { id: 3, activity: "步行",     Icon: WalkIcon,     date: "3 天前", dist: "3.8km", time: "45:36", kcal: 180, bpm: 112 },
  { id: 4, activity: "游泳",     Icon: SwimmerIcon,  date: "5 天前", dist: "1.2km", time: "32:50", kcal: 210, bpm: 142 },
];

/* GPS 路线 SVG (简化曲线路径) */
function GpsRoute({ progress = 0.62, height = 100, lite = false }: { progress?: number; height?: number; lite?: boolean }) {
  const path = "M 10 70 Q 40 30, 80 50 T 160 30 Q 200 20, 240 60 T 320 50";
  return (
    <div className="relative w-full overflow-hidden rounded-[14px]"
         style={{ background: lite ? "#1a1a1a" : "#161616", height }}>
      <svg viewBox="0 0 340 100" className="absolute inset-0 w-full h-full">
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#222" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="340" height="100" fill="url(#grid)"/>
        <path d={path} fill="none" stroke="#333" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 4"/>
        <path d={path} fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"
              strokeDasharray="500" strokeDashoffset={`${500 * (1 - progress)}`}/>
        {/* 起点 */}
        <circle cx="10" cy="70" r="5" fill="white"/>
        <circle cx="10" cy="70" r="3" fill="#0f0f0f"/>
        {/* 当前位置 */}
        <circle cx={10 + 310 * progress} cy={50} r="6" fill="white" opacity="0.3"/>
        <circle cx={10 + 310 * progress} cy={50} r="3.5" fill="white"/>
      </svg>
      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur">
        <span className="text-[9px] text-white font-bold tracking-wider">GPS · LIVE</span>
      </div>
    </div>
  );
}

/* 实时心率折线 */
function HeartLive({ values }: { values: number[] }) {
  const W = 300, H = 50;
  const mn = Math.min(...values) - 5, mx = Math.max(...values) + 5;
  const xs = values.map((_, i) => (i / (values.length - 1)) * W);
  const ys = values.map(v => H - ((v - mn) / (mx - mn)) * H);
  const path = xs.map((x, i) => `${i === 0 ? "M" : "L"} ${x} ${ys[i]}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-[50px]" preserveAspectRatio="none">
      <path d={path} fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/* ─────────────────────────────────────────
   2. IDLE 界面 (活动开始前)
───────────────────────────────────────── */

function IdleScreen({ onStart, selected, setSelected, customActivities, addCustom }: {
  onStart: (a: Activity) => void;
  selected: Activity;
  setSelected: (a: Activity) => void;
  customActivities: Activity[];
  addCustom: (name: string) => void;
}) {
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const allActivities = [...ACTIVITIES, ...customActivities];

  return (
    <div className="flex flex-col h-full" style={{ background: "#0f0f0f" }}>
      <StatusBar dark />

      {/* 页头 */}
      <div className="px-5 pt-1 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="/심볼.png" alt="XO" className="w-5 h-5 object-contain" style={{ filter: "invert(1)" }}/>
          <span className="text-[18px] font-black text-white tracking-wide">WORKOUT</span>
        </div>
        <button className="w-8 h-8 flex items-center justify-center">
          <svg width="4" height="18" viewBox="0 0 4 18" fill="#555">
            <circle cx="2" cy="2" r="2"/><circle cx="2" cy="9" r="2"/><circle cx="2" cy="16" r="2"/>
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-[210px] px-4 space-y-3 pt-1">

        {/* 推荐活动 */}
        <div className="rounded-[20px] p-4 flex items-center gap-3"
             style={{ background: "linear-gradient(135deg, #2a2a2a 0%, #141414 100%)", border: "1px solid #2a2a2a" }}>
          <div className="w-12 h-12 rounded-[14px] bg-[#1a1a1a] flex items-center justify-center shrink-0">
            <RECOMMEND.primary.Icon size={24} stroke="#fff"/>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase mb-0.5">AI 推荐活动</p>
            <p className="text-[15px] font-black text-white leading-tight">{RECOMMEND.primary.name}</p>
            <p className="text-[11px] text-[#888] mt-0.5 truncate">{RECOMMEND.reason}</p>
          </div>
          <button onClick={() => { setSelected(RECOMMEND.primary); onStart(RECOMMEND.primary); }}
            className="bg-white text-[#0f0f0f] text-[11px] font-black px-3 py-2 rounded-full card-press shrink-0">
            快速开始
          </button>
        </div>

        {/* 活动类型选择 */}
        <div>
          <div className="flex items-center justify-between mb-2 px-1">
            <p className="text-[13px] font-bold text-white">活动选择</p>
            <span className="text-[10px] text-[#666]">
              {ACTIVITIES.length}种支持{customActivities.length > 0 && ` · 用户 ${customActivities.length}`}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {allActivities.map(a => {
              const active = selected.id === a.id;
              return (
                <button key={a.id} onClick={() => setSelected(a)}
                  className="rounded-[16px] p-2.5 flex flex-col items-center gap-1.5 card-press transition-all relative"
                  style={{
                    background: active ? "white" : "#1a1a1a",
                    border: active ? "1px solid white" : "1px solid #232323",
                  }}>
                  <a.Icon size={22} stroke={active ? "#0f0f0f" : "#aaa"}/>
                  <span className="text-[9.5px] font-bold leading-tight truncate max-w-full px-0.5"
                        style={{ color: active ? "#0f0f0f" : "#aaa" }}>
                    {a.name}
                  </span>
                  {a.custom && (
                    <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full"
                          style={{ background: active ? "#0f0f0f" : "#666" }}/>
                  )}
                </button>
              );
            })}

            {/* 用户自定义添加按钮 */}
            <button onClick={() => setShowAdd(true)}
              className="rounded-[16px] p-2.5 flex flex-col items-center justify-center gap-1.5 card-press transition-all"
              style={{
                background: "transparent",
                border: "1px dashed #444",
              }}>
              <PlusIcon size={20} stroke="#666"/>
              <span className="text-[9.5px] font-bold leading-tight text-[#666]">添加</span>
            </button>
          </div>
        </div>

        {/* 用户自定义活动添加模态框 — 移动框架内居中 + GNB 上方 */}
        {showAdd && (
          <div className="absolute inset-0 z-[100] flex items-center justify-center px-5"
               style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(2px)" }}
               onClick={() => setShowAdd(false)}>
            <div className="w-full max-w-[340px] rounded-[24px] p-5 animate-fade-up"
                 style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", boxShadow: "0 24px 64px rgba(0,0,0,0.7)" }}
                 onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <p className="text-[16px] font-bold text-white">添加自定义活动</p>
                <button onClick={() => setShowAdd(false)} className="w-8 h-8 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M6 6l12 12M6 18L18 6" stroke="#888" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </button>
              </div>
              <p className="text-[12px] text-[#888] mb-3">
                除 7 种基础活动外可直接添加其他活动。
                添加的活动会像普通活动一样测量记录。
              </p>
              <input
                type="text"
                placeholder="例: 攀岩、普拉提、高尔夫..."
                value={newName}
                onChange={e => setNewName(e.target.value)}
                autoFocus
                className="w-full rounded-[14px] px-4 py-3 text-[14px] text-white outline-none mb-4"
                style={{ background: "#252525", border: "1px solid #333" }}
              />
              <div className="flex gap-2">
                <button onClick={() => setShowAdd(false)}
                  className="flex-1 py-3 rounded-[100px] text-[13px] font-bold text-[#aaa] card-press"
                  style={{ background: "#252525" }}>
                  取消
                </button>
                <button onClick={() => {
                    const name = newName.trim();
                    if (name) { addCustom(name); setNewName(""); setShowAdd(false); }
                  }}
                  disabled={!newName.trim()}
                  className="flex-1 py-3 rounded-[100px] text-[13px] font-bold card-press disabled:opacity-40"
                  style={{ background: "white", color: "#0f0f0f" }}>
                  添加
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 已选活动预览 */}
        <div className="rounded-[20px] p-4" style={{ background: "#1a1a1a" }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-[#252525] flex items-center justify-center shrink-0">
              <selected.Icon size={20} stroke="#fff"/>
            </div>
            <div>
              <p className="text-[14px] font-bold text-white">{selected.name}</p>
              <p className="text-[10px] text-[#888]">{selected.desc} {selected.hasGps && "· GPS"}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {selected.extras.map(e => (
              <div key={e.label} className="bg-[#252525] rounded-[12px] py-2 px-2 text-center">
                <p className="text-[8px] text-[#777] font-bold tracking-wider uppercase mb-0.5">{e.label}</p>
                <p className="text-[10px] text-white font-semibold truncate">{e.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 最近活动 */}
        <div className="rounded-[20px] p-4" style={{ background: "#1a1a1a" }}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-[13px] font-bold text-white">最近运动</p>
            <button className="text-[10px] text-[#888] font-bold tracking-wider">SHOW ALL</button>
          </div>
          <div className="flex flex-col gap-1">
            {RECENT_WORKOUTS.map(r => (
              <div key={r.id} className="flex items-center gap-3 py-2.5 border-t border-[#252525] first:border-t-0 first:pt-0 card-press">
                <div className="w-9 h-9 rounded-full bg-[#252525] flex items-center justify-center shrink-0">
                  <r.Icon size={18} stroke="#fff"/>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-[13px] font-semibold text-white">{r.activity}</p>
                    <p className="text-[10px] text-[#666]">{r.date}</p>
                  </div>
                  <div className="flex gap-3 text-[10px] text-[#888] mt-0.5">
                    {r.dist !== "—" && <span>{r.dist}</span>}
                    <span>{r.time}</span>
                    <span>{r.kcal} kcal</span>
                    <span>{r.bpm} bpm</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 大启动按钮 (固定) */}
      <div className="absolute left-0 right-0 z-40 px-5"
           style={{ bottom: "calc(max(env(safe-area-inset-bottom), 14px) + 100px)" }}>
        <div className="flex items-center justify-center">
          <button onClick={() => onStart(selected)}
            className="relative w-[136px] h-[136px] rounded-full flex flex-col items-center justify-center card-press"
            style={{
              background: "radial-gradient(circle at 30% 30%, #ffffff 0%, #e0e0e0 100%)",
              boxShadow: "0 0 0 8px rgba(255,255,255,0.06), 0 0 0 16px rgba(255,255,255,0.03), 0 16px 40px rgba(0,0,0,0.6)",
            }}>
            <selected.Icon size={30} stroke="#0f0f0f"/>
            <span className="text-[16px] font-black text-[#0f0f0f] tracking-[0.15em] leading-none mt-1.5">START</span>
            <span className="text-[9px] text-[#555] font-bold mt-1">{selected.name}</span>
          </button>
        </div>
      </div>

      <GNB />
    </div>
  );
}

/* ─────────────────────────────────────────
   3. RUNNING 界面 (活动进行中)
───────────────────────────────────────── */

function RunningScreen({ activity, onStop }: { activity: Activity; onStop: () => void }) {
  const [paused, setPaused] = useState(false);
  const heartLive = [128,132,138,142,148,152,158,154,150,148,152,156,160,158,154,150,148,152,156,158];

  return (
    <div className="flex flex-col h-full" style={{ background: "#0f0f0f" }}>
      <StatusBar dark />

      {/* 页头 */}
      <div className="px-5 pt-1 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-dot" />
          <span className="text-[11px] text-white font-bold tracking-widest">{paused ? "PAUSED" : "RECORDING"}</span>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1a1a1a]">
          <activity.Icon size={14} stroke="#fff"/>
          <span className="text-[11px] text-white font-bold">{activity.name}</span>
        </div>
        <div className="w-8" />
      </div>

      <div className="flex-1 overflow-y-auto pb-28 px-4 pt-2 space-y-3">

        {/* 大时间显示 */}
        <div className="text-center pt-2 pb-3">
          <p className="text-[80px] font-light text-white leading-none tracking-tighter">24:37</p>
          <p className="text-[12px] text-[#666] mt-2 font-bold tracking-widest uppercase">已用时间</p>
        </div>

        {/* 6 个核心指标 */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { l: "距离",   v: "2.4",  u: "km" },
            { l: "心率",   v: "152",  u: "bpm" },
            { l: "卡路里", v: "186",  u: "kcal" },
            { l: "配速", v: "4'58\"", u: "/km" },
            { l: "步频", v: "176", u: "spm" },
            { l: "强度",   v: "高", u: "" },
          ].map(s => (
            <div key={s.l} className="rounded-[16px] p-3 text-center" style={{ background: "#1a1a1a" }}>
              <p className="text-[18px] font-black text-white leading-none">
                {s.v}{s.u && <span className="text-[10px] text-[#888] font-normal ml-0.5">{s.u}</span>}
              </p>
              <p className="text-[9px] text-[#888] mt-1 font-bold tracking-wider uppercase">{s.l}</p>
            </div>
          ))}
        </div>

        {/* 实时心率 */}
        <div className="rounded-[18px] p-4" style={{ background: "#1a1a1a" }}>
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase">实时心率</p>
              <p className="text-[20px] font-black text-white leading-none mt-0.5">
                152 <span className="text-[11px] text-[#888] font-normal">bpm</span>
              </p>
            </div>
            <span className="text-[10px] text-white font-bold px-2 py-1 rounded-full bg-[#252525]">
              ZONE 4 · HARD
            </span>
          </div>
          <HeartLive values={heartLive}/>
        </div>

        {/* GPS 路线 (仅支持活动) */}
        {activity.hasGps && (
          <div className="rounded-[18px] p-4" style={{ background: "#1a1a1a" }}>
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase">位置 / 路线</p>
              <span className="text-[10px] text-[#888]">江边北路 · 汉江公园</span>
            </div>
            <GpsRoute progress={0.62} height={110}/>
            <div className="grid grid-cols-3 gap-2 mt-2.5">
              <div className="text-center"><p className="text-[12px] font-bold text-white">2.4km</p><p className="text-[8px] text-[#666]">移动</p></div>
              <div className="text-center"><p className="text-[12px] font-bold text-white">12.4 km/h</p><p className="text-[8px] text-[#666]">速度</p></div>
              <div className="text-center"><p className="text-[12px] font-bold text-white">+38m</p><p className="text-[8px] text-[#666]">海拔</p></div>
            </div>
          </div>
        )}

        {/* 各活动扩展数据 */}
        <div className="rounded-[18px] p-4" style={{ background: "#1a1a1a" }}>
          <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase mb-3">{activity.name} 详情</p>
          <div className="grid grid-cols-3 gap-2">
            {activity.extras.map(e => (
              <div key={e.label} className="bg-[#252525] rounded-[12px] p-2.5 text-center">
                <p className="text-[8px] text-[#777] font-bold tracking-wider uppercase mb-1">{e.label}</p>
                <p className="text-[12px] text-white font-bold truncate">{e.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 实时生体监测 */}
        <div className="rounded-[18px] p-4" style={{ background: "#1a1a1a" }}>
          <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase mb-3">实时生体状态</p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { l: "SpO₂", v: "97%", s: "正常" },
              { l: "体温", v: "36.8°C", s: "稳定" },
              { l: "HRV", v: "48ms", s: "良好" },
            ].map(b => (
              <div key={b.l} className="bg-[#252525] rounded-[12px] p-2.5 text-center">
                <p className="text-[8px] text-[#777] font-bold tracking-wider uppercase mb-1">{b.l}</p>
                <p className="text-[13px] text-white font-bold leading-none">{b.v}</p>
                <p className="text-[8px] text-white/50 mt-1">{b.s}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 底部控制 (暂停 / 停止) */}
      <div className="absolute left-0 right-0 z-40 px-8"
           style={{ bottom: "calc(max(env(safe-area-inset-bottom), 14px) + 100px)" }}>
        <div className="flex items-center justify-center gap-6">
          <button onClick={() => setPaused(!paused)}
            className="w-14 h-14 rounded-full bg-[#252525] flex items-center justify-center card-press border border-[#333]">
            {paused
              ? <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M6 4l14 8-14 8V4z"/></svg>
              : <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>}
          </button>
          <button onClick={onStop}
            className="w-[88px] h-[88px] rounded-full flex items-center justify-center card-press"
            style={{
              background: "radial-gradient(circle at 30% 30%, #ffffff 0%, #d8d8d8 100%)",
              boxShadow: "0 0 0 8px rgba(255,255,255,0.06), 0 12px 32px rgba(0,0,0,0.6)",
            }}>
            <div className="w-7 h-7 bg-[#0f0f0f] rounded-[6px]"/>
          </button>
          <button className="w-14 h-14 rounded-full bg-[#252525] flex items-center justify-center card-press border border-[#333]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="2"/>
              <path d="M12 7v5l3 2" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   4. COMPLETED 界面 (活动完成后)
───────────────────────────────────────── */

function CompletedScreen({ activity, onClose }: { activity: Activity; onClose: () => void }) {
  return (
    <div className="flex flex-col h-full page-bg">
      <StatusBar />

      {/* 页头 */}
      <div className="px-5 pt-2 pb-3 flex items-center justify-between">
        <button onClick={onClose} className="w-8 h-8 flex items-center justify-center card-press">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M6 6l12 12M6 18L18 6" stroke="#202020" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        <h1 className="text-[15px] font-bold text-[#202020]">活动报告</h1>
        <button className="w-8 h-8 flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2v-7M16 6l-4-4-4 4M12 2v13" stroke="#202020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-32 px-4 space-y-3">

        {/* 活动标题 */}
        <div className="text-center py-3">
          <div className="w-16 h-16 rounded-full bg-[#0f0f0f] flex items-center justify-center mx-auto mb-2">
            <activity.Icon size={30} stroke="#fff"/>
          </div>
          <p className="text-[20px] font-black text-[#0f0f0f]">{activity.name}</p>
          <p className="text-[11px] text-[#888]">2026.04.23 · 18:32 - 18:57</p>
        </div>

        {/* 主要结果 (总时间 / 距离 / 卡路里 / 平均心率 / 最高心率) */}
        <div className="bg-white rounded-[20px] p-5">
          <div className="text-center mb-4 pb-4 border-b border-[#f0f0f0]">
            <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase">总运动时间</p>
            <p className="text-[42px] font-black text-[#0f0f0f] leading-none mt-1">25:14</p>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-3">
            {[
              { l: "总距离",     v: "5.2",  u: "km" },
              { l: "卡路里",      v: "312",  u: "kcal" },
              { l: "平均 心率",   v: "146",  u: "bpm" },
              { l: "最高心率",   v: "168",  u: "bpm" },
            ].map(r => (
              <div key={r.l}>
                <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase">{r.l}</p>
                <p className="text-[22px] font-black text-[#0f0f0f] leading-none mt-0.5">
                  {r.v}<span className="text-[12px] text-[#888] font-normal ml-1">{r.u}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* GPS 路线 */}
        {activity.hasGps && (
          <div className="bg-white rounded-[20px] p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[12px] font-bold text-[#0f0f0f]">移动 路线</p>
              <span className="text-[10px] text-[#888]">汉江公园 · 5.2km</span>
            </div>
            <GpsRoute progress={1} height={120} lite/>
          </div>
        )}

        {/* 各活动扩展数据 (跑步/力量/登山/游泳) */}
        <div className="bg-white rounded-[20px] p-4">
          <p className="text-[12px] font-bold text-[#0f0f0f] mb-3">{activity.name} 详细分析</p>
          <div className="grid grid-cols-3 gap-2">
            {activity.extras.map(e => (
              <div key={e.label} className="bg-[#f5f5f5] rounded-[12px] p-2.5 text-center">
                <p className="text-[8px] text-[#888] font-bold tracking-wider uppercase mb-1">{e.label}</p>
                <p className="text-[12px] text-[#0f0f0f] font-bold">{e.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 活动强度分析 */}
        <div className="bg-white rounded-[20px] p-4">
          <p className="text-[12px] font-bold text-[#0f0f0f] mb-3">活动强度分析</p>
          <div className="space-y-2">
            {[
              { z: "Zone 1", l: "恢复", pct: 8 },
              { z: "Zone 2", l: "有氧", pct: 22 },
              { z: "Zone 3", l: "节奏", pct: 38 },
              { z: "Zone 4", l: "阈值", pct: 24 },
              { z: "Zone 5", l: "最大", pct: 8 },
            ].map(z => (
              <div key={z.z} className="flex items-center gap-2">
                <span className="text-[10px] text-[#888] font-bold w-12 shrink-0">{z.z}</span>
                <div className="flex-1 h-2 rounded-full bg-[#f0f0f0] overflow-hidden">
                  <div className="h-full bg-[#0f0f0f] rounded-full" style={{ width: `${z.pct * 2}%` }}/>
                </div>
                <span className="text-[10px] text-[#888] w-12 text-right shrink-0">{z.l}</span>
                <span className="text-[10px] text-[#0f0f0f] font-bold w-8 text-right shrink-0">{z.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* 生体状态变化 (运动前后) */}
        <div className="bg-white rounded-[20px] p-4">
          <p className="text-[12px] font-bold text-[#0f0f0f] mb-3">生体状态变化</p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { l: "恢复度",   pre: "88%", post: "62%", diff: "-26" },
              { l: "压力", pre: "25",  post: "48",  diff: "+23" },
              { l: "心率变异", pre: "52ms", post: "38ms", diff: "-14" },
            ].map(b => (
              <div key={b.l} className="bg-[#f5f5f5] rounded-[14px] p-3 text-center">
                <p className="text-[9px] text-[#888] font-bold tracking-wider uppercase mb-1.5">{b.l}</p>
                <div className="flex items-center justify-center gap-1.5">
                  <span className="text-[11px] text-[#888]">{b.pre}</span>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M1 5h8M6 1l3 4-3 4" stroke="#888" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <span className="text-[12px] text-[#0f0f0f] font-bold">{b.post}</span>
                </div>
                <p className="text-[9px] text-[#888] mt-1 font-mono">{b.diff}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AI 评论 */}
        <div className="rounded-[20px] p-4" style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)" }}>
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-[#2a2a2a] flex items-center justify-center shrink-0">
              <SparkleIcon size={16} stroke="#fff"/>
            </div>
            <div className="flex-1">
              <p className="text-[10px] text-white font-bold tracking-wider uppercase mb-1">AI 教练评论</p>
              <p className="text-[12px] text-[#bbb] leading-relaxed">
                以平均配速 5'24"/km 在稳定有氧区间维持了 25 分钟。
                Zone 3-4 占比 62%,阈值强化效果优秀。
                建议恢复约 6 小时。
              </p>
            </div>
          </div>
        </div>

        {/* 相关任务推荐 */}
        <div className="bg-white rounded-[20px] p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[12px] font-bold text-[#0f0f0f]">相关任务推荐</p>
            <button className="text-[10px] text-[#888] font-bold tracking-wider">SHOW ALL</button>
          </div>
          <div className="space-y-2">
            {[
              { type: "GROUP", title: "汉江晨跑团", reward: "142 AIOS", joined: "7/12" },
              { type: "XO",    title: "周 5km 达成任务",   reward: "60 AIOS",  joined: "1240" },
            ].map(m => (
              <div key={m.title} className="flex items-center gap-3 py-2 border-t border-[#f0f0f0] first:border-t-0 first:pt-0 card-press">
                <span className="text-[8px] font-black bg-[#0f0f0f] text-white px-2 py-0.5 rounded-full">{m.type}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold text-[#0f0f0f] truncate">{m.title}</p>
                  <p className="text-[10px] text-[#888]">{m.joined} · {m.reward}</p>
                </div>
                <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
                  <path d="M1 1l5 5-5 5" stroke="#aaa" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 保存 / 分享 */}
      <div className="absolute bottom-0 left-0 right-0 z-40 px-4 pt-2 pb-[100px]"
           style={{ background: "linear-gradient(to top, rgba(232,232,232,1) 70%, rgba(232,232,232,0))" }}>
        <div className="flex gap-2">
          <button className="flex-1 bg-[#0f0f0f] text-white text-[14px] font-semibold py-3.5 rounded-[100px] card-press">
            保存
          </button>
          <button className="px-5 bg-white text-[#0f0f0f] text-[14px] font-semibold py-3.5 rounded-[100px] card-press border border-[#ddd]">
            分享
          </button>
        </div>
      </div>

      <GNB />
    </div>
  );
}

/* ─────────────────────────────────────────
   5. WORKOUT 主页
───────────────────────────────────────── */

type Phase = "idle" | "running" | "completed";

export default function WorkoutPage() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [selected, setSelected] = useState<Activity>(ACTIVITIES[0]);
  const [active, setActive] = useState<Activity>(ACTIVITIES[0]);
  const [customActivities, setCustomActivities] = useState<Activity[]>([]);

  const addCustom = (name: string) => {
    const newActivity: Activity = {
      id: `custom_${Date.now()}`,
      name,
      Icon: StarIcon,
      desc: "自定义活动",
      hasGps: false,
      custom: true,
      extras: [
        { label: "时间", value: "—" },
        { label: "强度", value: "中等" },
        { label: "类型", value: "Custom" },
      ],
    };
    setCustomActivities(prev => [...prev, newActivity]);
    setSelected(newActivity);
  };

  if (phase === "running")   return <RunningScreen activity={active} onStop={() => setPhase("completed")} />;
  if (phase === "completed") return <CompletedScreen activity={active} onClose={() => setPhase("idle")} />;

  return (
    <IdleScreen
      selected={selected}
      setSelected={setSelected}
      customActivities={customActivities}
      addCustom={addCustom}
      onStart={(a) => { setActive(a); setPhase("running"); }}
    />
  );
}
