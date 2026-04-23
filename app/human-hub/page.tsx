"use client";

import { useState } from "react";
import StatusBar from "@/components/StatusBar";
import GNB from "@/components/GNB";
import { UsersIcon, UserIcon, PlusIcon, SparkleIcon } from "@/components/icons";
import { useRing } from "@/components/RingContext";
import DeviceConnectionPage from "@/components/DeviceConnectionPage";

/* ─────────────────────────────────────────
   1. 数据定义
───────────────────────────────────────── */

const FILTERS = ["ALL", "XO", "1ON1", "GROUP", "HELP", "BONUS"];

type MissionType = "XO" | "1ON1" | "GROUP" | "HELP" | "BONUS";
type MissionFormat = "O2O" | "ON";

type Mission = {
  id: number; type: MissionType; subtype: string; format: MissionFormat;
  badge: string; title: string;
  creator: string; grade: string; creatorOnline: boolean;
  location: string; address: string; dist: string;
  startAt: string; startISO: string; endISO: string; duration: string;
  joined: number; max: number; reward: string; deadline: string; deadlineAt: string;
  image: string;
  description: string;
};

const missions: Mission[] = [
  { id:1, type:"GROUP", subtype:"O2O · 跑步", format:"O2O", badge:"badge-group",
    title:"汉江晨跑团招募", creator:"ring_jay", grade:"Elite", creatorOnline:true,
    location:"汝矣岛汉江公园", address:"首尔特别市永登浦区汝矣东路 330", dist:"0.8km",
    startAt:"明天 06:00", startISO:"2026-04-24 06:00", endISO:"2026-04-24 07:00", duration:"1 小时",
    joined:7, max:12, reward:"142 AIOS", deadline:"D-1", deadlineAt:"2026-04-23 23:59",
    image:"/fig_running_night.jpg",
    description:"在汝矣岛喷泉前集合,以 5km 轻松配速(6 分/km)一起跑。欢迎新手。跑步后咖啡解散。" },
  { id:2, type:"HELP", subtype:"O2O · 路线指引", format:"O2O", badge:"badge-help",
    title:"江南站 → COEX 路线指引申请", creator:"seoul_kim", grade:"Origin", creatorOnline:false,
    location:"江南站 2 号出口", address:"首尔特别市江南区江南大路 396", dist:"1.2km",
    startAt:"今日 15:30", startISO:"2026-04-23 15:30", endISO:"2026-04-23 16:10", duration:"40 分钟",
    joined:0, max:1, reward:"80 AIOS", deadline:"D-0", deadlineAt:"2026-04-23 15:00",
    image:"/activity_city_street.jpg",
    description:"外国游客路线指引申请。优先英语者。陪同至 COEX 入口。" },
  { id:3, type:"XO", subtype:"ON · 步数任务", format:"ON", badge:"badge-xo",
    title:"今日达成 10,000 步挑战", creator:"SYSTEM", grade:"—", creatorOnline:true,
    location:"任何地方", address:"—", dist:"—",
    startAt:"今日午夜前", startISO:"2026-04-23 00:00", endISO:"2026-04-23 23:59", duration:"24 小时",
    joined:2840, max:0, reward:"25 AIOS", deadline:"D-0", deadlineAt:"2026-04-23 23:59",
    image:"/activity_walking.jpg",
    description:"戒指测量步数达 10,000 步自动积分。系统任务。" },
  { id:4, type:"BONUS", subtype:"O2O · 活动参与", format:"O2O", badge:"badge-bonus",
    title:"XO FIT 2025 展位访问活动", creator:"XOFIT_Official", grade:"B2C", creatorOnline:true,
    location:"COEX Hall B", address:"首尔特别市江南区永东大路 513", dist:"3.1km",
    startAt:"4.26 周六 10:00", startISO:"2026-04-26 10:00", endISO:"2026-04-26 18:00", duration:"8 小时",
    joined:156, max:500, reward:"300 AIOS", deadline:"D-3", deadlineAt:"2026-04-25 23:59",
    image:"/activity_event_expo.jpg",
    description:"访问 COEX Hall B 内 XO FIT 2025 展位 C 区后进行戒指认证。展场内体验展位自由使用。" },
  { id:5, type:"1ON1", subtype:"O2O · 跑步", format:"O2O", badge:"badge-1on1",
    title:"招募 5km 跑步搭档", creator:"run_hana", grade:"Awakened", creatorOnline:true,
    location:"首尔林", address:"首尔特别市城东区纛岛路 273", dist:"2.4km",
    startAt:"明天 07:00", startISO:"2026-04-24 07:00", endISO:"2026-04-24 07:50", duration:"50 分钟",
    joined:0, max:1, reward:"95 AIOS", deadline:"D-1", deadlineAt:"2026-04-23 23:59",
    image:"/fast-runner-young-african-american-woman-in-sport-2026-01-08-23-30-06-utc%201.png",
    description:"以 5 分 30 秒/km 配速一起跑的搭档招募。初次见面只要配速合就 OK。" },
  { id:6, type:"XO", subtype:"ON · 力量任务", format:"ON", badge:"badge-xo",
    title:"30 天力量训练任务", creator:"SYSTEM", grade:"—", creatorOnline:true,
    location:"任何地方", address:"—", dist:"—",
    startAt:"5.01 - 5.31", startISO:"2026-05-01 00:00", endISO:"2026-05-31 23:59", duration:"每日 30 分钟",
    joined:321, max:0, reward:"800 AIOS", deadline:"D-8", deadlineAt:"2026-04-30 23:59",
    image:"/fig_gym_weights.jpg",
    description:"每日测量 30 分钟以上力量训练给予日奖励。30 天完成赠送额外奖金。" },
  { id:7, type:"GROUP", subtype:"O2O · 登山", format:"O2O", badge:"badge-group",
    title:"北汉山周末登山 — 山顶认证", creator:"mountain_soo", grade:"Elite", creatorOnline:false,
    location:"北汉山国立公园", address:"首尔特别市城北区贞陵路 251", dist:"5.2km",
    startAt:"4.26 周六 09:00", startISO:"2026-04-26 09:00", endISO:"2026-04-26 13:00", duration:"4 小时",
    joined:14, max:20, reward:"300 AIOS", deadline:"D-2", deadlineAt:"2026-04-25 22:00",
    image:"/fig_mountain_fog.jpg",
    description:"白云台山顶 4 小时路线。中级难度。需登山鞋,山顶集体合照。" },
  { id:8, type:"HELP", subtype:"ON · 问卷", format:"ON", badge:"badge-help",
    title:"晨间瑜伽参与", creator:"yoga_minji", grade:"Origin", creatorOnline:true,
    location:"在线", address:"—", dist:"—",
    startAt:"每日 06:00", startISO:"2026-04-24 06:00", endISO:"2026-04-30 06:30", duration:"完成 7 天",
    joined:47, max:100, reward:"200 AIOS", deadline:"D-5", deadlineAt:"2026-04-28 23:59",
    image:"/fig_yoga.jpg",
    description:"连续 7 天每日 6:30 观看瑜伽视频 + 简短评价。完成时发放奖励。" },
  { id:9, type:"GROUP", subtype:"O2O · 游泳", format:"O2O", badge:"badge-group",
    title:"晨泳小组招募 (自由泳)", creator:"swim_park", grade:"Awakened", creatorOnline:true,
    location:"奥林匹克游泳馆", address:"首尔特别市松坡区奥林匹克路 25", dist:"2.8km",
    startAt:"明天 06:30", startISO:"2026-04-24 06:30", endISO:"2026-04-24 07:30", duration:"1 小时",
    joined:3, max:8, reward:"120 AIOS", deadline:"D-1", deadlineAt:"2026-04-23 23:59",
    image:"/fig_swimming.jpg",
    description:"自由泳为主的 1 小时小组泳道。25m 一圈 60 秒内可完成者。" },
  { id:10, type:"1ON1", subtype:"O2O · 田径", format:"O2O", badge:"badge-1on1",
    title:"一起跑场地间歇训练", creator:"track_seo", grade:"Awakened", creatorOnline:true,
    location:"蚕室辅助运动场", address:"首尔特别市松坡区奥林匹克路 25", dist:"3.0km",
    startAt:"今日 18:00", startISO:"2026-04-23 18:00", endISO:"2026-04-23 19:00", duration:"1 小时",
    joined:0, max:1, reward:"110 AIOS", deadline:"D-0", deadlineAt:"2026-04-23 17:30",
    image:"/top-view-athlete-runner-training-at-black-road-in-2026-01-07-01-05-23-utc%201.png",
    description:"400m 跑道 8 组 (休息 90 秒)。配速 4 分/km 可完成者。" },
  { id:11, type:"GROUP", subtype:"O2O · 骑行", format:"O2O", badge:"badge-group",
    title:"汉江骑行团 — 周日清晨", creator:"cycle_jin", grade:"Elite", creatorOnline:false,
    location:"纛岛汉江公园", address:"首尔特别市广津区江边北路 139", dist:"1.5km",
    startAt:"周日 08:00", startISO:"2026-04-27 08:00", endISO:"2026-04-27 10:00", duration:"2 小时",
    joined:5, max:10, reward:"180 AIOS", deadline:"D-2", deadlineAt:"2026-04-25 23:59",
    image:"/activity_cycling.jpg",
    description:"汉江骑行 30km 路线。平均速度 25km/h。自带自行车。" },
  { id:12, type:"BONUS", subtype:"O2O · 活动", format:"O2O", badge:"badge-bonus",
    title:"首尔马拉松 2026 助威活动", creator:"Marathon_Official", grade:"B2C", creatorOnline:true,
    location:"光化门广场", address:"首尔特别市钟路区世宗大路 172", dist:"2.2km",
    startAt:"5.10 周日 09:00", startISO:"2026-05-10 09:00", endISO:"2026-05-10 13:00", duration:"4 小时",
    joined:320, max:1000, reward:"200 AIOS", deadline:"D-12", deadlineAt:"2026-05-09 23:59",
    image:"/activity_park_run.jpg",
    description:"首尔马拉松助威团招募。光化门广场助威展位位置确认后认证。" },
  { id:13, type:"XO", subtype:"ON · 跑步", format:"ON", badge:"badge-xo",
    title:"周 5km 达成任务", creator:"SYSTEM", grade:"—", creatorOnline:true,
    location:"任何地方", address:"—", dist:"—",
    startAt:"本周内", startISO:"2026-04-22 00:00", endISO:"2026-04-28 23:59", duration:"7 天",
    joined:1240, max:0, reward:"60 AIOS", deadline:"D-4", deadlineAt:"2026-04-28 23:59",
    image:"/activity_running_group.jpg",
    description:"本周内累计 5km 跑步测量自动积分。" },
  { id:14, type:"HELP", subtype:"O2O · 配速员", format:"O2O", badge:"badge-help",
    title:"招募 10km 配速员 (5 分/km)", creator:"pace_yuna", grade:"Origin", creatorOnline:true,
    location:"奥林匹克公园", address:"首尔特别市松坡区奥林匹克路 424", dist:"1.8km",
    startAt:"周六 07:30", startISO:"2026-04-26 07:30", endISO:"2026-04-26 08:30", duration:"1 小时",
    joined:0, max:1, reward:"90 AIOS", deadline:"D-6", deadlineAt:"2026-04-25 23:59",
    image:"/activity_park_run.jpg",
    description:"个人最佳挑战。需持续保持 5 分/km 配速的配速员 1 名。" },
];

