"use client";

import { useState, useMemo } from "react";
import StatusBar from "@/components/StatusBar";
import GNB from "@/components/GNB";
import { UsersIcon, SparkleIcon, PlusIcon } from "@/components/icons";

/* ─────────────────────────────────────────
   1. 人脸头像辅助 (pravatar)
───────────────────────────────────────── */

/** 基于 seed 返回一致的人脸图片 URL。seed 相同则为同一人 */
const avatarUrl = (seed: string, size = 96) =>
  `https://i.pravatar.cc/${size}?u=${encodeURIComponent(seed)}`;

/** 圆形人脸头像组件 */
function FaceAvatar({
  seed, size = 40, online, onClick, ringColor = "white",
}: {
  seed: string; size?: number; online?: boolean;
  onClick?: () => void; ringColor?: string;
}) {
  const handler = onClick ? { onClick, className: "card-press cursor-pointer" } : {};
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} {...handler}>
      <img
        src={avatarUrl(seed, size * 2)}
        alt={seed}
        className="rounded-full object-cover bg-[#252525]"
        style={{ width: size, height: size }}
      />
      {online != null && (
        <div className="absolute bottom-0 right-0 rounded-full"
          style={{
            width: Math.max(size * 0.22, 8),
            height: Math.max(size * 0.22, 8),
            background: online ? "#22c55e" : "#666",
            border: `2px solid ${ringColor}`,
          }}/>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   2. 数据定义
───────────────────────────────────────── */

type ChatRoom = {
  id: number; name: string;
  type: "group" | "personal";
  mission: boolean;
  missionTitle?: string;
  missionType?: "XO" | "1ON1" | "GROUP" | "HELP" | "BONUS";
  members?: number;
  lastMsg: string; lastMsgRaw: string;
  time: string; timestamp: number;
  unread: number; active: boolean; done: boolean;
  /** 1:1 时为对方昵称(seed)。群组时为代表任务图片路径(/...) */
  avatarSeed: string;
  isGroupImage?: boolean;
};

const chatList: ChatRoom[] = [
  { id: 1, name: "汉江晨跑团", type: "group", mission: true,
    missionTitle: "汉江晨跑团招募", missionType: "GROUP", members: 8,
    lastMsg: "ring_jay: 明天 6 点在汝矣岛喷泉前集合!", lastMsgRaw: "明天 6 点在汝矣岛喷泉前集合!",
    time: "刚刚", timestamp: 60, unread: 5, active: true, done: false,
    avatarSeed: "/fig_running_night.jpg", isGroupImage: true },
  { id: 2, name: "run_hana", type: "personal", mission: false,
    members: 2,
    lastMsg: "在首尔林一起跑步", lastMsgRaw: "在首尔林一起跑步",
    time: "12 分钟前", timestamp: 720, unread: 1, active: true, done: false,
    avatarSeed: "run_hana" },
  { id: 3, name: "XO FIT 2025 展位", type: "group", mission: true,
    missionTitle: "XO FIT 2025 展位访问活动", missionType: "BONUS", members: 156,
    lastMsg: "AI 摘要: 已公告展位位置及参与认证方法", lastMsgRaw: "展位 C 区位置确定",
    time: "1 小时前", timestamp: 3600, unread: 0, active: false, done: false,
    avatarSeed: "/activity_event_expo.jpg", isGroupImage: true },
  { id: 4, name: "seoul_kim", type: "personal", mission: true,
    missionTitle: "江南站 → COEX 路线指引", missionType: "HELP", members: 2,
    lastMsg: "路线指引任务完成!谢谢", lastMsgRaw: "路线指引任务完成!谢谢",
    time: "昨天", timestamp: 86400, unread: 0, active: false, done: true,
    avatarSeed: "seoul_kim" },
  { id: 5, name: "周步数挑战", type: "group", mission: true,
    missionTitle: "今日 10,000 步达成挑战", missionType: "XO", members: 2840,
    lastMsg: "今日达成 10,000 步了吗?", lastMsgRaw: "今日达成 10,000 步了吗?",
    time: "昨天", timestamp: 90000, unread: 0, active: false, done: false,
    avatarSeed: "/activity_walking.jpg", isGroupImage: true },
  { id: 6, name: "research_min", type: "personal", mission: false,
    members: 2,
    lastMsg: "感谢参与问卷调查!", lastMsgRaw: "感谢参与问卷调查!",
    time: "2 天前", timestamp: 172800, unread: 0, active: false, done: true,
    avatarSeed: "research_min" },
];

type Message = {
  id: number;
  sender: string;        // "me" | "system" | user id
  senderGrade?: string;
  content: string;
  time: string;
};

/* sender → 等级/在线映射 (用于个人资料弹窗) */
type SenderProfile = { grade: string; online: boolean };
const senderProfiles: Record<string, SenderProfile> = {
  ring_jay:       { grade: "Elite",    online: true  },
  run_hana:       { grade: "Awakened", online: true  },
  seoul_kim:      { grade: "Origin",   online: false },
  fit_miso:       { grade: "Origin",   online: false },
  track_seo:      { grade: "Awakened", online: true  },
  XOFIT_Official: { grade: "B2C",      online: true  },
  research_min:   { grade: "Origin",   online: true  },
  xo_taeyang:     { grade: "Elite",    online: true  },
  pace_yuna:      { grade: "Origin",   online: false },
  yoga_minji:     { grade: "Origin",   online: true  },
  tour_lee:       { grade: "Origin",   online: false },
  groupie_kim:    { grade: "Elite",    online: true  },
};
const getSenderProfile = (sender: string): SenderProfile =>
  senderProfiles[sender] ?? { grade: "Origin", online: false };

/* 任务详情数据 (chat → 任务查看弹窗用) */
type MissionDetail = {
  type: "XO" | "1ON1" | "GROUP" | "HELP" | "BONUS";
  subtype: string;
  format: "O2O" | "ON";
  badge: string;
  title: string;
  creator: string;
  grade: string;
  creatorOnline: boolean;
  location: string;
  address: string;
  dist: string;
  startAt: string;
  duration: string;
  joined: number;
  max: number;
  reward: string;
  deadline: string;
  image: string;
  description: string;
};

const missionDetailMap: Record<number, MissionDetail> = {
  1: {
    type: "GROUP", subtype: "O2O · 跑步", format: "O2O", badge: "badge-group",
    title: "汉江晨跑团招募",
    creator: "ring_jay", grade: "Elite", creatorOnline: true,
    location: "汝矣岛汉江公园", address: "首尔特别市永登浦区汝矣东路 330", dist: "0.8km",
    startAt: "明天 06:00", duration: "1 小时",
    joined: 7, max: 12, reward: "142 AIOS", deadline: "D-1",
    image: "/fig_running_night.jpg",
    description: "在汝矣岛喷泉前集合,以 5km 轻松配速(6 分/km)一起跑。欢迎新手。跑步后咖啡解散。",
  },
  3: {
    type: "BONUS", subtype: "O2O · 活动参与", format: "O2O", badge: "badge-bonus",
    title: "XO FIT 2025 展位访问活动",
    creator: "XOFIT_Official", grade: "B2C", creatorOnline: true,
    location: "COEX Hall B", address: "首尔特别市江南区永东大路 513", dist: "3.1km",
    startAt: "4.26 周六 10:00", duration: "8 小时",
    joined: 156, max: 500, reward: "300 AIOS", deadline: "D-3",
    image: "/activity_event_expo.jpg",
    description: "访问 COEX Hall B 内 XO FIT 2025 展位 C 区后进行戒指认证。展场内体验展位自由使用。",
  },
  4: {
    type: "HELP", subtype: "O2O · 路线指引", format: "O2O", badge: "badge-help",
    title: "江南站 → COEX 路线指引申请",
    creator: "seoul_kim", grade: "Origin", creatorOnline: false,
    location: "江南站 2 号出口", address: "首尔特别市江南区江南大路 396", dist: "1.2km",
    startAt: "昨天 15:30", duration: "40 分钟",
    joined: 1, max: 1, reward: "80 AIOS", deadline: "完成",
    image: "/activity_city_street.jpg",
    description: "外国游客路线指引申请。优先英语者。陪同至 COEX 入口。",
  },
  5: {
    type: "XO", subtype: "ON · 步数任务", format: "ON", badge: "badge-xo",
    title: "今日 10,000 步达成挑战",
    creator: "SYSTEM", grade: "—", creatorOnline: true,
    location: "任何地方", address: "—", dist: "—",
    startAt: "今日午夜前", duration: "24 小时",
    joined: 2840, max: 0, reward: "25 AIOS", deadline: "D-0",
    image: "/activity_walking.jpg",
    description: "戒指测量步数达 10,000 步自动积分。系统任务。",
  },
};

/* ─────────────────────────────────────────
   ProfileToast (聊天场景用 - 移动框架内弹窗)
───────────────────────────────────────── */

function ProfileToast({ user, onClose, onStartChat }: {
  user: { id: string; grade: string; online: boolean };
  onClose: () => void;
  onStartChat?: () => void;
}) {
  const [followed, setFollowed] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState("");

  return (
    <div className="absolute inset-0 z-[60] flex items-center justify-center px-5"
         style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(2px)" }}
         onClick={onClose}>
      <div className="w-full max-w-[340px] rounded-[24px] p-6 relative animate-fade-up"
           style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
           onClick={e => e.stopPropagation()}>
        <button onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center text-[#666]">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>

        {/* 个人资料 */}
        <div className="flex flex-col items-center mb-4">
          <div className="relative mb-2">
            <FaceAvatar seed={user.id} size={80} ringColor="#1a1a1a"/>
            <div className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full text-[8px] font-black"
                 style={{ background: user.online ? "white" : "#444", color: user.online ? "#0f0f0f" : "#aaa" }}>
              {user.online ? "ON" : "OFF"}
            </div>
          </div>
          <p className="text-[16px] font-bold text-white">@{user.id}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#252525] text-white">{user.grade}</span>
            <span className="text-[10px] text-[#888]">信任度 92%</span>
          </div>
        </div>

        {/* 统计 */}
        <div className="grid grid-cols-3 gap-2 mb-4 py-3 rounded-[14px]" style={{ background: "#252525" }}>
          {[
            { l: "参与", v: "37" },
            { l: "创建", v: "8" },
            { l: "评分", v: "4.9" },
          ].map(s => (
            <div key={s.l} className="text-center">
              <p className="text-[16px] font-black text-white leading-none">{s.v}</p>
              <p className="text-[10px] text-[#888] mt-1">{s.l}</p>
            </div>
          ))}
        </div>

        {/* 操作 */}
        <div className="space-y-2">
          {onStartChat && (
            <button onClick={onStartChat}
              className="w-full py-3 rounded-[100px] text-[13px] font-bold card-press"
              style={{ background: "white", color: "#0f0f0f" }}>
              开始 1:1 对话
            </button>
          )}
          <button onClick={() => setFollowed(!followed)}
            className="w-full py-2.5 rounded-[100px] text-[12px] font-bold card-press"
            style={{
              background: followed ? "#252525" : "#0f0f0f",
              color: followed ? "#aaa" : "white",
              border: followed ? "1px solid #333" : "none"
            }}>
            {followed ? "关注中" : "关注"}
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setBlocked(!blocked)}
              className="py-2.5 rounded-[100px] text-[12px] font-bold text-[#aaa] card-press"
              style={{ background: "#252525", border: "1px solid #333" }}>
              {blocked ? "解除屏蔽" : "屏蔽"}
            </button>
            <button onClick={() => setReportOpen(true)}
              className="py-2.5 rounded-[100px] text-[12px] font-bold text-[#aaa] card-press"
              style={{ background: "#252525", border: "1px solid #333" }}>
              举报
            </button>
          </div>
        </div>

        {/* 举报理由输入 */}
        {reportOpen && (
          <div className="absolute inset-0 rounded-[24px] p-6 flex flex-col"
               style={{ background: "#1a1a1a" }}
               onClick={e => e.stopPropagation()}>
            <button onClick={() => setReportOpen(false)}
              className="self-start w-8 h-8 flex items-center justify-center text-[#666] -ml-2 -mt-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <p className="text-[15px] font-bold text-white mb-3">举报理由</p>
            <textarea
              value={reportReason}
              onChange={e => setReportReason(e.target.value)}
              placeholder="请输入举报理由..."
              autoFocus
              className="flex-1 rounded-[12px] p-3 text-[12px] text-white outline-none resize-none mb-3"
              style={{ background: "#252525", border: "1px solid #333" }}
            />
            <button
              onClick={() => { setReportOpen(false); setReportReason(""); onClose(); }}
              disabled={!reportReason.trim()}
              className="py-3 rounded-[100px] text-[13px] font-bold card-press disabled:opacity-40"
              style={{ background: "white", color: "#0f0f0f" }}>
              提交举报
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   任务详情弹窗 (聊天场景用)
───────────────────────────────────────── */

function MissionDetailPopup({ data, onClose }: { data: MissionDetail; onClose: () => void }) {
  const joinPct = data.max > 0 ? Math.min((data.joined / data.max) * 100, 100) : 100;

  return (
    /* 移动框架内 dim + sheet */
    <div className="absolute inset-0 z-[60] flex items-end"
         style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(2px)" }}
         onClick={onClose}>
      <div className="relative w-full flex flex-col rounded-t-[28px] overflow-hidden animate-fade-up"
           style={{ background: "#0f0f0f", height: "92%", border: "1px solid #1f1f1f" }}
           onClick={e => e.stopPropagation()}>

        {/* sheet 句柄 */}
        <div className="flex justify-center pt-2 pb-1 absolute top-0 left-0 right-0 z-40">
          <div className="w-10 h-1 rounded-full bg-white/30"/>
        </div>

        {/* 页头 (X + 标签) */}
        <div className="absolute top-3 left-0 right-0 z-30 flex items-center justify-between px-3 pt-1">
          <div className="px-3 py-1.5 rounded-full"
               style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)" }}>
            <span className="text-[10px] font-bold text-white tracking-wider">任务详情</span>
          </div>
          <button onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center card-press"
            style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M6 18L18 6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pb-6">
        {/* Hero */}
        <div className="relative w-full" style={{ aspectRatio: "16/13" }}>
          <img src={data.image} alt={data.title} className="absolute inset-0 w-full h-full object-cover"/>
          <div className="absolute inset-0"
               style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.1) 30%, rgba(0,0,0,0.4) 60%, rgba(15,15,15,1) 100%)" }}/>
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="flex items-center gap-1.5 mb-3">
              <span className={`${data.badge} text-[10px] font-black text-white px-2.5 py-1 rounded-full`}>
                {data.type}
              </span>
              <span className="text-[10px] font-bold text-white px-2.5 py-1 rounded-full"
                    style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}>
                {data.subtype}
              </span>
              <span className="ml-auto text-[10px] font-bold text-white px-2.5 py-1 rounded-full"
                    style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}>
                {data.deadline}
              </span>
            </div>
            <h1 className="text-[20px] font-black text-white leading-tight mb-2">{data.title}</h1>
            <div className="flex items-center gap-3 text-[12px] text-white/70">
              <span className="inline-flex items-center gap-1">
                <UsersIcon size={12} stroke="currentColor"/>
                {data.joined}{data.max > 0 ? `/${data.max}人` : "人参与"}
              </span>
              <span>·</span>
              <span>+{data.reward}</span>
            </div>
          </div>
        </div>

        <div className="px-4 -mt-2 space-y-3">
          {/* 创建者 */}
          <div className="rounded-[18px] p-4 flex items-center gap-3"
               style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
            <FaceAvatar seed={data.creator} size={44} online={data.creatorOnline} ringColor="#1a1a1a"/>
            <div className="flex-1">
              <div className="flex items-center gap-1.5">
                <p className="text-[13px] font-bold text-white">@{data.creator}</p>
                <span className="text-[8px] font-black bg-[#252525] text-white px-1.5 py-0.5 rounded-full">{data.grade}</span>
              </div>
              <p className="text-[10px] text-[#888] mt-0.5">任务 创建者</p>
            </div>
          </div>

          {/* 时间/地点 */}
          <div className="rounded-[18px] p-4 space-y-3" style={{ background: "#1a1a1a" }}>
            <div className="flex items-start gap-3 pb-3 border-b border-[#252525]">
              <div className="w-8 h-8 rounded-full bg-[#252525] flex items-center justify-center shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="5" width="18" height="16" rx="2" stroke="#fff" strokeWidth="1.7"/>
                  <path d="M3 10h18M8 3v4M16 3v4" stroke="#fff" strokeWidth="1.7" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase mb-1">执行日程</p>
                <p className="text-[13px] font-bold text-white">{data.startAt}</p>
                <p className="text-[11px] text-white/60 mt-0.5">共 {data.duration}</p>
              </div>
            </div>
            {data.format === "O2O" && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#252525] flex items-center justify-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C8.1 2 5 5.1 5 9c0 5.3 7 12.5 7 12.5S19 14.3 19 9c0-3.9-3.1-7-7-7zm0 9.5c-1.4 0-2.5-1.1-2.5-2.5S10.6 6.5 12 6.5s2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5z" fill="#fff"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase mb-1">执行位置</p>
                  <p className="text-[13px] font-bold text-white">{data.location}</p>
                  <p className="text-[11px] text-white/60 mt-0.5">{data.address} · {data.dist}</p>
                </div>
              </div>
            )}
          </div>

          {/* 详细说明 */}
          <div className="rounded-[18px] p-4" style={{ background: "#1a1a1a" }}>
            <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase mb-2">任务详情</p>
            <p className="text-[13px] text-white/85 leading-relaxed">{data.description}</p>
          </div>

          {/* 参与情况 */}
          <div className="rounded-[18px] p-4" style={{ background: "#1a1a1a" }}>
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase">参与情况</p>
              <p className="text-[13px] font-bold text-white">
                {data.joined}{data.max > 0 ? ` / ${data.max}人` : "人"}
              </p>
            </div>
            {data.max > 0 && (
              <div className="h-2 rounded-full bg-[#2a2a2a] overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{ width: `${joinPct}%` }}/>
              </div>
            )}
          </div>

          {/* 奖励 */}
          <div className="rounded-[18px] p-4 flex items-center justify-between"
               style={{ background: "linear-gradient(135deg, #2a2a2a 0%, #141414 100%)" }}>
            <div>
              <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase mb-1">完成时奖励</p>
              <p className="text-[20px] font-black text-white">+{data.reward}</p>
            </div>
            <span className="text-[10px] text-[#888]">参与确认状态</span>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

const chatMessages: Record<number, Message[]> = {
  1: [
    { id: 1, sender: "system", content: "@ring_jay 创建了聊天室", time: "昨天 22:00" },
    { id: 2, sender: "ring_jay",  senderGrade: "Elite",    content: "大家好!都到齐了 ◯", time: "昨天 22:05" },
    { id: 3, sender: "run_hana",  senderGrade: "Awakened", content: "明天 6 点喷泉前对吗?",  time: "昨天 22:30" },
    { id: 4, sender: "me",                                  content: "是的,我也是这么知道的",        time: "昨天 22:32" },
    { id: 5, sender: "track_seo", senderGrade: "Awakened", content: "喷泉具体在哪里请告诉我", time: "今天 05:50" },
    { id: 6, sender: "ring_jay",  senderGrade: "Elite",    content: "汝矣岛汉江公园主喷泉。地铁 5 号线汝矣渡口站 2 号出口步行 5 分钟", time: "今天 05:55" },
    { id: 7, sender: "ring_jay",  senderGrade: "Elite",    content: "明天 6 点在汝矣岛喷泉前集合!", time: "刚刚" },
  ],
  2: [
    { id: 1, sender: "system", content: "与 @run_hana 开始 1:1 对话", time: "今天 10:00" },
    { id: 2, sender: "run_hana", senderGrade: "Awakened", content: "您好!看到 1ON1 任务申请来联系", time: "今天 10:05" },
    { id: 3, sender: "me", content: "您好", time: "今天 10:08" },
    { id: 4, sender: "run_hana", senderGrade: "Awakened", content: "在首尔林一起跑步", time: "12 分钟前" },
  ],
  3: [
    { id: 1, sender: "system", content: "群聊已开始 · 156 人参与", time: "昨天 18:00" },
    { id: 2, sender: "XOFIT_Official", senderGrade: "B2C", content: "[公告] 展位位置在 COEX Hall B C 区", time: "昨天 18:05" },
    { id: 3, sender: "fit_miso",       senderGrade: "Origin", content: "是否需要提前申请?", time: "1 小时前" },
    { id: 4, sender: "system", content: "AI 摘要: 已公告展位位置及参与认证方法", time: "1 小时前" },
  ],
  4: [
    { id: 1, sender: "system", content: "与 @seoul_kim 开始 1:1 对话 · HELP 任务", time: "昨天 14:00" },
    { id: 2, sender: "seoul_kim", senderGrade: "Origin", content: "您好,我到江南站了", time: "昨天 14:30" },
    { id: 3, sender: "me", content: "好的,在 2 号出口前的咖啡厅见", time: "昨天 14:32" },
    { id: 4, sender: "seoul_kim", senderGrade: "Origin", content: "已被很好地引导到 COEX 入口,谢谢!", time: "昨天 16:10" },
    { id: 5, sender: "system", content: "✓ 任务完成 · 奖励 80 AIOS 发放", time: "昨天 16:15" },
    { id: 6, sender: "seoul_kim", senderGrade: "Origin", content: "路线指引任务完成!谢谢", time: "昨天 16:20" },
  ],
  5: [
    { id: 1, sender: "system", content: "周步数挑战聊天 · 2,840 人参与", time: "星期一" },
    { id: 2, sender: "ring_jay", senderGrade: "Elite", content: "今日达成 12,000 步!", time: "昨天" },
    { id: 3, sender: "me", content: "是 8,500 步... 还要多走一点", time: "昨天" },
    { id: 4, sender: "system", content: "今日达成 10,000 步了吗?", time: "昨天" },
  ],
  6: [
    { id: 1, sender: "system", content: "与 @research_min 1:1 对话 · 问卷任务", time: "2 天前" },
    { id: 2, sender: "me", content: "已提交问卷回答", time: "2 天前" },
    { id: 3, sender: "research_min", senderGrade: "Origin", content: "感谢参与问卷调查!", time: "2 天前" },
    { id: 4, sender: "system", content: "✓ 任务完成 · 奖励 30 AIOS 发放", time: "2 天前" },
  ],
};

const follows = [
  { id: 1, name: "ring_jay",   grade: "Elite",    online: true  },
  { id: 2, name: "run_hana",   grade: "Awakened", online: true  },
  { id: 3, name: "seoul_kim",  grade: "Origin",   online: false },
  { id: 4, name: "fit_miso",   grade: "Origin",   online: false },
  { id: 5, name: "xo_taeyang", grade: "Elite",    online: true  },
];

/* ─────────────────────────────────────────
   2. ChatRoomPage (2depth - 即时通讯)
───────────────────────────────────────── */

function ChatRoomPage({ room, onBack }: { room: ChatRoom; onBack: () => void }) {
  const initialMessages = chatMessages[room.id] ?? [];
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [showAi, setShowAi] = useState(true);
  const [missionPopup, setMissionPopup] = useState(false);
  const [profileTarget, setProfileTarget] = useState<{ id: string; grade: string; online: boolean } | null>(null);
  const missionData = room.mission ? missionDetailMap[room.id] : null;

  const openProfile = (sender: string) => {
    if (sender === "me" || sender === "system") return;
    const p = getSenderProfile(sender);
    setProfileTarget({ id: sender, grade: p.grade, online: p.online });
  };

  const send = () => {
    if (!input.trim() || room.done) return;
    setMessages(prev => [
      ...prev,
      { id: Date.now(), sender: "me", content: input.trim(), time: "刚刚" },
    ]);
    setInput("");
  };

  // 按日期分组
  const groups: { date: string; items: Message[] }[] = [];
  let currentDate = "";
  messages.forEach(m => {
    const d = m.time.includes("今天") || m.time === "刚刚" || m.time.includes("分前") || m.time.includes("小时前") ? "今天"
            : m.time.includes("昨天") ? "昨天"
            : m.time.includes("星期一") ? "星期一"
            : m.time.includes("2 天前") ? "2 天前"
            : "之前";
    if (d !== currentDate) {
      groups.push({ date: d, items: [m] });
      currentDate = d;
    } else {
      groups[groups.length - 1].items.push(m);
    }
  });

  return (
    <div className="flex flex-col h-full" style={{ background: "#0f0f0f" }}>
      <StatusBar dark />

      {/* 页头 */}
      <div className="px-3 pt-1 pb-2.5 flex items-center justify-between"
           style={{ borderBottom: "1px solid #1f1f1f" }}>
        <button onClick={onBack} className="w-9 h-9 flex items-center justify-center card-press">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div className="flex items-center gap-2 flex-1 min-w-0 px-2">
          {room.isGroupImage ? (
            <img src={room.avatarSeed} alt={room.name}
              className="w-8 h-8 rounded-full object-cover bg-[#252525] shrink-0"/>
          ) : (
            <FaceAvatar
              seed={room.avatarSeed}
              size={32}
              onClick={room.type === "personal" ? () => openProfile(room.avatarSeed) : undefined}
              ringColor="#0f0f0f"
            />
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <p className="text-[14px] font-bold text-white truncate">{room.name}</p>
              {room.done && (
                <span className="text-[8px] font-bold bg-[#252525] text-[#888] px-1.5 py-0.5 rounded-full">完成</span>
              )}
            </div>
            <p className="text-[10px] text-[#666] mt-0.5">
              {room.type === "group"
                ? `${room.members}人参与中`
                : room.active ? "在线" : "离线"}
            </p>
          </div>
        </div>
        <button className="w-9 h-9 flex items-center justify-center">
          <svg width="4" height="18" viewBox="0 0 4 18" fill="#666">
            <circle cx="2" cy="2" r="2"/><circle cx="2" cy="9" r="2"/><circle cx="2" cy="16" r="2"/>
          </svg>
        </button>
      </div>

      {/* 任务信息卡片 */}
      {room.mission && room.missionTitle && (
        <div className="px-3 pt-2.5">
          <div className="rounded-[14px] p-3 flex items-center gap-2.5"
               style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
            <span className={`badge-${room.missionType?.toLowerCase()} text-[8px] font-black text-white px-1.5 py-0.5 rounded-full shrink-0`}>
              {room.missionType}
            </span>
            <p className="text-[11px] text-white font-medium flex-1 truncate">{room.missionTitle}</p>
            <button onClick={() => setMissionPopup(true)}
              className="text-[10px] font-bold text-[#0f0f0f] bg-white px-2.5 py-1 rounded-full card-press shrink-0">
              查看任务
            </button>
          </div>
        </div>
      )}

      {/* AI 摘要 */}
      {showAi && room.unread > 0 && (
        <div className="px-3 pt-2">
          <div className="rounded-[14px] p-3 flex items-start gap-2.5"
               style={{ background: "#181818", border: "1px solid #232323" }}>
            <div className="w-7 h-7 rounded-full bg-[#252525] flex items-center justify-center shrink-0">
              <SparkleIcon size={12} stroke="#fff"/>
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-bold text-white mb-0.5">AI 未读摘要</p>
              <p className="text-[11px] text-[#888] leading-relaxed">
                最近 {room.unread}条消息: {room.lastMsgRaw}
              </p>
            </div>
            <button onClick={() => setShowAi(false)}
              className="w-6 h-6 flex items-center justify-center text-[#555]">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* 消息列表 */}
      <div className={`flex-1 overflow-y-auto px-3 pt-3 ${room.done ? "opacity-60" : ""}`}
           style={{ paddingBottom: room.done ? 100 : 110 }}>
        {groups.map((g, gi) => (
          <div key={gi}>
            {/* 日期分隔线 */}
            <div className="flex items-center gap-2 my-3">
              <div className="flex-1 h-px bg-[#1f1f1f]"/>
              <span className="text-[10px] text-[#555] font-medium">{g.date}</span>
              <div className="flex-1 h-px bg-[#1f1f1f]"/>
            </div>

            {g.items.map((m, mi) => {
              if (m.sender === "system") {
                return (
                  <div key={m.id} className="flex justify-center my-2">
                    <span className="text-[10px] text-[#666] bg-[#161616] px-3 py-1.5 rounded-full">
                      {m.content}
                    </span>
                  </div>
                );
              }
              const isMe = m.sender === "me";
              const prev = g.items[mi - 1];
              const next = g.items[mi + 1];
              const isFirstOfBlock = !prev || prev.sender !== m.sender || prev.sender === "system";
              const isLastOfBlock  = !next || next.sender !== m.sender || next.sender === "system";
              const showSenderInfo = isFirstOfBlock && !isMe;

              return (
                <div key={m.id}
                  className={`flex gap-2 ${isMe ? "justify-end" : "justify-start"}`}
                  style={{ marginTop: isFirstOfBlock ? 10 : 2, marginBottom: isLastOfBlock ? 4 : 0 }}>
                  {/* 对方消息: 左侧头像 (仅块的第一条, 点击 → 个人资料弹窗) */}
                  {!isMe && (
                    <div className="self-end mb-0.5"
                         style={{ visibility: isFirstOfBlock ? "visible" : "hidden" }}>
                      <FaceAvatar
                        seed={m.sender}
                        size={32}
                        onClick={() => openProfile(m.sender)}
                        ringColor="#0f0f0f"
                      />
                    </div>
                  )}
                  <div className={`max-w-[72%] ${isMe ? "items-end" : "items-start"} flex flex-col`}>
                    {showSenderInfo && (
                      <button onClick={() => openProfile(m.sender)}
                        className="flex items-center gap-1.5 mb-1 px-1 card-press">
                        <p className="text-[11px] font-bold text-white">@{m.sender}</p>
                        {m.senderGrade && (
                          <span className="text-[8px] font-black bg-[#252525] text-[#aaa] px-1.5 py-0.5 rounded-full">
                            {m.senderGrade}
                          </span>
                        )}
                      </button>
                    )}
                    <div className="flex items-end gap-1.5">
                      {!isMe && isLastOfBlock && (
                        <span className="text-[9px] text-[#555] mb-1 shrink-0">{m.time.replace(/^.*\s/, "")}</span>
                      )}
                      <div className={`px-3 py-2 ${isMe ? "rounded-[16px] rounded-tr-[6px]" : "rounded-[16px] rounded-tl-[6px]"}`}
                           style={{
                             background: isMe ? "white" : "#1a1a1a",
                             color: isMe ? "#0f0f0f" : "white",
                           }}>
                        <p className="text-[13px] leading-relaxed whitespace-pre-wrap">{m.content}</p>
                      </div>
                      {isMe && isLastOfBlock && (
                        <span className="text-[9px] text-[#555] mb-1 shrink-0">{m.time.replace(/^.*\s/, "")}</span>
                      )}
                    </div>
                  </div>
                  {/* 我的消息: 右侧我的头像 */}
                  {isMe && (
                    <div className="self-end mb-0.5"
                         style={{ visibility: isFirstOfBlock ? "visible" : "hidden" }}>
                      <FaceAvatar seed="me" size={32} ringColor="#0f0f0f"/>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* 输入区域 */}
      <div className="absolute left-0 right-0 z-30 px-3 pt-2 pb-[100px]"
           style={{ bottom: 0, background: "#0f0f0f", borderTop: "1px solid #1f1f1f" }}>
        {room.done ? (
          <div className="flex items-center justify-center py-3 rounded-[100px]"
               style={{ background: "#1a1a1a" }}>
            <span className="text-[11px] text-[#666]">此任务已结束,无法发送消息</span>
          </div>
        ) : (
          <div className="flex items-end gap-2">
            <button className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 card-press"
              style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
              <PlusIcon size={18} stroke="#888"/>
            </button>
            <div className="flex-1 rounded-[20px] flex items-end pl-3.5 pr-1 py-1"
                 style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
                placeholder="输入消息"
                rows={1}
                className="flex-1 bg-transparent text-white text-[13px] outline-none resize-none py-2 max-h-24"
              />
              <button onClick={send} disabled={!input.trim()}
                className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 disabled:opacity-30 card-press"
                style={{ background: input.trim() ? "white" : "#252525" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M3 12l18-9-7 18-3-8-8-1z"
                    stroke={input.trim() ? "#0f0f0f" : "#666"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 任务详情弹窗 */}
      {missionPopup && missionData && (
        <MissionDetailPopup data={missionData} onClose={() => setMissionPopup(false)} />
      )}

      {/* 个人资料弹窗 (点击消息/页头头像时) */}
      {profileTarget && (
        <ProfileToast
          user={profileTarget}
          onClose={() => setProfileTarget(null)}
        />
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   3. 排序/筛选选项
───────────────────────────────────────── */

type Filter = "all" | "unread" | "mission" | "group" | "personal" | "done";
type Sort   = "recent" | "unread";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all",      label: "全部" },
  { value: "unread",   label: "未读" },
  { value: "mission",  label: "任务" },
  { value: "group",    label: "群组" },
  { value: "personal", label: "1:1" },
  { value: "done",     label: "完成" },
];

const SORTS: { value: Sort; label: string }[] = [
  { value: "recent", label: "最新" },
  { value: "unread", label: "未读优先" },
];

/* ─────────────────────────────────────────
   4. 主页
───────────────────────────────────────── */

type View = "list" | "follows" | { type: "room"; room: ChatRoom };

export default function ChatPage() {
  const [view, setView] = useState<View>("list");
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("recent");
  const [sortMenuOpen, setSortMenuOpen] = useState(false);

  const filtered = useMemo(() => {
    const list = chatList.filter(c => {
      if (filter === "all")      return true;
      if (filter === "unread")   return c.unread > 0;
      if (filter === "mission")  return c.mission;
      if (filter === "group")    return c.type === "group";
      if (filter === "personal") return c.type === "personal";
      if (filter === "done")     return c.done;
      return true;
    });
    return [...list].sort((a, b) => {
      if (sort === "unread") {
        if ((a.unread > 0) !== (b.unread > 0)) return a.unread > 0 ? -1 : 1;
      }
      return a.timestamp - b.timestamp;
    });
  }, [filter, sort]);

  const counts: Record<Filter, number> = {
    all:      chatList.length,
    unread:   chatList.filter(c => c.unread > 0).length,
    mission:  chatList.filter(c => c.mission).length,
    group:    chatList.filter(c => c.type === "group").length,
    personal: chatList.filter(c => c.type === "personal").length,
    done:     chatList.filter(c => c.done).length,
  };

  /* ─── 进入聊天室 ─── */
  if (typeof view === "object" && view.type === "room") {
    return <ChatRoomPage room={view.room} onBack={() => setView("list")} />;
  }

  /* ─── FOLLOW LIST ─── */
  if (view === "follows") {
    return (
      <div className="flex flex-col h-full page-bg">
        <div className="bg-white border-b border-[#ececec]">
          <StatusBar />
          <div className="px-5 pb-4 pt-1 flex items-center gap-3">
            <button onClick={() => setView("list")} className="text-[#adadad] card-press">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <h1 className="text-[18px] font-semibold text-[#202020]">FOLLOW LIST</h1>
            <span className="text-[12px] text-[#adadad] ml-auto">A-Z 排序 · {follows.length}人</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto pb-28">
          <div className="flex flex-col gap-2 px-5 pt-4">
            {[...follows].sort((a, b) => a.name.localeCompare(b.name)).map(f => (
              <div key={f.id} className="bg-white rounded-[21px] border border-[#ececec] flex items-center justify-between px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <FaceAvatar seed={f.name} size={40} online={f.online} ringColor="white"/>
                  <div>
                    <p className="text-[14px] font-semibold text-[#202020]">@{f.name}</p>
                    <p className="text-[11px] text-[#adadad]">{f.grade} · {f.online ? "在线" : "离线"}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    /* 与好友新对话 - 临时创建 personal 聊天室 */
                    const newRoom: ChatRoom = {
                      id: 1000 + f.id,
                      name: f.name,
                      type: "personal",
                      mission: false,
                      members: 2,
                      lastMsg: "", lastMsgRaw: "",
                      time: "刚刚", timestamp: 0, unread: 0,
                      active: f.online, done: false,
                      avatarSeed: f.name,
                    };
                    if (!chatMessages[newRoom.id]) {
                      chatMessages[newRoom.id] = [
                        { id: 1, sender: "system", content: `与 @${f.name} 开始了新对话`, time: "今天" },
                      ];
                    }
                    setView({ type: "room", room: newRoom });
                  }}
                  className="btn-primary text-[11px] font-bold px-3 py-1.5 card-press">
                  对话
                </button>
              </div>
            ))}
          </div>
        </div>
        <GNB />
      </div>
    );
  }

  /* ─── 主聊天列表 ─── */
  return (
    <div className="flex flex-col h-full page-bg">
      <div className="bg-white border-b border-[#ececec]">
        <StatusBar />
        <div className="px-5 pb-3 pt-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/심볼.png" alt="XO" className="w-7 h-7 object-contain" />
            <h1 className="text-[22px] font-semibold text-[#202020]">CHAT</h1>
          </div>
          <button
            onClick={() => setView("follows")}
            className="flex items-center gap-1.5 bg-[#f0f0f0] border border-[#ececec] text-[11px] font-bold text-[#606060] px-3 py-1.5 rounded-full card-press"
          >
            <UsersIcon size={14} stroke="#606060"/> FOLLOW
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-28">
        {/* AI 摘要 */}
        <div className="px-5 pt-4 mb-3">
          <div className="dark-card rounded-[21px] p-4 flex items-start gap-2">
            <div className="w-[32px] h-[32px] rounded-full bg-[#242424] flex items-center justify-center shrink-0 mt-0.5">
              <SparkleIcon size={14} stroke="#fff"/>
            </div>
            <div>
              <p className="text-[11px] font-bold text-[#adadad] mb-1">AI 未读摘要</p>
              <p className="text-[12px] text-[#808080] leading-relaxed">
                汉江晨跑团: 明天聚会地点变更 (喷泉前)。XO FIT: 展位 C 区位置确定。
              </p>
            </div>
          </div>
        </div>

        {/* 搜索 */}
        <div className="px-5 mb-3">
          <div className="flex items-center bg-white border border-[#ececec] rounded-[100px] px-4 py-3 gap-2">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="8" stroke="#adadad" strokeWidth="2"/>
              <path d="M21 21l-4.35-4.35" stroke="#adadad" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span className="text-[13px] text-[#c0c0c0]">聊天搜索...</span>
          </div>
        </div>

        {/* 排序/筛选栏 */}
        <div className="px-5 mb-3">
          <div className="flex items-center justify-between gap-2 mb-2">
            <p className="text-[11px] font-bold text-[#606060]">{filtered.length}个聊天</p>
            <div className="relative">
              <button onClick={() => setSortMenuOpen(!sortMenuOpen)}
                className="flex items-center gap-1.5 text-[11px] font-bold text-[#606060] bg-white border border-[#ececec] px-2.5 py-1 rounded-full card-press">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                  <path d="M3 6h18M6 12h12M10 18h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                {SORTS.find(s => s.value === sort)?.label}
                <svg width="8" height="8" viewBox="0 0 12 8" fill="none">
                  <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {sortMenuOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setSortMenuOpen(false)}/>
                  <div className="absolute top-full mt-1 right-0 z-40 rounded-[14px] py-1 min-w-[140px]"
                       style={{ background: "white", border: "1px solid #ececec", boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}>
                    {SORTS.map(s => (
                      <button key={s.value}
                        onClick={() => { setSort(s.value); setSortMenuOpen(false); }}
                        className={`w-full text-left px-3 py-2 text-[12px] font-medium card-press ${
                          sort === s.value ? "text-[#0f0f0f] font-bold" : "text-[#606060]"
                        }`}>
                        {sort === s.value && "✓ "}{s.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* 筛选标签 */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-5 px-5">
            {FILTERS.map(f => (
              <button key={f.value} onClick={() => setFilter(f.value)}
                className={`shrink-0 text-[11px] font-bold px-3 py-1.5 rounded-full transition-all card-press ${
                  filter === f.value
                    ? "bg-[#0f0f0f] text-white"
                    : "bg-white text-[#606060] border border-[#ececec]"
                }`}>
                {f.label} {counts[f.value] > 0 && (
                  <span className={filter === f.value ? "text-white/60" : "text-[#adadad]"}>
                    {counts[f.value]}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat list */}
        <div className="px-5 flex flex-col gap-2">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-[18px] border border-[#ececec] p-8 text-center">
              <p className="text-[12px] text-[#888]">没有符合条件的聊天</p>
            </div>
          ) : (
            filtered.map(chat => (
              <div key={chat.id}
                onClick={() => setView({ type: "room", room: chat })}
                className={`bg-white rounded-[21px] border border-[#ececec] flex items-center gap-3 px-4 py-3.5 card-press cursor-pointer ${chat.done ? "opacity-50" : ""}`}>
                {chat.isGroupImage ? (
                  <div className="relative w-12 h-12 shrink-0">
                    <img src={chat.avatarSeed} alt={chat.name}
                      className="w-12 h-12 rounded-full object-cover bg-[#242424]"/>
                    {chat.active && !chat.done && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#22c55e] rounded-full border-2 border-white" />
                    )}
                  </div>
                ) : (
                  <FaceAvatar
                    seed={chat.avatarSeed}
                    size={48}
                    online={chat.active && !chat.done}
                    ringColor="white"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="text-[14px] font-semibold text-[#202020] truncate">{chat.name}</span>
                    {chat.type === "group" && (
                      <span className="shrink-0 text-[9px] font-bold bg-[#f0f0f0] text-[#adadad] px-1.5 py-0.5 rounded-full">
                        群组{chat.members && ` ${chat.members > 999 ? `${(chat.members/1000).toFixed(1)}k` : chat.members}`}
                      </span>
                    )}
                    {chat.mission && !chat.done && (
                      <span className="shrink-0 text-[9px] font-bold bg-[#e8e8e8] text-[#505050] px-1.5 py-0.5 rounded-full">任务</span>
                    )}
                    {chat.done && (
                      <span className="shrink-0 text-[9px] font-bold bg-[#f0f0f0] text-[#adadad] px-1.5 py-0.5 rounded-full">完成</span>
                    )}
                  </div>
                  <p className="text-[12px] text-[#adadad] truncate">{chat.lastMsg}</p>
                </div>
                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span className="text-[10px] text-[#c0c0c0]">{chat.time}</span>
                  {chat.unread > 0 && (
                    <span className="bg-[#0f0f0f] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <GNB />
    </div>
  );
}
