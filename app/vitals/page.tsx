"use client";

import { useState } from "react";
import StatusBar from "@/components/StatusBar";
import GNB from "@/components/GNB";
import {
  SparkleIcon, TrophyIcon, DotIcon, HalfDotIcon, TriangleIcon,
  HeartLineIcon, MoonIcon, LungIcon, PulseIcon, BrainIcon,
  ThermometerIcon, VenusIcon, ThermoDotIcon,
} from "@/components/icons";

/* ─────────────────────────────────────────
   1. 数据源
───────────────────────────────────────── */

type VitalKey = "recovery" | "stress" | "sleep" | "hr";

const vitalCore: Record<VitalKey, {
  label: string; value: string; unit: string; status: string;
  pct: number; sparkline: number[];
}> = {
  recovery: { label: "Recovery", value: "88",   unit: "%",   status: "Optimal",  pct: 88, sparkline: [70,75,80,72,85,88,90,88] },
  stress:   { label: "Stress",   value: "Low",  unit: "",    status: "25 / 100", pct: 25, sparkline: [40,30,20,15,18,22,25,20] },
  sleep:    { label: "Sleep",    value: "7h 18m", unit: "",  status: "Quality 92%", pct: 92, sparkline: [80,82,90,88,92,90,89,92] },
  hr:       { label: "Heart Rate", value: "82", unit: "bpm", status: "Resting 64", pct: 70, sparkline: [78,80,82,84,79,77,82,85] },
};

type IconCmp = (p: { size?: number; stroke?: string }) => React.ReactElement;

const quickMetrics: {
  id: string; label: string; value: string; unit: string;
  chartPoints: number[]; color: string; Icon: IconCmp;
}[] = [
  { id: "heartrate",     label: "Heart rate",     value: "82",     unit: "bpm",
    chartPoints: [82,78,75,68,72,80,85,88,82,79,76,84,90,88,85,82], color: "#ffffff", Icon: HeartLineIcon },
  { id: "sleep",         label: "Sleep",          value: "7h 18m", unit: "",
    chartPoints: [], color: "#c0c0c0", Icon: MoonIcon },
  { id: "spo2",          label: "Blood oxygen",   value: "97",     unit: "%",
    chartPoints: [97,97,96,98,97,97,98,97,97,97], color: "#d8d8d8", Icon: LungIcon },
  { id: "bloodpressure", label: "blood pressure", value: "123/82", unit: "mmHg",
    chartPoints: [], color: "#b0b0b0", Icon: PulseIcon },
  { id: "stress",        label: "Stress",         value: "25",     unit: "",
    chartPoints: [20,10,8,90,30,25,20,18,22,25], color: "#909090", Icon: BrainIcon },
  { id: "bodytemp",      label: "Body temp",      value: "36.5",   unit: "°C",
    chartPoints: [], color: "#808080", Icon: ThermometerIcon },
  { id: "womenshealth",  label: "women's health", value: "D+5",    unit: "",
    chartPoints: [], color: "#a0a0a0", Icon: VenusIcon },
  { id: "skintemp",      label: "temp",           value: "30.8",   unit: "°C",
    chartPoints: [30,33,32.5,32,31.5,31,30.5,30,29.5], color: "#e0e0e0", Icon: ThermoDotIcon },
];

const todayTimeline = [82,78,75,68,65,62,64,68,72,76,80,84,88,86,82,79,76,74,80,84,82,78,76,74];

const weekTrend = [
  { day: "Mon", score: 78 },
  { day: "Tue", score: 84 },
  { day: "Wed", score: 71 },
  { day: "Thu", score: 88 },
  { day: "Fri", score: 92 },
  { day: "Sat", score: 86 },
  { day: "Sun", score: 90 },
];

const recentEvents: { time: string; Icon: typeof DotIcon; title: string; detail: string }[] = [
  { time: "06:42", Icon: DotIcon,      title: "静息心率达到 64bpm",       detail: "睡眠结束后立即测量" },
  { time: "01:15", Icon: HalfDotIcon,  title: "进入深睡",                 detail: "持续 1 小时 24 分钟" },
  { time: "23:08", Icon: TriangleIcon, title: "压力暂时上升",             detail: "18 分钟后恢复" },
  { time: "21:30", Icon: DotIcon,      title: "当日恢复度突破 80%",        detail: "进入推荐睡眠时间" },
];