/* 我参与的任务 (为详情页跳转使用完整 Mission 类型定义) */
type JoinedMission = Mission & { status: "进行中" | "参与确认" | "完成"; pct: number };

const myMissions: JoinedMission[] = [
  { id:101, type:"GROUP", subtype:"O2O · 跑步", format:"O2O", badge:"badge-group",
    title:"圣水洞午餐跑", creator:"groupie_kim", grade:"Elite", creatorOnline:true,
    location:"圣水站 1 号出口", address:"首尔特别市城东区圣水洞 2 街 281-7", dist:"1.0km",
    startAt:"今日 12:30", startISO:"2026-04-23 12:30", endISO:"2026-04-23 13:15", duration:"45 分钟",
    joined:6, max:10, reward:"120 AIOS", deadline:"D-0", deadlineAt:"2026-04-23 12:00",
    image:"/activity_running_group.jpg",
    description:"圣水洞咖啡街一带 5km 跑步。利用午餐时间。结束后集体午餐。",
    status:"进行中", pct:65 },
  { id:102, type:"XO", subtype:"ON · 步数任务", format:"ON", badge:"badge-xo",
    title:"周步数任务", creator:"SYSTEM", grade:"—", creatorOnline:true,
    location:"任何地方", address:"—", dist:"—",
    startAt:"今日午夜前", startISO:"2026-04-23 00:00", endISO:"2026-04-23 23:59", duration:"24 小时",
    joined:2840, max:0, reward:"25 AIOS", deadline:"D-0", deadlineAt:"2026-04-23 23:59",
    image:"/activity_walking.jpg",
    description:"戒指测量步数达 10,000 步自动积分。系统任务。",
    status:"参与确认", pct:40 },
  { id:103, type:"HELP", subtype:"O2O · 路线指引", format:"O2O", badge:"badge-help",
    title:"首尔旅游指引", creator:"tour_lee", grade:"Origin", creatorOnline:false,
    location:"明洞站 6 号出口", address:"首尔特别市中区明洞街", dist:"2.4km",
    startAt:"昨天", startISO:"2026-04-22 14:00", endISO:"2026-04-22 15:30", duration:"1 小时 30 分钟",
    joined:1, max:1, reward:"80 AIOS", deadline:"完成", deadlineAt:"2026-04-22 13:00",
    image:"/activity_city_street.jpg",
    description:"外国游客 明洞 → 南山 路线指引。优先英语者。",
    status:"完成", pct:100 },
];

/* 我创建的任务 */
const createdMissions: Mission[] = [
  { id:201, type:"GROUP", subtype:"O2O · 跑步", format:"O2O", badge:"badge-group",
    title:"江南晨跑小组招募", creator:"me", grade:"Awakened", creatorOnline:true,
    location:"宣陵站 2 号出口", address:"首尔特别市江南区德黑兰路 152", dist:"0km",
    startAt:"明天 06:30", startISO:"2026-04-24 06:30", endISO:"2026-04-24 07:30", duration:"1 小时",
    joined:5, max:10, reward:"100 AIOS", deadline:"D-1", deadlineAt:"2026-04-23 22:00",
    image:"/activity_running_group.jpg",
    description:"宣陵 → 韩堤 5km 路线。配速 6 分/km。跑完一起一杯美式!" },
  { id:202, type:"HELP", subtype:"ON · 问卷", format:"ON", badge:"badge-help",
    title:"跑步俱乐部满意度调查", creator:"me", grade:"Awakened", creatorOnline:true,
    location:"在线", address:"—", dist:"—",
    startAt:"整个本周", startISO:"2026-04-22 00:00", endISO:"2026-04-28 23:59", duration:"5 分钟",
    joined:23, max:50, reward:"30 AIOS", deadline:"D-3", deadlineAt:"2026-04-26 23:59",
    image:"/fig_yoga.jpg",
    description:"跑步俱乐部活动满意度 5 分钟问卷。回答时自动奖励。" },
];

/* 我的任务申请者列表 (管理员页面用) */
const APPLICANTS_BY_MISSION: Record<number, Array<{
  id: string; grade: string; online: boolean; message: string;
  status: "pending" | "approved" | "rejected"; appliedAt: string;
}>> = {
  201: [
    { id:"ring_jay",    grade:"Elite",    online:true,  message:"想一起跑 5km。可以配合您的配速!", status:"pending",  appliedAt:"刚刚" },
    { id:"run_hana",    grade:"Awakened", online:true,  message:"每周晨跑享受。想要参与。",        status:"approved", appliedAt:"30 分钟前" },
    { id:"track_seo",   grade:"Awakened", online:true,  message:"喜欢间歇训练但可以配合小组节奏慢跑", status:"approved", appliedAt:"1 小时前" },
    { id:"pace_yuna",   grade:"Origin",   online:false, message:"5km 可以。", status:"approved", appliedAt:"2 小时前" },
    { id:"seoul_kim",   grade:"Origin",   online:false, message:"我是新手,可以慢跑吗?", status:"pending",  appliedAt:"3 小时前" },
    { id:"yoga_minji",  grade:"Origin",   online:true,  message:"一起跑吧!", status:"rejected", appliedAt:"昨天" },
  ],
  202: [
    { id:"cycle_jin",   grade:"Elite",    online:false, message:"回答完成。", status:"approved", appliedAt:"2 天前" },
  ],
};

/* ─────────────────────────────────────────
   2. ProfileToast 组件 (个人资料弹窗)
───────────────────────────────────────── */