/* ─────────────────────────────────────────
   2. 通用组件
───────────────────────────────────────── */

function LineChart({ points, color, height = 80 }: { points: number[]; color: string; height?: number }) {
  if (!points.length) return null;
  const mn = Math.min(...points) - 5;
  const mx = Math.max(...points) + 5;
  const W = 300, H = height;
  const xs = points.map((_, i) => (i / (points.length - 1)) * W);
  const ys = points.map(v => H - ((v - mn) / (mx - mn)) * H);
  const path = xs.map((x, i) => `${i === 0 ? "M" : "L"} ${x} ${ys[i]}`).join(" ");
  const area = `${path} L ${W} ${H} L 0 ${H} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height }} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`g-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#g-${color.replace("#", "")})`} />
      <path d={path} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function MiniSpark({ points }: { points: number[] }) {
  const mn = Math.min(...points), mx = Math.max(...points);
  const W = 60, H = 18;
  const xs = points.map((_, i) => (i / (points.length - 1)) * W);
  const ys = points.map(v => H - ((v - mn) / (mx - mn || 1)) * H);
  const path = xs.map((x, i) => `${i === 0 ? "M" : "L"} ${x} ${ys[i]}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-[18px]" preserveAspectRatio="none">
      <path d={path} fill="none" stroke="white" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function HexBadge({ level, size = 80 }: { level: number; size?: number }) {
  const cx = size / 2, cy = size / 2, r = size * 0.46;
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
  }).join(" ");
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <polygon points={pts} fill="none" stroke="#707070" strokeWidth="2"/>
      <polygon points={pts} fill="none" stroke="#505050" strokeWidth="0.8"
               transform={`scale(0.85) translate(${size * 0.075},${size * 0.075})`}/>
      <text x={cx} y={cy - 4} textAnchor="middle" dominantBaseline="middle"
            fill="white" fontSize={size * 0.28} fontWeight="900">{level}</text>
      <text x={cx} y={cy + size * 0.16} textAnchor="middle" dominantBaseline="middle"
            fill="#888" fontSize={size * 0.12} fontWeight="700" letterSpacing="1">LEVEL</text>
    </svg>
  );
}

function CircularSteps({ value, max }: { value: number; max: number }) {
  const r = 36, circ = 2 * Math.PI * r;
  const pct = Math.min(value / max, 1);
  return (
    <div className="relative w-[90px] h-[90px] flex items-center justify-center">
      <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 90 90">
        <circle cx="45" cy="45" r={r} fill="none" stroke="#333" strokeWidth="5.5"/>
        <circle cx="45" cy="45" r={r} fill="none" stroke="white" strokeWidth="5.5"
          strokeLinecap="round" strokeDasharray={circ}
          strokeDashoffset={circ * (1 - pct)}/>
      </svg>
      <div className="flex flex-col items-center">
        <span className="text-[17px] font-black text-white leading-none">{(value / 1000).toFixed(1)}k</span>
        <span className="text-[7px] text-[#666] tracking-wider">OF{Math.round(max / 1000)}K</span>
      </div>
    </div>
  );
}

/* Vital Score 大型环形仪表 */
function VitalScoreRing({ score }: { score: number }) {
  const r = 70, circ = 2 * Math.PI * r;
  const pct = score / 100;
  return (
    <div className="relative w-[170px] h-[170px] flex items-center justify-center">
      <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 170 170">
        <circle cx="85" cy="85" r={r} fill="none" stroke="#2a2a2a" strokeWidth="9"/>
        <circle cx="85" cy="85" r={r} fill="none" stroke="white" strokeWidth="9"
          strokeLinecap="round" strokeDasharray={circ}
          strokeDashoffset={circ * (1 - pct)}/>
      </svg>
      <div className="flex flex-col items-center">
        <span className="text-[12px] text-[#888] font-bold tracking-[0.18em]">VITAL</span>
        <span className="text-[52px] font-black text-white leading-none my-1">{score}</span>
        <span className="text-[10px] text-[#888] font-bold tracking-[0.15em]">SCORE / 100</span>
      </div>
    </div>
  );
}

/* 核心指标卡片 (恢复度/压力/睡眠/心率) */
function CoreVitalCard({ k, onPress }: { k: VitalKey; onPress: () => void }) {
  const v = vitalCore[k];
  return (
    <button onClick={onPress}
      className="rounded-[20px] p-4 text-left card-press" style={{ background: "#1a1a1a" }}>
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] text-[#777] font-bold tracking-wider uppercase">{v.label}</span>
        <span className="text-[9px] text-[#999] font-medium">{v.status}</span>
      </div>
      <div className="flex items-end justify-between">
        <p className="text-[24px] font-black text-white leading-none">
          {v.value}
          {v.unit && <span className="text-[12px] text-[#888] font-normal ml-0.5">{v.unit}</span>}
        </p>
      </div>
      <div className="mt-2 h-1 rounded-full bg-[#2a2a2a] overflow-hidden">
        <div className="h-full bg-white rounded-full" style={{ width: `${v.pct}%` }}/>
      </div>
      <div className="mt-2"><MiniSpark points={v.sparkline}/></div>
    </button>
  );
}

/* ─────────────────────────────────────────
   3. 子页面
───────────────────────────────────────── */

const periods = ["Today", "Week", "Month"];

function MetricDetailPage({ m, onBack }: { m: typeof quickMetrics[0]; onBack: () => void }) {
  const [period, setPeriod] = useState(0);
  return (
    <div className="flex flex-col h-full page-bg">
      <StatusBar />
      <div className="px-5 pt-2 pb-4 flex items-center justify-between">
        <button onClick={onBack} className="w-8 h-8 flex items-center justify-center card-press">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="#202020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h1 className="text-[17px] font-semibold text-[#202020]">{m.label}</h1>
        <button className="w-8 h-8 flex items-center justify-center">
          <svg width="4" height="18" viewBox="0 0 4 18" fill="#666">
            <circle cx="2" cy="2" r="2"/><circle cx="2" cy="9" r="2"/><circle cx="2" cy="16" r="2"/>
          </svg>
        </button>
      </div>
      <div className="flex-1 overflow-y-auto pb-28 px-5">
        <div className="bg-white rounded-[100px] p-1 flex mb-5">
          {periods.map((p, i) => (
            <button key={p} onClick={() => setPeriod(i)}
              className={`flex-1 text-[13px] font-bold py-2 rounded-[100px] transition-all ${
                period === i ? "bg-[#0f0f0f] text-white" : "text-[#999]"
              }`}>{p}</button>
          ))}
        </div>
        <div className="text-center mb-6">
          <span className="text-[15px] font-semibold text-[#202020]">2026.03.04</span>
          <p className="text-[36px] font-semibold text-[#202020] mt-2">
            {m.value}
            <span className="text-[16px] text-[#adadad] font-normal ml-1">{m.unit}</span>
          </p>
        </div>
        <div className="bg-white rounded-[21px] p-4 mb-4">
          {m.chartPoints.length > 0
            ? <LineChart points={m.chartPoints} color={m.color === "#ffffff" ? "#202020" : m.color} />
            : <div className="h-20 flex items-center justify-center"><p className="text-[13px] text-[#adadad]">暂无数据</p></div>}
        </div>
      </div>
      <div className="px-5 pb-28">
        <button className="w-full bg-[#0f0f0f] text-white text-[15px] font-semibold py-4 rounded-[100px] card-press">
          Start Measurement
        </button>
      </div>
      <GNB />
    </div>
  );
}

function CoreVitalDetailPage({ k, onBack }: { k: VitalKey; onBack: () => void }) {
  const v = vitalCore[k];
  return (
    <div className="flex flex-col h-full" style={{ background: "#0f0f0f" }}>
      <StatusBar dark />
      <div className="px-5 pt-2 pb-4 flex items-center justify-between">
        <button onClick={onBack} className="w-8 h-8 flex items-center justify-center card-press">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h1 className="text-[17px] font-semibold text-white">{v.label}</h1>
        <div className="w-8"/>
      </div>
      <div className="flex-1 overflow-y-auto pb-28 px-4 space-y-3">
        <div className="rounded-[20px] p-5 text-center" style={{ background: "#1a1a1a" }}>
          <p className="text-[11px] text-[#888] font-bold tracking-wider uppercase mb-2">Current</p>
          <p className="text-[44px] font-black text-white leading-none">{v.value}<span className="text-[16px] text-[#888] font-normal ml-1">{v.unit}</span></p>
          <p className="text-[12px] text-[#888] mt-1">{v.status}</p>
          <div className="mt-4 h-2 rounded-full bg-[#2a2a2a] overflow-hidden">
            <div className="h-full bg-white rounded-full" style={{ width: `${v.pct}%` }}/>
          </div>
        </div>
        <div className="rounded-[20px] p-4" style={{ background: "#1a1a1a" }}>
          <p className="text-[12px] font-bold text-white mb-3">过去 8 小时变化</p>
          <LineChart points={v.sparkline} color="#ffffff" height={100}/>
        </div>
        <div className="rounded-[20px] p-4" style={{ background: "#1a1a1a" }}>
          <p className="text-[12px] font-bold text-white mb-1.5">AI 洞察</p>
          <p className="text-[12px] text-[#aaa] leading-relaxed">
            {k === "recovery" && "睡眠后恢复度迅速上升,适合今天进行高强度运动。"}
            {k === "stress" && "压力指数处于稳定区间,暂不推荐呼吸/冥想。"}
            {k === "sleep" && "深睡比例比平时高 12%,睡眠效率良好。"}
            {k === "hr" && "静息心率平均 64bpm,状态优秀,与恢复度同步变化中。"}
          </p>
        </div>
      </div>
      <GNB />
    </div>
  );
}

function TodayStepsPage({ onBack }: { onBack: () => void }) {
  const steps = 7500;
  const weekData = [
    { day: "Sun", val: 5858 }, { day: "Mon", val: 7500 }, { day: "Tue", val: 5210 },
    { day: "Wed", val: 4750 }, { day: "Thu", val: 6580 }, { day: "Fri", val: 7000 }, { day: "Sat", val: 6024 },
  ];
  const maxVal = Math.max(...weekData.map(d => d.val));
  return (
    <div className="flex flex-col h-full page-bg">
      <StatusBar />
      <div className="px-5 pt-2 pb-4 flex items-center justify-between">
        <button onClick={onBack} className="w-8 h-8 flex items-center justify-center card-press">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="#202020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h1 className="text-[17px] font-semibold text-[#202020]">Today's Steps</h1>
        <div className="w-8"/>
      </div>
      <div className="flex-1 overflow-y-auto pb-28 px-5">
        <p className="text-center text-[30px] font-black text-[#202020] mb-1">
          {steps.toLocaleString()} <span className="text-[16px] font-normal text-[#adadad]">steps</span>
        </p>
        <div className="flex justify-center mb-8 mt-4">
          <div className="relative">
            <CircularSteps value={steps} max={10000} />
            <p className="text-center text-[11px] text-[#adadad] mt-2">75% Goal</p>
          </div>
        </div>
        <div className="bg-white rounded-[24px] p-5">
          <p className="text-[13px] font-bold text-[#202020] mb-5">February 27 - March 4</p>
          <div className="flex items-end gap-1.5 h-[130px]">
            {weekData.map(d => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[8px] text-[#adadad]">{(d.val / 1000).toFixed(1)}k</span>
                <div className="w-full rounded-[5px] bg-[#202020]" style={{ height: `${(d.val / maxVal) * 90}px` }}/>
                <span className="text-[9px] text-[#adadad]">{d.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <GNB />
    </div>
  );
}

function TrainingPage({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState<"week" | "month">("week");
  const activities = [
    { name: "RUNNING", count: "5 times",  dist: "19.5km", time: "02h05m", img: "/activity_running_group.jpg" },
    { name: "WALKING", count: "10 times", dist: "8km",    time: "01h08m", img: "/activity_walking.jpg" },
    { name: "HIKING",  count: "5 times",  dist: "19.5km", time: "00h00m", img: "/fig_mountain_fog.jpg" },
    { name: "CYCLING", count: "5 times",  dist: "30km",   time: "01h15m", img: "/activity_cycling.jpg" },
  ];
  return (
    <div className="flex flex-col h-full page-bg">
      <StatusBar />
      <div className="px-5 pt-2 pb-4 flex items-center justify-between">
        <button onClick={onBack} className="w-8 h-8 flex items-center justify-center card-press">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="#202020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h1 className="text-[17px] font-semibold text-[#202020]">training & practice</h1>
        <div className="w-8"/>
      </div>
      <div className="px-5 mb-4">
        <div className="bg-white rounded-[100px] p-1 flex">
          {(["week", "month"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 text-[13px] font-bold py-2.5 rounded-[100px] transition-all ${
                tab === t ? "bg-[#0f0f0f] text-white" : "text-[#999]"
              }`}>{t === "week" ? "This Week" : "This Month"}</button>
          ))}
        </div>
      </div>
      <p className="text-[12px] text-[#adadad] text-center mb-4">February 27 - March 4</p>
      <div className="flex-1 overflow-y-auto pb-28 px-5">
        <div className="grid grid-cols-2 gap-3 mb-4">
          {activities.map(a => (
            <div key={a.name} className="relative rounded-[20px] overflow-hidden card-press" style={{ aspectRatio: "1/1" }}>
              <img src={a.img} alt={a.name} className="absolute inset-0 w-full h-full object-cover"/>
              <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.72) 100%)" }}/>
              <div className="absolute inset-0 p-3 flex flex-col justify-between">
                <span className="text-[11px] font-black text-white tracking-wider">{a.name}</span>
                <div>
                  <p className="text-[10px] text-white/60">{a.count} · {a.dist}</p>
                  <p className="text-[17px] font-black text-white">{a.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-[#141414] rounded-[20px] p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#2a2a2a] flex items-center justify-center shrink-0">
            <TrophyIcon size={20} stroke="#fff"/>
          </div>
          <div>
            <p className="text-[10px] font-black text-white tracking-wider mb-0.5">BEST RECORD OF THE WEEK</p>
            <p className="text-[11px] text-[#888]">LONGEST RUNNING DISTANCE 8 KILOMETERS</p>
            <p className="text-[10px] text-[#555]">FRIDAY, FEBRUARY 27TH</p>
          </div>
        </div>
      </div>
      <GNB />
    </div>
  );
}

/* ─────────────────────────────────────────
   4. VITALS 主页
───────────────────────────────────────── */

type SubView = null | "todaySteps" | "training" | string;

export default function VitalsPage() {
  const [subView, setSubView] = useState<SubView>(null);
  const [period, setPeriod] = useState<"day" | "week" | "month">("day");

  const metric = quickMetrics.find(m => m.id === subView);
  const coreKey = (["recovery","stress","sleep","hr"] as VitalKey[]).find(k => k === subView);

  if (metric)                    return <MetricDetailPage m={metric} onBack={() => setSubView(null)} />;
  if (coreKey)                   return <CoreVitalDetailPage k={coreKey} onBack={() => setSubView(null)} />;
  if (subView === "todaySteps")  return <TodayStepsPage onBack={() => setSubView(null)} />;
  if (subView === "training")    return <TrainingPage onBack={() => setSubView(null)} />;

  const score = 86;
  const tlMax = Math.max(...todayTimeline);
  const wkMax = Math.max(...weekTrend.map(w => w.score));

  return (
    <div className="flex flex-col h-full" style={{ background: "#0f0f0f" }}>
      <StatusBar dark />

      {/* 页头 */}
      <div className="px-5 pt-1 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="/심볼.png" alt="XO" className="w-5 h-5 object-contain" style={{ filter: "invert(1)" }}/>{/* logo */}
          <span className="text-[13px] text-[#666]">Wearing Boost</span>
          <span className="text-[13px] font-black text-white">⊕ 50%</span>
        </div>
        <button className="w-8 h-8 flex items-center justify-center">
          <svg width="4" height="18" viewBox="0 0 4 18" fill="#555">
            <circle cx="2" cy="2" r="2"/><circle cx="2" cy="9" r="2"/><circle cx="2" cy="16" r="2"/>
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-28 px-4 space-y-3 pt-1">

        {/* 周期切换 */}
        <div className="rounded-[100px] p-1 flex" style={{ background: "#1a1a1a" }}>
          {(["day","week","month"] as const).map(p => (
            <button key={p} onClick={() => setPeriod(p)}
              className={`flex-1 text-[12px] font-bold py-2 rounded-[100px] transition-all ${
                period === p ? "bg-white text-[#0f0f0f]" : "text-[#666]"
              }`}>
              {p === "day" ? "Today" : p === "week" ? "Week" : "Month"}
            </button>
          ))}
        </div>

        {/* Vital Score 主卡片 */}
        <div className="rounded-[24px] p-5" style={{ background: "linear-gradient(160deg, #1f1f1f 0%, #111 100%)" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase mb-1">Today's Condition</p>
              <p className="text-[20px] font-black text-white">极佳</p>
              <p className="text-[12px] text-[#888] mt-0.5">状态等级 · 恢复良好</p>
            </div>
            <VitalScoreRing score={score} />
          </div>
          <div className="rounded-[14px] p-3 flex items-start gap-2.5" style={{ background: "#0a0a0a", border: "1px solid #232323" }}>
            <div className="w-7 h-7 rounded-full bg-[#2a2a2a] flex items-center justify-center shrink-0 mt-0.5">
              <SparkleIcon size={14} stroke="#fff"/>
            </div>
            <div>
              <p className="text-[10px] text-white font-bold mb-0.5">AI INSIGHT</p>
              <p className="text-[12px] text-[#aaa] leading-relaxed">
                恢复度 88%,优秀。比昨日压力 -42%,睡眠质量 92 分。
                适合高强度运动。
              </p>
            </div>
          </div>
        </div>

        {/* 核心 4 指标网格 (恢复度/压力/睡眠/心率) */}
        <div className="grid grid-cols-2 gap-2.5">
          <CoreVitalCard k="recovery" onPress={() => setSubView("recovery")}/>
          <CoreVitalCard k="stress"   onPress={() => setSubView("stress")}/>
          <CoreVitalCard k="sleep"    onPress={() => setSubView("sleep")}/>
          <CoreVitalCard k="hr"       onPress={() => setSubView("hr")}/>
        </div>

        {/* 各时段变化图 (24h) */}
        <div className="rounded-[20px] p-4" style={{ background: "#1a1a1a" }}>
          <div className="flex items-center justify-between mb-2">
            <p className="text-[12px] font-bold text-white">各时段状态</p>
            <span className="text-[10px] text-[#777]">00 - 24h</span>
          </div>
          <LineChart points={todayTimeline} color="#ffffff" height={90}/>
          <div className="flex justify-between text-[9px] text-[#666] mt-1">
            {["00","04","08","12","16","20","24"].map(t => <span key={t}>{t}</span>)}
          </div>
        </div>

        {/* 周状态趋势 */}
        <div className="rounded-[20px] p-4" style={{ background: "#1a1a1a" }}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-[12px] font-bold text-white">周 Vital Score 趋势</p>
            <span className="text-[10px] text-[#777]">avg 84.1</span>
          </div>
          <div className="flex items-end gap-1.5 h-[80px]">
            {weekTrend.map(d => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[8px] text-[#888]">{d.score}</span>
                <div className="w-full rounded-[3px] bg-white" style={{ height: `${(d.score / wkMax) * 60}px`, opacity: 0.5 + (d.score / 100) * 0.5 }}/>
                <span className="text-[8px] text-[#666]">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reward 卡片 */}
        <div className="rounded-[24px] p-5 flex items-center justify-between"
             style={{ background: "linear-gradient(135deg, #272727 0%, #111 100%)" }}>
          <div>
            <p className="text-[11px] text-[#707070] font-bold mb-2">Reward</p>
            <p className="text-[28px] font-black text-white leading-none tracking-tight">24,450.89</p>
            <p className="text-[12px] text-[#888] font-bold mt-1 tracking-widest">AIOS</p>
          </div>
          <HexBadge level={3} size={80} />
        </div>

        {/* 活动 2x2 网格 */}
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => setSubView("todaySteps")}
            className="rounded-[24px] p-4 flex flex-col card-press" style={{ background: "#1a1a1a" }}>
            <p className="text-[11px] text-[#888] font-bold mb-3">Today steps</p>
            <div className="flex justify-center mb-1"><CircularSteps value={7500} max={10000} /></div>
            <p className="text-[11px] text-[#888] text-center">75% Goal</p>
          </button>

          <button className="rounded-[24px] p-4 flex flex-col card-press" style={{ background: "#1a1a1a" }}>
            <p className="text-[11px] text-[#888] font-bold mb-3">Month steps</p>
            <div className="flex-1 flex items-center justify-center py-2">
              <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                <rect x="3" y="8" width="38" height="33" rx="4" stroke="#555" strokeWidth="2"/>
                <path d="M3 16h38" stroke="#555" strokeWidth="2"/>
                <path d="M14 4v8M30 4v8" stroke="#555" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <p className="text-[26px] font-black text-white text-center leading-none">29 / 31</p>
          </button>

          <button onClick={() => setSubView("training")}
            className="rounded-[24px] p-4 flex flex-col card-press" style={{ background: "#1a1a1a" }}>
            <p className="text-[11px] text-[#888] font-bold leading-snug mb-3">training &<br/>practice</p>
            <p className="text-[11px] text-[#555] mb-1">riding</p>
            <p className="text-[26px] font-black text-white leading-none">1.80km</p>
          </button>

          <button className="rounded-[24px] p-4 flex flex-col card-press" style={{ background: "#1a1a1a" }}>
            <p className="text-[11px] text-[#888] font-bold mb-2">medal</p>
            <div className="flex justify-center mb-1"><HexBadge level={3} size={64} /></div>
            <p className="text-[9px] text-[#888] text-center leading-tight">Perfect week activities</p>
            <p className="text-[9px] text-[#555] text-center mt-0.5">2026. 03. 20</p>
          </button>
        </div>

        {/* Quick View */}
        <div className="rounded-[24px] p-4" style={{ background: "#1a1a1a" }}>
          <p className="text-[14px] font-bold text-white mb-3">Quick View</p>
          <div className="grid grid-cols-4 gap-2">
            {quickMetrics.map(m => (
              <button key={m.id} onClick={() => setSubView(m.id)}
                className="bg-[#252525] rounded-[14px] px-1 py-3 flex flex-col items-center gap-1.5 card-press">
                <div className="h-[18px] flex items-center justify-center">
                  <m.Icon size={16} stroke="#fff"/>
                </div>
                <span className="text-[8.5px] text-[#888] text-center leading-tight px-0.5">{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 最近状态变化历史 */}
        <div className="rounded-[24px] p-4" style={{ background: "#1a1a1a" }}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-[14px] font-bold text-white">最近状态变化</p>
            <button className="text-[10px] text-[#888] font-bold tracking-wider">SHOW ALL</button>
          </div>
          <div className="flex flex-col gap-2">
            {recentEvents.map((e, i) => (
              <div key={i} className="flex items-start gap-3 py-2 border-t border-[#222] first:border-t-0 first:pt-0">
                <div className="w-8 h-8 rounded-full bg-[#252525] flex items-center justify-center shrink-0">
                  <e.Icon size={14} stroke="#fff"/>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold text-white">{e.title}</p>
                  <p className="text-[10px] text-[#777] mt-0.5">{e.detail}</p>
                </div>
                <span className="text-[10px] text-[#666] font-mono shrink-0">{e.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <GNB />
    </div>
  );
}