function ProfileToast({ user, onClose }: {
  user: { id: string; grade: string; online: boolean };
  onClose: () => void;
}) {
  const [followed, setFollowed] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const isMutual = user.id === "run_hana";

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-5"
         style={{ background: "rgba(0,0,0,0.7)" }}
         onClick={onClose}>
      <div className="w-full max-w-[340px] rounded-[24px] p-6 relative"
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
          <div className="relative w-20 h-20 rounded-full bg-[#252525] flex items-center justify-center mb-2">
            <UserIcon size={36} stroke="#888"/>
            <div className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full text-[8px] font-black"
                 style={{ background: user.online ? "white" : "#444", color: user.online ? "#0f0f0f" : "#aaa" }}>
              {user.online ? "O" : "X"}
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

        {/* 操作按钮 */}
        <div className="space-y-2">
          {isMutual && !followed ? (
            <button onClick={() => setFollowed(true)}
              className="w-full py-3 rounded-[100px] text-[13px] font-bold card-press"
              style={{ background: "white", color: "#0f0f0f" }}>
              相互关注
            </button>
          ) : (
            <button onClick={() => setFollowed(!followed)}
              className="w-full py-3 rounded-[100px] text-[13px] font-bold card-press"
              style={{
                background: followed ? "#252525" : "white",
                color: followed ? "#aaa" : "#0f0f0f",
                border: followed ? "1px solid #333" : "none"
              }}>
              {followed ? "关注中" : "关注"}
            </button>
          )}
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

        {/* 举报理由输入弹窗 */}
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
   3. MissionDetailPage (4-1 任务详情)
───────────────────────────────────────── */

function MapBox({ address, large = false }: { address: string; large?: boolean }) {
  return (
    <div className="relative w-full overflow-hidden rounded-[14px]"
         style={{ background: "#161616", height: large ? 240 : 140 }}>
      <svg viewBox="0 0 340 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="map-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#222" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="340" height="200" fill="url(#map-grid)"/>
        {/* 道路线 */}
        <path d="M0 80 Q 100 60 170 100 T 340 90" stroke="#333" strokeWidth="3" fill="none"/>
        <path d="M170 0 L 170 200" stroke="#2a2a2a" strokeWidth="2" fill="none"/>
        <path d="M0 150 L 340 150" stroke="#2a2a2a" strokeWidth="2" fill="none"/>
        {/* 标记 */}
        <g transform="translate(170, 95)">
          <circle r="14" fill="white" opacity="0.15"/>
          <circle r="6" fill="white"/>
          <circle r="2.5" fill="#0f0f0f"/>
        </g>
      </svg>
      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur">
        <span className="text-[9px] text-white font-bold">MAP</span>
      </div>
    </div>
  );
}

type ApplyStatus = "none" | "pending" | "approved" | "cancelled";

function MissionDetailPage({ mission, onBack }: { mission: Mission; onBack: () => void }) {
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<ApplyStatus>("none");
  const [profileOpen, setProfileOpen] = useState(false);
  const [mapLarge, setMapLarge] = useState(false);

  const applyLabel =
    status === "none"     ? "参与 申请" :
    status === "pending"  ? "审批中 · 取消申请" :
    status === "approved" ? "参与确认 · 取消申请 (扣 50% 保证金)" :
                            "已取消申请";

  const applyAction = () => {
    if (status === "none") setStatus("pending");
    else if (status === "pending" || status === "approved") {
      if (confirm(status === "approved"
        ? "确定取消参与吗?将扣除 50% 保证金。"
        : "确定取消申请吗?")) {
        setStatus("cancelled");
      }
    }
  };

  const joinPct = mission.max > 0 ? Math.min((mission.joined / mission.max) * 100, 100) : 100;

  return (
    <div className="flex flex-col h-full" style={{ background: "#0f0f0f" }}>
      <StatusBar dark />

      {/* 页头 */}
      <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-3 pt-12">
        <button onClick={onBack}
          className="w-10 h-10 rounded-full flex items-center justify-center card-press"
          style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button className="w-10 h-10 rounded-full flex items-center justify-center card-press"
          style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}>
          <svg width="4" height="18" viewBox="0 0 4 18" fill="white">
            <circle cx="2" cy="2" r="2"/><circle cx="2" cy="9" r="2"/><circle cx="2" cy="16" r="2"/>
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-[160px]">

        {/* Hero 区域 */}
        <div className="relative w-full" style={{ aspectRatio: "16/13" }}>
          <img src={mission.image} alt={mission.title} className="absolute inset-0 w-full h-full object-cover"/>
          <div className="absolute inset-0"
               style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.1) 30%, rgba(0,0,0,0.4) 60%, rgba(15,15,15,1) 100%)" }}/>
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="flex items-center gap-1.5 mb-3">
              <span className={`${mission.badge} text-[10px] font-black text-white px-2.5 py-1 rounded-full`}>
                {mission.type}
              </span>
              <span className="text-[10px] font-bold text-white px-2.5 py-1 rounded-full"
                    style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }}>
                {mission.subtype}
              </span>
              <span className="ml-auto text-[10px] font-bold text-white px-2.5 py-1 rounded-full"
                    style={{ background: mission.deadline === "D-0" ? "white" : "rgba(0,0,0,0.5)",
                             color: mission.deadline === "D-0" ? "#0f0f0f" : "white",
                             backdropFilter: "blur(8px)" }}>
                {mission.deadline}
              </span>
            </div>
            <h1 className="text-[22px] font-black text-white leading-tight mb-2">{mission.title}</h1>
            <div className="flex items-center gap-3 text-[12px] text-white/70">
              <span className="inline-flex items-center gap-1">
                <UsersIcon size={12} stroke="currentColor"/>
                {mission.joined}{mission.max > 0 ? `/${mission.max} 人` : " 人参与"}
              </span>
              <span>·</span>
              <span>+{mission.reward}</span>
            </div>
          </div>
        </div>

        <div className="px-4 -mt-2 space-y-3">
          {/* 创建者卡片 */}
          <button onClick={() => setProfileOpen(true)}
            className="w-full rounded-[18px] p-4 flex items-center gap-3 card-press"
            style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
            <div className="relative w-11 h-11 rounded-full bg-[#252525] flex items-center justify-center shrink-0">
              <UserIcon size={20} stroke="#888"/>
              {mission.creatorOnline && (
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-white flex items-center justify-center text-[7px] font-black text-[#0f0f0f]">O</div>
              )}
            </div>
            <div className="flex-1 text-left">
              <div className="flex items-center gap-1.5">
                <p className="text-[13px] font-bold text-white">@{mission.creator}</p>
                <span className="text-[8px] font-black bg-[#252525] text-white px-1.5 py-0.5 rounded-full">{mission.grade}</span>
              </div>
              <p className="text-[10px] text-[#888] mt-0.5">任务创建者 · 信任度 92%</p>
            </div>
            <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
              <path d="M1 1l5 5-5 5" stroke="#666" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* 时间信息卡片 */}
          <div className="rounded-[18px] p-4 space-y-3" style={{ background: "#1a1a1a" }}>
            <div className="flex items-start gap-3 pb-3 border-b border-[#252525]">
              <div className="w-8 h-8 rounded-full bg-[#252525] flex items-center justify-center shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9" stroke="#fff" strokeWidth="1.7"/>
                  <path d="M12 7v5l3 2" stroke="#fff" strokeWidth="1.7" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase mb-1">申请截止</p>
                <p className="text-[13px] font-bold text-white">{mission.deadlineAt}</p>
                <p className="text-[11px] text-white/60 mt-0.5">{mission.deadline} · 即将截止</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#252525] flex items-center justify-center shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="5" width="18" height="16" rx="2" stroke="#fff" strokeWidth="1.7"/>
                  <path d="M3 10h18M8 3v4M16 3v4" stroke="#fff" strokeWidth="1.7" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase mb-1">执行日程</p>
                <p className="text-[13px] font-bold text-white">{mission.startISO}</p>
                <p className="text-[11px] text-white/60 mt-0.5">~ {mission.endISO} · 共 {mission.duration}</p>
              </div>
            </div>
          </div>

          {/* 位置卡片 */}
          {mission.format === "O2O" && (
            <div className="rounded-[18px] p-4" style={{ background: "#1a1a1a" }}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase mb-1">执行位置</p>
                  <p className="text-[13px] font-bold text-white">{mission.location}</p>
                  <p className="text-[11px] text-white/60 mt-0.5">{mission.address} · {mission.dist}</p>
                </div>
                <button onClick={() => setMapLarge(!mapLarge)}
                  className="text-[10px] font-bold text-white px-2.5 py-1.5 rounded-full card-press"
                  style={{ background: "#252525" }}>
                  {mapLarge ? "缩小" : "放大"}
                </button>
              </div>
              <MapBox address={mission.address} large={mapLarge}/>
            </div>
          )}

          {/* 详细内容 */}
          <div className="rounded-[18px] p-4" style={{ background: "#1a1a1a" }}>
            <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase mb-2">任务详情</p>
            <p className="text-[13px] text-white/85 leading-relaxed">{mission.description}</p>
          </div>

          {/* 参与情况 */}
          <div className="rounded-[18px] p-4" style={{ background: "#1a1a1a" }}>
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase">参与情况</p>
              <p className="text-[13px] font-bold text-white">
                {mission.joined}{mission.max > 0 ? ` / ${mission.max} 人` : " 人"}
              </p>
            </div>
            {mission.max > 0 && (
              <div className="h-2 rounded-full bg-[#2a2a2a] overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{ width: `${joinPct}%` }}/>
              </div>
            )}
            <div className="flex items-center mt-3 gap-1.5">
              {Array.from({ length: Math.min(mission.joined, 5) }).map((_, i) => (
                <div key={i} className="w-7 h-7 rounded-full bg-[#252525] flex items-center justify-center -ml-2 first:ml-0"
                     style={{ border: "2px solid #1a1a1a" }}>
                  <UserIcon size={12} stroke="#888"/>
                </div>
              ))}
              {mission.joined > 5 && (
                <span className="text-[10px] text-[#888] ml-1">+{mission.joined - 5} 人</span>
              )}
            </div>
          </div>

          {/* 奖励卡片 */}
          <div className="rounded-[18px] p-4 flex items-center justify-between"
               style={{ background: "linear-gradient(135deg, #2a2a2a 0%, #141414 100%)" }}>
            <div>
              <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase mb-1">完成时奖励</p>
              <p className="text-[20px] font-black text-white">+{mission.reward}</p>
            </div>
            <span className="text-[10px] text-[#888]">参与时扣保证金</span>
          </div>
        </div>
      </div>

      {/* 底部固定: 自由文本 + 申请按钮 */}
      <div className="absolute left-0 right-0 z-30 px-4 pt-3 pb-[100px]"
           style={{ bottom: 0, background: "linear-gradient(to top, rgba(15,15,15,1) 60%, rgba(15,15,15,0))" }}>
        {status !== "cancelled" && (
          <input
            type="text"
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder="请输入意见或自我推荐..."
            className="w-full rounded-[100px] px-4 py-3 text-[12px] text-white outline-none mb-2"
            style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}
          />
        )}
        <button onClick={applyAction}
          disabled={status === "cancelled"}
          className="w-full py-3.5 rounded-[100px] text-[14px] font-bold card-press disabled:opacity-40"
          style={{
            background: status === "none" ? "white" : status === "approved" ? "#252525" : "#1a1a1a",
            color: status === "none" ? "#0f0f0f" : "white",
            border: status !== "none" ? "1px solid #333" : "none",
          }}>
          {applyLabel}
        </button>
      </div>

      {profileOpen && (
        <ProfileToast
          user={{ id: mission.creator, grade: mission.grade, online: mission.creatorOnline }}
          onClose={() => setProfileOpen(false)}
        />
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   4. MissionCreatePage (4-2 任务创建)
───────────────────────────────────────── */

const CATEGORY_OPTIONS: { value: MissionType; label: string; desc: string; allowed: boolean }[] = [
  { value: "1ON1",  label: "1ON1 MISSION",  desc: "1:1 协作", allowed: true },
  { value: "GROUP", label: "GROUP MISSION", desc: "群组招募型", allowed: true },
  { value: "HELP",  label: "HELP MISSION",  desc: "帮助请求型", allowed: true },
  { value: "XO",    label: "XO MISSION",    desc: "系统自动分配", allowed: false },
  { value: "BONUS", label: "BONUS MISSION", desc: "B2C 企业专用", allowed: false },
];

const SUBCATEGORY_OPTIONS: Record<MissionType, { value: string; label: string; format: MissionFormat }[]> = {
  "1ON1":  [
    { value: "running",  label: "跑步 (O2O)",     format: "O2O" },
    { value: "walking",  label: "步行 (O2O)",     format: "O2O" },
    { value: "fitness",  label: "健身 (O2O)", format: "O2O" },
    { value: "meeting",  label: "会议 (O2O)",     format: "O2O" },
    { value: "watching", label: "观看 (ON)",      format: "ON" },
    { value: "chat",     label: "聊天 (ON)",        format: "ON" },
  ],
  "GROUP": [
    { value: "running",   label: "跑步 (O2O)",       format: "O2O" },
    { value: "walking",   label: "步行 (O2O)",       format: "O2O" },
    { value: "meeting",   label: "会议/讨论 (O2O)",  format: "O2O" },
    { value: "discovery", label: "探索 (O2O)", format: "O2O" },
    { value: "watching",  label: "观看 (ON)",        format: "ON" },
    { value: "survey",    label: "问卷 (ON)",      format: "ON" },
    { value: "chat",      label: "群聊 (ON)",      format: "ON" },
  ],
  "HELP": [
    { value: "tour",     label: "旅游/路线指引 (O2O)", format: "O2O" },
    { value: "delivery", label: "配送/跑腿 (O2O)", format: "O2O" },
    { value: "task",     label: "作业辅助 (O2O)",    format: "O2O" },
    { value: "qna",      label: "问答 (ON)",     format: "ON" },
    { value: "quiz",     label: "问答游戏 (ON)",         format: "ON" },
    { value: "survey",   label: "问卷 (ON)",       format: "ON" },
  ],
  "XO":    [],
  "BONUS": [],
};

const BANNED_WORDS = ["辱骂1", "辱骂2", "不雅"];

function MissionCreatePage({ onBack, onCreate }: { onBack: () => void; onCreate: () => void }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<MissionType>("GROUP");
  const [subcategory, setSubcategory] = useState("");
  const [recruitStart, setRecruitStart] = useState("");
  const [recruitEnd, setRecruitEnd] = useState("");
  const [executeStart, setExecuteStart] = useState("");
  const [executeEnd, setExecuteEnd] = useState("");
  // O2O
  const [address, setAddress] = useState("");
  // HELP
  const [helpKind, setHelpKind] = useState<"location" | "delivery">("location");
  const [pickupAddr, setPickupAddr] = useState("");
  const [dropoffAddr, setDropoffAddr] = useState("");
  // ON
  const [onKind, setOnKind] = useState<"watch" | "survey" | "chat">("watch");
  const [watchUrl, setWatchUrl] = useState("");
  const [surveyQs, setSurveyQs] = useState<{ q: string; type: "text" | "choice"; choices: string[] }[]>([
    { q: "", type: "text", choices: [] },
  ]);
  const [chatStart, setChatStart] = useState<"instant" | "approval">("instant");
  const [chatTime, setChatTime] = useState("");
  const [description, setDescription] = useState("");

  const subOptions = SUBCATEGORY_OPTIONS[category];
  const selectedSub = subOptions.find(s => s.value === subcategory);
  const format: MissionFormat | null = selectedSub ? selectedSub.format : null;
  const isHelpDelivery = category === "HELP" && (subcategory === "delivery");

  const titleHasBanned = BANNED_WORDS.some(w => title.includes(w));

  const canCreate = title.trim().length > 1 && !titleHasBanned && subcategory && recruitStart && recruitEnd && executeStart && executeEnd;

  const addSurveyQ = () => setSurveyQs(prev => [...prev, { q: "", type: "text", choices: [] }]);
  const updateSurveyQ = (i: number, field: "q" | "type", value: string) => {
    setSurveyQs(prev => prev.map((q, idx) => {
      if (idx !== i) return q;
      if (field === "q") return { ...q, q: value };
      const newType = value as "text" | "choice";
      return { ...q, type: newType, choices: newType === "choice" ? (q.choices.length ? q.choices : ["", ""]) : [] };
    }));
  };
  const updateChoice = (qi: number, ci: number, value: string) => {
    setSurveyQs(prev => prev.map((q, idx) =>
      idx === qi ? { ...q, choices: q.choices.map((c, i) => i === ci ? value : c) } : q
    ));
  };
  const addChoice = (qi: number) => {
    setSurveyQs(prev => prev.map((q, idx) =>
      idx === qi ? { ...q, choices: [...q.choices, ""] } : q
    ));
  };

  return (
    <div className="flex flex-col h-full page-bg">
      <StatusBar />

      {/* 页头 */}
      <div className="bg-white border-b border-[#ececec]">
        <div className="px-5 pt-2 pb-3 flex items-center justify-between">
          <button onClick={onBack} className="text-[14px] font-medium text-[#606060] card-press">
            取消
          </button>
          <h1 className="text-[16px] font-bold text-[#202020]">任务创建</h1>
          <button onClick={onCreate}
            disabled={!canCreate}
            className="text-[14px] font-bold text-[#0f0f0f] disabled:opacity-30 card-press">
            完成
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-32 px-4 pt-3 space-y-3">

        {/* 1. 标题 */}
        <div className="bg-white rounded-[18px] p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[11px] font-bold text-[#0f0f0f]">任务标题</p>
            <span className={`text-[10px] ${titleHasBanned ? "text-[#0f0f0f] font-bold" : "text-[#adadad]"}`}>
              {titleHasBanned ? "⚠ 包含禁用词" : `${title.length}/40`}
            </span>
          </div>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value.slice(0, 40))}
            placeholder="例: 汉江晨跑团招募"
            className="w-full text-[15px] font-medium text-[#0f0f0f] outline-none bg-transparent border-b border-[#ececec] pb-2"
          />
          {titleHasBanned && (
            <p className="text-[10px] text-[#0f0f0f] mt-2">包含辱骂/不雅词汇。</p>
          )}
        </div>

        {/* 2. 大类 */}
        <div className="bg-white rounded-[18px] p-4">
          <p className="text-[11px] font-bold text-[#0f0f0f] mb-3">任务大类</p>
          <div className="grid grid-cols-3 gap-1.5">
            {CATEGORY_OPTIONS.map(c => {
              const active = category === c.value;
              return (
                <button key={c.value}
                  onClick={() => { if (c.allowed) { setCategory(c.value); setSubcategory(""); } }}
                  disabled={!c.allowed}
                  className="rounded-[12px] py-2.5 px-2 text-center card-press disabled:opacity-40 transition-all"
                  style={{
                    background: active ? "#0f0f0f" : "#f5f5f5",
                    color: active ? "white" : "#606060",
                  }}>
                  <p className="text-[10px] font-black leading-none">{c.value}</p>
                  <p className={`text-[8px] mt-1 ${active ? "text-white/60" : "text-[#999]"}`}>
                    {c.allowed ? c.desc : "不可选择"}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. 小类 */}
        <div className="bg-white rounded-[18px] p-4">
          <p className="text-[11px] font-bold text-[#0f0f0f] mb-3">小类选择</p>
          <select
            value={subcategory}
            onChange={e => setSubcategory(e.target.value)}
            className="w-full px-3 py-3 rounded-[12px] text-[13px] outline-none appearance-none bg-[#f5f5f5] text-[#0f0f0f]"
            style={{
              backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1l5 5 5-5' stroke='%23606060' stroke-width='1.6' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 14px center",
              paddingRight: 36,
            }}>
            <option value="">请选择</option>
            {subOptions.map(s => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
          {format && (
            <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f0f0f0]">
              <span className="text-[10px] font-bold text-[#0f0f0f]">{format} 类型</span>
            </div>
          )}
        </div>

        {/* 4. 招募 / 执行日程 */}
        <div className="bg-white rounded-[18px] p-4 space-y-3">
          <p className="text-[11px] font-bold text-[#0f0f0f]">招募期间</p>
          <div className="grid grid-cols-2 gap-2">
            <input type="datetime-local" value={recruitStart} onChange={e => setRecruitStart(e.target.value)}
              className="px-3 py-2.5 rounded-[12px] text-[12px] bg-[#f5f5f5] text-[#0f0f0f] outline-none"/>
            <input type="datetime-local" value={recruitEnd} onChange={e => setRecruitEnd(e.target.value)}
              className="px-3 py-2.5 rounded-[12px] text-[12px] bg-[#f5f5f5] text-[#0f0f0f] outline-none"/>
          </div>
          <p className="text-[11px] font-bold text-[#0f0f0f] pt-1">执行时间</p>
          <div className="grid grid-cols-2 gap-2">
            <input type="datetime-local" value={executeStart} onChange={e => setExecuteStart(e.target.value)}
              className="px-3 py-2.5 rounded-[12px] text-[12px] bg-[#f5f5f5] text-[#0f0f0f] outline-none"/>
            <input type="datetime-local" value={executeEnd} onChange={e => setExecuteEnd(e.target.value)}
              className="px-3 py-2.5 rounded-[12px] text-[12px] bg-[#f5f5f5] text-[#0f0f0f] outline-none"/>
          </div>
        </div>

        {/* 5. O2O 位置 (HELP 一般/配送除外) */}
        {format === "O2O" && category !== "HELP" && (
          <div className="bg-white rounded-[18px] p-4">
            <p className="text-[11px] font-bold text-[#0f0f0f] mb-3">执行位置 (O2O)</p>
            <input type="text" value={address} onChange={e => setAddress(e.target.value)}
              placeholder="输入地址 (例: 首尔特别市永登浦区汝矣东路 330)"
              className="w-full px-3 py-2.5 rounded-[12px] text-[12px] bg-[#f5f5f5] text-[#0f0f0f] outline-none mb-2"/>
            <button className="w-full py-2.5 rounded-[12px] text-[12px] font-bold text-white bg-[#0f0f0f] card-press">
              在地图上标记
            </button>
            <div className="mt-2"><MapBox address={address} /></div>
          </div>
        )}

        {/* 5. HELP 分支 */}
        {category === "HELP" && (
          <div className="bg-white rounded-[18px] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-[#0f0f0f]">HELP 位置 设置</p>
              <div className="flex bg-[#f5f5f5] rounded-full p-0.5">
                <button onClick={() => setHelpKind("location")}
                  className="text-[10px] font-bold px-3 py-1 rounded-full"
                  style={{ background: helpKind === "location" ? "#0f0f0f" : "transparent", color: helpKind === "location" ? "white" : "#606060" }}>
                  执行位置
                </button>
                <button onClick={() => setHelpKind("delivery")}
                  className="text-[10px] font-bold px-3 py-1 rounded-full"
                  style={{ background: helpKind === "delivery" ? "#0f0f0f" : "transparent", color: helpKind === "delivery" ? "white" : "#606060" }}>
                  配送/跑腿
                </button>
              </div>
            </div>
            {helpKind === "location" || !isHelpDelivery ? (
              <>
                <input type="text" value={address} onChange={e => setAddress(e.target.value)}
                  placeholder="执行位置地址"
                  className="w-full px-3 py-2.5 rounded-[12px] text-[12px] bg-[#f5f5f5] text-[#0f0f0f] outline-none"/>
                <button className="w-full py-2.5 rounded-[12px] text-[12px] font-bold text-white bg-[#0f0f0f] card-press">
                  在地图上标记
                </button>
              </>
            ) : (
              <>
                <input type="text" value={pickupAddr} onChange={e => setPickupAddr(e.target.value)}
                  placeholder="取货地址"
                  className="w-full px-3 py-2.5 rounded-[12px] text-[12px] bg-[#f5f5f5] text-[#0f0f0f] outline-none"/>
                <input type="text" value={dropoffAddr} onChange={e => setDropoffAddr(e.target.value)}
                  placeholder="目的地址"
                  className="w-full px-3 py-2.5 rounded-[12px] text-[12px] bg-[#f5f5f5] text-[#0f0f0f] outline-none"/>
                <button className="w-full py-2.5 rounded-[12px] text-[12px] font-bold text-white bg-[#0f0f0f] card-press">
                  在地图上标记两个地点
                </button>
              </>
            )}
          </div>
        )}

        {/* 5. ON 分支 */}
        {format === "ON" && (
          <div className="bg-white rounded-[18px] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-[#0f0f0f]">ON 内容类型</p>
              <div className="flex bg-[#f5f5f5] rounded-full p-0.5">
                {([["watch","观看"],["survey","问卷"],["chat","聊天"]] as const).map(([v, l]) => (
                  <button key={v} onClick={() => setOnKind(v)}
                    className="text-[10px] font-bold px-2.5 py-1 rounded-full"
                    style={{ background: onKind === v ? "#0f0f0f" : "transparent", color: onKind === v ? "white" : "#606060" }}>
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {onKind === "watch" && (
              <>
                <input type="url" value={watchUrl} onChange={e => setWatchUrl(e.target.value)}
                  placeholder="内容 URL (观看完成时自动发放)"
                  className="w-full px-3 py-2.5 rounded-[12px] text-[12px] bg-[#f5f5f5] text-[#0f0f0f] outline-none"/>
                <p className="text-[10px] text-[#888]">完成认证自动,无需额外验证</p>
              </>
            )}

            {onKind === "survey" && (
              <>
                <button className="w-full py-2.5 rounded-[12px] text-[12px] font-bold text-[#606060] card-press"
                        style={{ background: "#f5f5f5", border: "1px dashed #ccc" }}>
                  + 文件上传 (可选)
                </button>
                <div className="space-y-2">
                  {surveyQs.map((q, qi) => (
                    <div key={qi} className="rounded-[12px] p-3 space-y-2" style={{ background: "#f5f5f5" }}>
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] font-bold text-[#0f0f0f]">问题 {qi + 1}</p>
                        <select value={q.type}
                          onChange={e => updateSurveyQ(qi, "type", e.target.value)}
                          className="text-[10px] font-bold bg-white px-2 py-1 rounded-full outline-none">
                          <option value="text">主观题</option>
                          <option value="choice">客观题</option>
                        </select>
                      </div>
                      <input type="text" value={q.q}
                        onChange={e => updateSurveyQ(qi, "q", e.target.value)}
                        placeholder="请输入问题"
                        className="w-full px-2.5 py-2 rounded-[8px] text-[12px] bg-white text-[#0f0f0f] outline-none"/>
                      {q.type === "choice" && (
                        <div className="space-y-1.5 pl-2">
                          {q.choices.map((c, ci) => (
                            <input key={ci} type="text" value={c}
                              onChange={e => updateChoice(qi, ci, e.target.value)}
                              placeholder={`选项 ${ci + 1}`}
                              className="w-full px-2.5 py-1.5 rounded-[8px] text-[11px] bg-white text-[#0f0f0f] outline-none"/>
                          ))}
                          <button onClick={() => addChoice(qi)}
                            className="text-[10px] font-bold text-[#606060] card-press">
                            + 添加选项
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <button onClick={addSurveyQ}
                  className="w-full py-2 rounded-[12px] text-[11px] font-bold text-[#606060] card-press"
                  style={{ background: "#f5f5f5", border: "1px dashed #ccc" }}>
                  + 添加问题 ({surveyQs.length})
                </button>
              </>
            )}

            {onKind === "chat" && (
              <>
                <div className="flex gap-2">
                  {([["instant","即时开始"],["approval","审批后开始"]] as const).map(([v, l]) => (
                    <button key={v} onClick={() => setChatStart(v)}
                      className="flex-1 py-2.5 rounded-[12px] text-[12px] font-bold card-press"
                      style={{
                        background: chatStart === v ? "#0f0f0f" : "#f5f5f5",
                        color: chatStart === v ? "white" : "#606060"
                      }}>
                      {l}
                    </button>
                  ))}
                </div>
                {chatStart === "approval" && (
                  <input type="time" value={chatTime} onChange={e => setChatTime(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-[12px] text-[12px] bg-[#f5f5f5] text-[#0f0f0f] outline-none"
                    placeholder="当日开始时间"/>
                )}
                <p className="text-[10px] text-[#888]">
                  {chatStart === "instant" ? "申请后立即开启聊天室" : "审批后按指定时间开始"}
                </p>
              </>
            )}
          </div>
        )}

        {/* 6. 详细说明 */}
        <div className="bg-white rounded-[18px] p-4">
          <p className="text-[11px] font-bold text-[#0f0f0f] mb-2">任务详细说明</p>
          <textarea value={description} onChange={e => setDescription(e.target.value)}
            placeholder="请填写任务详细内容..."
            className="w-full text-[13px] text-[#0f0f0f] outline-none resize-none bg-transparent"
            rows={4}/>
        </div>

        {/* 7. 保证金说明 */}
        <div className="rounded-[18px] p-4" style={{ background: "#fff3cd", border: "1px solid #f0e0a0" }}>
          <p className="text-[11px] font-bold text-[#404040] mb-1">⚠ 创建 保证金说明</p>
          <p className="text-[11px] text-[#606060] leading-relaxed">
            创建者将扣除参与者保证金的 <b>2 倍</b>作为保证金。
            正常完成时全额退还,缺席或未执行时扣除。
          </p>
        </div>
      </div>

      {/* 底部固定创建按钮 */}
      <div className="absolute bottom-0 left-0 right-0 z-30 px-4 pt-3 pb-[100px]"
           style={{ background: "linear-gradient(to top, rgba(232,232,232,1) 60%, rgba(232,232,232,0))" }}>
        <button onClick={onCreate}
          disabled={!canCreate}
          className="w-full py-3.5 rounded-[100px] text-[14px] font-bold disabled:opacity-30 card-press"
          style={{ background: "#0f0f0f", color: "white" }}>
          任务创建
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   4-3. MissionAdminPage (我创建的任务管理)
───────────────────────────────────────── */

function MissionAdminPage({ mission, onBack }: { mission: Mission; onBack: () => void }) {
  const [tab, setTab] = useState<"applicants" | "settings">("applicants");
  const [applicantFilter, setApplicantFilter] = useState<"pending" | "approved" | "rejected">("pending");
  const [applicants, setApplicants] = useState(APPLICANTS_BY_MISSION[mission.id] ?? []);
  const [profileTarget, setProfileTarget] = useState<{ id: string; grade: string; online: boolean } | null>(null);

  // 可编辑字段
  const [editTitle, setEditTitle] = useState(mission.title);
  const [editDesc, setEditDesc] = useState(mission.description);
  const [editMax, setEditMax] = useState(mission.max);
  const [editDeadline, setEditDeadline] = useState(mission.deadlineAt);
  const [editAddr, setEditAddr] = useState(mission.address);
  const [paused, setPaused] = useState(false);

  const decide = (id: string, decision: "approved" | "rejected") => {
    setApplicants(prev => prev.map(a => a.id === id ? { ...a, status: decision } : a));
  };

  const filtered = applicants.filter(a => a.status === applicantFilter);
  const counts = {
    pending:  applicants.filter(a => a.status === "pending").length,
    approved: applicants.filter(a => a.status === "approved").length,
    rejected: applicants.filter(a => a.status === "rejected").length,
  };

  const cancelMission = () => {
    if (confirm("确定取消任务吗?\n创建者保证金会被部分扣除,并向所有申请者发送通知。")) {
      onBack();
    }
  };

  return (
    <div className="flex flex-col h-full" style={{ background: "#0f0f0f" }}>
      <StatusBar dark />

      {/* 页头 */}
      <div className="px-3 pt-2 pb-3 flex items-center justify-between" style={{ borderBottom: "1px solid #222" }}>
        <button onClick={onBack} className="w-9 h-9 flex items-center justify-center card-press">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div className="text-center">
          <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase">任务管理</p>
          <p className="text-[14px] text-white font-bold truncate max-w-[220px]">{editTitle}</p>
        </div>
        <button className="w-9 h-9 flex items-center justify-center">
          <svg width="4" height="18" viewBox="0 0 4 18" fill="#666">
            <circle cx="2" cy="2" r="2"/><circle cx="2" cy="9" r="2"/><circle cx="2" cy="16" r="2"/>
          </svg>
        </button>
      </div>

      {/* 顶部统计卡片 */}
      <div className="px-4 pt-3 pb-2">
        <div className="rounded-[18px] p-4" style={{ background: "linear-gradient(135deg, #2a2a2a 0%, #141414 100%)" }}>
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className={`${mission.badge} text-[9px] font-black text-white px-2 py-0.5 rounded-full`}>{mission.type}</span>
              <span className="ml-1.5 text-[9px] text-white/70">{mission.subtype}</span>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{ background: paused ? "#404040" : "#0f0f0f", color: paused ? "#aaa" : "white" }}>
              {paused ? "暂停" : "招募中"}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { l: "查看",   v: "1,284" },
              { l: "申请",   v: applicants.length.toString() },
              { l: "审批",   v: counts.approved.toString() },
              { l: "保证金", v: "240" },
            ].map(s => (
              <div key={s.l} className="text-center">
                <p className="text-[16px] font-black text-white leading-none">{s.v}</p>
                <p className="text-[9px] text-[#888] mt-1 font-bold tracking-wider uppercase">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 标签 */}
      <div className="flex px-4 mt-2" style={{ borderBottom: "1px solid #222" }}>
        {(["applicants", "settings"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex-1 py-3 text-[12px] font-bold tracking-wider transition-all ${
              tab === t ? "text-white border-b-2 border-white" : "text-[#555]"
            }`}>
            {t === "applicants" ? `申请者 (${applicants.length})` : "设置"}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto pb-32">
        {tab === "applicants" ? (
          <>
            {/* 筛选标签 */}
            <div className="px-4 pt-3 mb-2 flex gap-1.5">
              {([
                ["pending",  `等待 ${counts.pending}`],
                ["approved", `审批 ${counts.approved}`],
                ["rejected", `拒绝 ${counts.rejected}`],
              ] as const).map(([v, l]) => (
                <button key={v} onClick={() => setApplicantFilter(v)}
                  className="text-[10px] font-bold px-3 py-1.5 rounded-full card-press"
                  style={{
                    background: applicantFilter === v ? "white" : "#1a1a1a",
                    color: applicantFilter === v ? "#0f0f0f" : "#888",
                    border: applicantFilter !== v ? "1px solid #2a2a2a" : "none",
                  }}>
                  {l}
                </button>
              ))}
            </div>

            {/* 申请者列表 */}
            <div className="px-4 space-y-2">
              {filtered.length === 0 ? (
                <div className="rounded-[16px] p-8 text-center"
                     style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
                  <p className="text-[12px] text-[#666]">
                    {applicantFilter === "pending" ? "没有待审批的申请" :
                     applicantFilter === "approved" ? "没有已审批的申请者" :
                     "没有已拒绝的申请"}
                  </p>
                </div>
              ) : (
                filtered.map(a => (
                  <div key={a.id} className="rounded-[16px] p-3.5"
                       style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
                    <button onClick={() => setProfileTarget({ id: a.id, grade: a.grade, online: a.online })}
                      className="w-full flex items-center gap-3 mb-2.5 card-press text-left">
                      <div className="relative w-10 h-10 rounded-full bg-[#252525] flex items-center justify-center shrink-0">
                        <UserIcon size={18} stroke="#888"/>
                        {a.online && (
                          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-white"
                               style={{ border: "2px solid #1a1a1a" }}/>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="text-[13px] font-bold text-white">@{a.id}</p>
                          <span className="text-[8px] font-black bg-[#252525] text-white px-1.5 py-0.5 rounded-full">{a.grade}</span>
                        </div>
                        <p className="text-[10px] text-[#666] mt-0.5">{a.appliedAt} 申请</p>
                      </div>
                    </button>
                    <p className="text-[12px] text-[#bbb] leading-relaxed mb-3 px-1">"{a.message}"</p>
                    {a.status === "pending" && (
                      <div className="flex gap-2">
                        <button onClick={() => decide(a.id, "rejected")}
                          className="flex-1 py-2 rounded-[100px] text-[11px] font-bold text-[#888] card-press"
                          style={{ background: "#252525" }}>
                          拒绝
                        </button>
                        <button onClick={() => decide(a.id, "approved")}
                          className="flex-1 py-2 rounded-[100px] text-[11px] font-bold text-[#0f0f0f] card-press"
                          style={{ background: "white" }}>
                          审批
                        </button>
                      </div>
                    )}
                    {a.status === "approved" && (
                      <button onClick={() => decide(a.id, "rejected")}
                        className="w-full py-2 rounded-[100px] text-[11px] font-bold text-[#888] card-press"
                        style={{ background: "#252525" }}>
                        审批 取消
                      </button>
                    )}
                    {a.status === "rejected" && (
                      <button onClick={() => decide(a.id, "approved")}
                        className="w-full py-2 rounded-[100px] text-[11px] font-bold text-white card-press"
                        style={{ background: "#252525", border: "1px solid #333" }}>
                        再次审批
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </>
        ) : (
          /* 设置 标签 */
          <div className="px-4 pt-3 space-y-3">
            {/* 任务信息修改 */}
            <div className="rounded-[18px] p-4" style={{ background: "#1a1a1a" }}>
              <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase mb-3">任务信息修改</p>
              <div className="space-y-2.5">
                <div>
                  <p className="text-[10px] text-[#666] mb-1">标题</p>
                  <input type="text" value={editTitle} onChange={e => setEditTitle(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-[10px] text-[12px] text-white outline-none"
                    style={{ background: "#252525", border: "1px solid #333" }}/>
                </div>
                <div>
                  <p className="text-[10px] text-[#666] mb-1">详细说明</p>
                  <textarea value={editDesc} onChange={e => setEditDesc(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2.5 rounded-[10px] text-[12px] text-white outline-none resize-none"
                    style={{ background: "#252525", border: "1px solid #333" }}/>
                </div>
              </div>
            </div>

            {/* 招募人数 / 截止 */}
            <div className="rounded-[18px] p-4 space-y-3" style={{ background: "#1a1a1a" }}>
              <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase">招募设置</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-bold text-white">招募人数</p>
                  <p className="text-[10px] text-[#666]">当前 {counts.approved} 人审批</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setEditMax(Math.max(counts.approved, editMax - 1))}
                    className="w-7 h-7 rounded-full bg-[#252525] text-white text-[14px] font-bold card-press">−</button>
                  <span className="text-[16px] font-black text-white w-8 text-center">{editMax}</span>
                  <button onClick={() => setEditMax(editMax + 1)}
                    className="w-7 h-7 rounded-full bg-[#252525] text-white text-[14px] font-bold card-press">+</button>
                </div>
              </div>
              <div>
                <p className="text-[10px] text-[#666] mb-1">申请截止日</p>
                <input type="text" value={editDeadline} onChange={e => setEditDeadline(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-[10px] text-[12px] text-white outline-none"
                  style={{ background: "#252525", border: "1px solid #333" }}/>
              </div>
            </div>

            {/* 位置 */}
            {mission.format === "O2O" && (
              <div className="rounded-[18px] p-4" style={{ background: "#1a1a1a" }}>
                <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase mb-2">执行位置</p>
                <input type="text" value={editAddr} onChange={e => setEditAddr(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-[10px] text-[12px] text-white outline-none mb-2"
                  style={{ background: "#252525", border: "1px solid #333" }}/>
                <button className="w-full py-2 rounded-[10px] text-[11px] font-bold text-white card-press mb-2"
                  style={{ background: "#252525" }}>
                  在地图上重新标记
                </button>
                <MapBox address={editAddr} />
              </div>
            )}

            {/* 通知 / 暂停 */}
            <div className="rounded-[18px] p-4 space-y-3" style={{ background: "#1a1a1a" }}>
              <p className="text-[10px] text-[#888] font-bold tracking-wider uppercase">状态管理</p>
              <button onClick={() => setPaused(!paused)}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-[12px] card-press"
                style={{ background: "#252525" }}>
                <div className="text-left">
                  <p className="text-[12px] font-bold text-white">{paused ? "恢复招募" : "暂停招募"}</p>
                  <p className="text-[10px] text-[#666] mt-0.5">
                    {paused ? "再次接受新申请" : "暂时不接受新申请"}
                  </p>
                </div>
                <div className="w-10 h-6 rounded-full p-0.5 flex"
                     style={{ background: paused ? "white" : "#444", justifyContent: paused ? "flex-end" : "flex-start" }}>
                  <div className="w-5 h-5 rounded-full bg-[#0f0f0f]"/>
                </div>
              </button>
              <button className="w-full flex items-center justify-between py-2.5 px-3 rounded-[12px] card-press"
                style={{ background: "#252525" }}>
                <div className="text-left">
                  <p className="text-[12px] font-bold text-white">参与者全员通知</p>
                  <p className="text-[10px] text-[#666] mt-0.5">{counts.approved}人发送消息</p>
                </div>
                <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
                  <path d="M1 1l5 5-5 5" stroke="#666" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>

            {/* 任务取消 */}
            <div className="rounded-[18px] p-4" style={{ background: "#1a1a1a", border: "1px solid #333" }}>
              <p className="text-[11px] font-bold text-white mb-1">任务取消</p>
              <p className="text-[10px] text-[#666] leading-relaxed mb-3">
                取消任务后将向所有申请者发送通知,创建者保证金会被部分扣除。
              </p>
              <button onClick={cancelMission}
                className="w-full py-2.5 rounded-[100px] text-[12px] font-bold text-white card-press"
                style={{ background: "#404040" }}>
                任务取消
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 底部固定保存按钮 (设置标签时) */}
      {tab === "settings" && (
        <div className="absolute bottom-0 left-0 right-0 z-30 px-4 pt-3 pb-[100px]"
             style={{ background: "linear-gradient(to top, rgba(15,15,15,1) 60%, rgba(15,15,15,0))" }}>
          <button onClick={onBack}
            className="w-full py-3.5 rounded-[100px] text-[14px] font-bold card-press"
            style={{ background: "white", color: "#0f0f0f" }}>
            保存变更
          </button>
        </div>
      )}

      {profileTarget && (
        <ProfileToast user={profileTarget} onClose={() => setProfileTarget(null)} />
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   5. MissionCard / MyMissionCard
───────────────────────────────────────── */

function MissionCard({ m, onClick }: { m: Mission; onClick: () => void }) {
  const urgent = m.deadline === "D-0";
  return (
    <div onClick={onClick}
         className="relative rounded-[18px] overflow-hidden card-press cursor-pointer"
         style={{ aspectRatio: "3/4" }}>
      <img src={m.image} alt={m.title} className="absolute inset-0 w-full h-full object-cover"/>
      <div className="absolute inset-0"
           style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.1) 35%, rgba(0,0,0,0.75) 70%, rgba(0,0,0,0.95) 100%)" }} />
      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
        <span className={`${m.badge} text-[9px] font-black text-white px-2 py-0.5 rounded-full leading-tight`}>
          {m.type}
        </span>
        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full leading-tight ${
          urgent ? "bg-[#242424] text-white" : "bg-black/50 text-white/90"
        }`}>{m.deadline}</span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-2.5">
        <p className="text-[11px] font-semibold text-white leading-snug mb-2 line-clamp-2">{m.title}</p>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[12px] font-black text-white">+{m.reward}</p>
            <p className="text-[9px] text-white/50 mt-0.5 inline-flex items-center gap-1">
              <UsersIcon size={10} stroke="currentColor"/> {m.joined}{m.max > 0 ? `/${m.max}` : ""}
            </p>
          </div>
          <button onClick={e => { e.stopPropagation(); onClick(); }}
            className="bg-white text-[#101010] text-[10px] font-black px-2.5 py-1.5 rounded-full card-press shrink-0">
            参与
          </button>
        </div>
      </div>
    </div>
  );
}

function MyMissionCard({ m, onClick }: { m: JoinedMission; onClick: () => void }) {
  const done = m.status === "完成";
  return (
    <div onClick={onClick}
      className={`rounded-[21px] border p-4 card-press cursor-pointer ${done ? "bg-[#f9f9f9] border-[#ececec] opacity-70" : "bg-white border-[#ececec]"}`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className={`${done ? "bg-[#d0d0d0]" : m.badge} text-[10px] font-black text-white px-2.5 py-0.5 rounded-full`}>
            {m.type}
          </span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
            m.status === "进行中" ? "bg-[#0f0f0f] text-white" :
            m.status === "参与确认" ? "bg-[#404040] text-white" :
            "bg-[#f0f0f0] text-[#999]"
          }`}>{m.status}</span>
        </div>
        <span className="text-[12px] font-black text-[#242424]">+{m.reward}</span>
      </div>
      <h3 className="text-[14px] font-semibold text-[#202020] mb-2">{m.title}</h3>
      <div className="flex items-center justify-between text-[11px] text-[#adadad] mb-2">
        <span>{m.startAt}</span>
        <span>{m.pct}%</span>
      </div>
      <div className="h-1.5 bg-[#f0f0f0] rounded-full overflow-hidden mb-2">
        <div className={`h-full rounded-full ${done ? "bg-[#d0d0d0]" : "bg-[#242424]"}`}
             style={{ width: `${m.pct}%` }} />
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-[#f0f0f0]">
        <span className="text-[11px] text-[#888]">查看详情</span>
        <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
          <path d="M1 1l5 5-5 5" stroke="#aaa" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}

/* 我创建的任务卡片 (进入管理页) */
function CreatedMissionCard({ m, onClick }: { m: Mission; onClick: () => void }) {
  const pendingCount = (APPLICANTS_BY_MISSION[m.id] ?? []).filter(a => a.status === "pending").length;
  return (
    <div onClick={onClick}
      className="bg-white rounded-[21px] border border-[#ececec] p-4 card-press cursor-pointer">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className={`${m.badge} text-[10px] font-black text-white px-2.5 py-0.5 rounded-full`}>
            {m.type}
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#f0f0f0] text-[#606060]">
            创建者
          </span>
          {pendingCount > 0 && (
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#0f0f0f] text-white">
              ⚡ {pendingCount} 等待
            </span>
          )}
        </div>
        <span className="text-[12px] font-black text-[#242424]">+{m.reward}</span>
      </div>
      <h3 className="text-[14px] font-semibold text-[#202020] mb-2">{m.title}</h3>
      <div className="flex items-center justify-between text-[11px] text-[#adadad] mb-3">
        <span>{m.startAt} · {m.duration}</span>
        <span>{m.joined}/{m.max} 人招募</span>
      </div>
      <div className="h-1.5 bg-[#f0f0f0] rounded-full overflow-hidden mb-2">
        <div className="h-full rounded-full bg-[#242424]"
             style={{ width: `${m.max ? (m.joined / m.max) * 100 : 0}%` }} />
      </div>
      <div className="flex items-center justify-between pt-2 mt-2 border-t border-[#f0f0f0]">
        <span className="text-[11px] text-[#888]">打开管理页</span>
        <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
          <path d="M1 1l5 5-5 5" stroke="#aaa" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   6. 主页面 (含路由)
───────────────────────────────────────── */

type View = "main" | { type: "detail"; mission: Mission } | { type: "admin"; mission: Mission } | "create";

export default function HumanHubPage() {
  const [view, setView] = useState<View>("main");
  const [tab, setTab] = useState<"community" | "mymission">("community");
  const [myTab, setMyTab] = useState<"joined" | "created">("joined");
  const [filter, setFilter] = useState("ALL");
  const [createdToast, setCreatedToast] = useState(false);
  const { connected, ready, disconnect } = useRing();

  // hydration 전: 빈 화면 (FOUC 방지)
  if (!ready) return null;
  // 미연결: HUB 첫 화면 = 戒指 연결 페이지 (GNB 포함)
  if (!connected) return <DeviceConnectionPage />;

  const handleRingToggle = () => {
    if (confirm("确定断开戒指连接吗?\n将返回首页。")) {
      disconnect();
    }
  };

  if (typeof view === "object" && view.type === "detail") {
    return <MissionDetailPage mission={view.mission} onBack={() => setView("main")} />;
  }
  if (typeof view === "object" && view.type === "admin") {
    return <MissionAdminPage mission={view.mission} onBack={() => setView("main")} />;
  }
  if (view === "create") {
    return <MissionCreatePage
      onBack={() => setView("main")}
      onCreate={() => { setView("main"); setTab("mymission"); setMyTab("created"); setCreatedToast(true); setTimeout(() => setCreatedToast(false), 2400); }}
    />;
  }

  const filtered = filter === "ALL" ? missions : missions.filter(m => m.type === filter);
  const left  = filtered.filter((_, i) => i % 2 === 0);
  const right = filtered.filter((_, i) => i % 2 === 1);

  return (
    <div className={`flex flex-col h-full ${tab === "mymission" ? "page-bg" : ""}`}
         style={tab === "community" ? { background: "#0f0f0f" } : {}}>
      {/* Header */}
      <div style={{ background: "#0f0f0f", borderBottom: "1px solid #222" }}>
        <StatusBar dark />
        <div className="px-5 pb-2 pt-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/심볼.png" alt="XO" className="w-6 h-6 object-contain" />
            <h1 className="text-[17px] font-semibold text-white">HUMAN HUB</h1>
          </div>
          <button onClick={handleRingToggle}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full card-press"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}
            title="戒指已连接 · 点击断开">
            <div className="w-2 h-2 rounded-full bg-white animate-pulse-dot" />
            <span className="text-[11px] text-white font-bold">RING ON</span>
          </button>
        </div>
        <div className="flex" style={{ borderTop: "1px solid #222" }}>
          {(["community", "mymission"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-3 text-[12px] font-bold tracking-wider transition-all ${
                tab === t ? "text-white border-b-2 border-white/40" : "text-[#555]"
              }`}>
              {t === "community" ? "COMMUNITY" : "MY MISSION"}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-28">
        {tab === "community" ? (
          <>
            <div className="px-3 pt-3 mb-2.5">
              <div className="rounded-[16px] p-3.5 flex items-center gap-3"
                   style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
                <div className="w-8 h-8 rounded-full bg-[#2a2a2a] flex items-center justify-center shrink-0">
                  <SparkleIcon size={14} stroke="#fff"/>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-bold text-white mb-0.5">AI 推荐</p>
                  <p className="text-[12px] text-white font-semibold">
                    恢复度 <span className="text-white">88%</span> — 高强度群组跑步最佳!
                  </p>
                </div>
              </div>
            </div>

            <div className="px-3 mb-2.5">
              <div className="flex items-center rounded-[100px] px-4 py-2.5 gap-2"
                   style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="8" stroke="#555" strokeWidth="2"/>
                  <path d="M21 21l-4.35-4.35" stroke="#555" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <span className="text-[12px] text-[#444]">任务搜索...</span>
              </div>
            </div>

            <div className="px-3 mb-3">
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {FILTERS.map(f => (
                  <button key={f} onClick={() => setFilter(f)}
                    className={`shrink-0 text-[10px] font-bold px-3 py-1.5 rounded-full transition-all card-press ${
                      filter === f ? "bg-white text-[#101010]" : "text-[#555]"
                    }`}
                    style={filter !== f ? { background: "#1a1a1a", border: "1px solid #2a2a2a" } : {}}>
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-3 flex gap-2">
              <div className="flex-1 flex flex-col gap-2">
                {left.map(m => <MissionCard key={m.id} m={m} onClick={() => setView({ type: "detail", mission: m })} />)}
              </div>
              <div className="flex-1 flex flex-col gap-2 mt-8">
                {right.map(m => <MissionCard key={m.id} m={m} onClick={() => setView({ type: "detail", mission: m })} />)}
              </div>
            </div>
          </>
        ) : (
          <div className="px-5 pt-4">
            <div className="grid grid-cols-4 gap-2 mb-4">
              {[
                { label: "参与中",   value: "2",         color: "text-[#242424]" },
                { label: "完成",     value: "8",         color: "text-[#242424]" },
                { label: "我的创建",  value: createdMissions.length.toString(), color: "text-[#242424]" },
                { label: "积分",     value: "1.2K", color: "text-[#242424]" },
              ].map(s => (
                <div key={s.label} className="bg-white rounded-[18px] border border-[#ececec] p-2.5 text-center">
                  <p className={`text-[16px] font-black ${s.color}`}>{s.value}</p>
                  <p className="text-[9.5px] text-[#adadad] font-bold mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>

            {/* sub-toggle: 参与 / 创建 */}
            <div className="bg-white rounded-[100px] p-1 flex border border-[#ececec] mb-4">
              {([
                ["joined",  `参与的任务 (${myMissions.length})`],
                ["created", `我创建 (${createdMissions.length})`],
              ] as const).map(([v, l]) => (
                <button key={v} onClick={() => setMyTab(v)}
                  className={`flex-1 text-[11.5px] font-bold py-2 rounded-[100px] transition-all ${
                    myTab === v ? "bg-[#0f0f0f] text-white" : "text-[#888]"
                  }`}>
                  {l}
                </button>
              ))}
            </div>

            {myTab === "joined" ? (
              <div className="flex flex-col gap-3">
                {myMissions.map(m => (
                  <MyMissionCard key={m.id} m={m}
                    onClick={() => setView({ type: "detail", mission: m })} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {createdMissions.length === 0 ? (
                  <div className="bg-white rounded-[18px] border border-[#ececec] p-8 text-center">
                    <p className="text-[12px] text-[#888] mb-3">还没有创建过任务</p>
                    <button onClick={() => setView("create")}
                      className="text-[12px] font-bold text-white bg-[#0f0f0f] px-4 py-2 rounded-full card-press">
                      创建任务
                    </button>
                  </div>
                ) : (
                  createdMissions.map(m => (
                    <CreatedMissionCard key={m.id} m={m}
                      onClick={() => setView({ type: "admin", mission: m })} />
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* FAB - 任务创建 */}
      <button onClick={() => setView("create")}
        className="absolute bottom-24 right-5 w-14 h-14 rounded-full flex items-center justify-center card-press"
        style={{ background: "white", boxShadow: "0 4px 16px rgba(0,0,0,0.5)" }}>
        <PlusIcon size={22} stroke="#0f0f0f"/>
      </button>

      {/* 创建完成 toast */}
      {createdToast && (
        <div className="absolute bottom-44 left-0 right-0 z-50 flex justify-center pointer-events-none">
          <div className="px-4 py-3 rounded-[100px] text-[12px] font-bold text-white"
               style={{ background: "#0f0f0f", boxShadow: "0 4px 20px rgba(0,0,0,0.5)" }}>
            ✓ 任务已创建
          </div>
        </div>
      )}

      <GNB />
    </div>
  );
}
