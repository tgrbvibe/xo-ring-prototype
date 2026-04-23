/* 通用扁平 SVG 图标 (stroke 1.6~1.8, currentColor) */

type P = { size?: number; className?: string; stroke?: string };

const base = (size: number, className?: string) => ({
  width: size, height: size,
  viewBox: "0 0 24 24",
  fill: "none" as const,
  className,
});

/* GNB */
export const HeartbeatIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)} viewBox="0 0 24 22">
    <path d="M2 11h4l2-4 4 8 3-6 2 2h5"
      stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 11.5a2 2 0 0 1-2 2c-1 0-2-1-2-2"
      stroke={stroke} strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

export const RunnerIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)} viewBox="0 0 24 24">
    <circle cx="15" cy="4" r="2" stroke={stroke} strokeWidth="1.8"/>
    <path d="M11 21l1.5-5.5L9 13l1-5 4-1 3 4 3 1"
      stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5 14l3-1.5M7 19l3-2"
      stroke={stroke} strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

/* ─────────────────────────────────────────
   活动图标 (Apple Fitness / SF Symbols 风格)
   - 实心剪影 (fill currentColor)
   - 头部为分离的小圆
   - 动态简洁姿势
   * stroke prop 映射为 fill
───────────────────────────────────────── */

/* figure.run — 大步跑步侧面 */
export const RunIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={stroke} className={className}>
    <circle cx="15.5" cy="3.5" r="2.1"/>
    <path d="M13.2 6.8c-.5 0-1 .3-1.2.8L9.5 12.2c-.2.4-.1.9.2 1.2l1.7 1.6-2.5 4.5c-.3.5-.1 1.1.4 1.4.5.3 1.1.1 1.4-.4l2.9-5.2c.2-.4.2-.9-.1-1.2l-1.4-1.3 1.4-2.6 1.7 1.4 2.4 2.6c.1.1.2.2.3.2l2.7 1c.5.2 1.1-.1 1.3-.6.2-.5-.1-1.1-.6-1.3l-2.4-.9-2.7-3-2.5-2c-.2-.2-.5-.2-.8-.2z"/>
  </svg>
);

/* figure.run.treadmill — 人 + 跑步机底座 */
export const TreadmillIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={stroke} className={className}>
    <circle cx="11" cy="3" r="1.6"/>
    <path d="M9.3 5.5c-.4 0-.8.2-1 .6L6.5 10c-.2.3-.1.7.1 1l1.4 1.5-1 2.5h1.8l.7-2 2 1.7 1.6 2.5c.2.4.7.5 1.1.3.4-.2.5-.7.3-1.1l-1.7-2.7c-.1-.1-.2-.2-.3-.3l-1.8-1.5 1.2-2.4 1.6 1.5 1.7.7c.4.2.9 0 1.1-.4.2-.4 0-.9-.4-1.1l-1.5-.6-2.6-2.4c-.2-.2-.4-.3-.7-.3z"/>
    <path d="M2 18.5L4.5 16h12l3 3-1 1.5H3l-1-2z"/>
    <rect x="18" y="7" width="1.5" height="11" rx="0.5"/>
    <rect x="17" y="7" width="3" height="1.3" rx="0.4"/>
  </svg>
);

/* figure.strengthtraining — 杠铃 (两侧圆盘 + 杆) */
export const DumbbellIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={stroke} className={className}>
    <rect x="1" y="9.5" width="2" height="5" rx="0.5"/>
    <rect x="3.3" y="6.5" width="2.7" height="11" rx="0.7"/>
    <rect x="18" y="6.5" width="2.7" height="11" rx="0.7"/>
    <rect x="21" y="9.5" width="2" height="5" rx="0.5"/>
    <rect x="6" y="11.2" width="12" height="1.6" rx="0.4"/>
  </svg>
);

/* figure.hiking — 人 + 登山杖 */
export const MountainIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={stroke} className={className}>
    <circle cx="11" cy="3" r="1.7"/>
    <path d="M10 5.5c-.5 0-1 .3-1.2.8L6.5 12c-.2.4-.1.9.2 1.2l2 1.5L7 21.2c-.1.5.3 1 .8 1 .5.1 1-.3 1.1-.8l1.5-5.5h.6l1.7 5.6c.2.5.7.7 1.2.6.5-.2.7-.7.6-1.2l-2-6.5c-.1-.3-.3-.5-.5-.6l-1.7-1.3 1.4-3 1.5 2.4c.2.3.5.5.8.5h2.5c.6 0 1-.4 1-1s-.4-1-1-1h-2l-2.4-4c-.3-.4-.7-.6-1.1-.6z"/>
    <path d="M19.5 4.2l-3.5 18.2c-.1.3.1.5.4.6.3.1.5-.1.6-.4l3.5-18.2c.1-.3-.1-.5-.4-.6-.3 0-.5.1-.6.4z"/>
    <circle cx="20" cy="4" r="0.8"/>
  </svg>
);

/* figure.pool.swim — 侧身自由泳, 波浪 */
export const SwimmerIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={stroke} className={className}>
    <circle cx="5.5" cy="9" r="1.8"/>
    <path d="M7.5 9.5c-.4-.1-.8 0-1.1.3-.4.4-.3 1 .1 1.4l3 2.5c.2.2.5.3.7.3l3-.3 4-2.7c.5-.3.6-.9.3-1.4-.3-.5-.9-.6-1.4-.3l-3.7 2.5-2.4.2-2.5-2.5z"/>
    <path d="M2 17.5c1 0 1.5-.6 2.5-.6s1.5.6 2.5.6 1.5-.6 2.5-.6 1.5.6 2.5.6 1.5-.6 2.5-.6 1.5.6 2.5.6 1.5-.6 2.5-.6 1.5.6 2.5.6"
      stroke={stroke} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    <path d="M2 21c1 0 1.5-.6 2.5-.6s1.5.6 2.5.6 1.5-.6 2.5-.6 1.5.6 2.5.6 1.5-.6 2.5-.6 1.5.6 2.5.6 1.5-.6 2.5-.6 1.5.6 2.5.6"
      stroke={stroke} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
  </svg>
);

/* GPS pin — 跟踪 / 位置活动 */
export const CompassIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={stroke} className={className}>
    <path d="M12 2C8.1 2 5 5.1 5 9c0 5.3 7 12.5 7 12.5S19 14.3 19 9c0-3.9-3.1-7-7-7zm0 9.5c-1.4 0-2.5-1.1-2.5-2.5S10.6 6.5 12 6.5s2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5z"/>
  </svg>
);

/* figure.walk — 端正步行侧面 */
export const WalkIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={stroke} className={className}>
    <circle cx="12" cy="3" r="1.7"/>
    <path d="M10.5 5.5c-.5 0-1 .3-1.2.8L7.5 11c-.2.4-.1.9.2 1.2l2 1.5L8 21.2c-.1.5.3 1 .8 1 .5.1 1-.3 1.1-.8L11 16h.5l1 5.4c.1.5.6.8 1.1.7.5-.1.8-.6.7-1.1l-1.2-6.4c-.1-.3-.3-.5-.5-.7l-1.6-1.2 1.4-2.7 1.5 2.4c.2.3.5.4.8.4h2.5c.6 0 1-.4 1-1s-.4-1-1-1h-2l-2.4-4c-.3-.4-.7-.6-1.1-.6z"/>
  </svg>
);

/* 自定义添加 (+) */
export const PlusIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)}>
    <path d="M12 5v14M5 12h14"
      stroke={stroke} strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

/* 自定义活动 (自定义卡片 — 星 / 闪光) */
export const StarIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)}>
    <path d="M12 3l2.6 6 6.4.5-4.9 4.2 1.5 6.3L12 16.8 6.4 20l1.5-6.3L3 9.5 9.4 9 12 3z"
      stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* 通用 UI */
export const SparkleIcon = ({ size = 16, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)}>
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"
      stroke={stroke} strokeWidth="1.6" strokeLinejoin="round"/>
  </svg>
);

export const TrophyIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)}>
    <path d="M7 4h10v5a5 5 0 0 1-10 0V4z"
      stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5 5H3v3a3 3 0 0 0 3 3M19 5h2v3a3 3 0 0 1-3 3"
      stroke={stroke} strokeWidth="1.7" strokeLinecap="round"/>
    <path d="M9 21h6M12 17v4"
      stroke={stroke} strokeWidth="1.7" strokeLinecap="round"/>
  </svg>
);

export const TargetIcon = ({ size = 16, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="12" r="9" stroke={stroke} strokeWidth="1.7"/>
    <circle cx="12" cy="12" r="5" stroke={stroke} strokeWidth="1.7"/>
    <circle cx="12" cy="12" r="1.5" fill={stroke}/>
  </svg>
);

export const UserIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="8" r="4" stroke={stroke} strokeWidth="1.7"/>
    <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"
      stroke={stroke} strokeWidth="1.7" strokeLinecap="round"/>
  </svg>
);

export const UsersIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)}>
    <circle cx="9" cy="8" r="3.2" stroke={stroke} strokeWidth="1.7"/>
    <path d="M3 20c0-3 2.7-5 6-5s6 2 6 5"
      stroke={stroke} strokeWidth="1.7" strokeLinecap="round"/>
    <circle cx="17" cy="9" r="2.5" stroke={stroke} strokeWidth="1.7"/>
    <path d="M15 14h2c2 0 4 1.5 4 4"
      stroke={stroke} strokeWidth="1.7" strokeLinecap="round"/>
  </svg>
);

export const TentIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)}>
    <path d="M3 21l9-16 9 16H3zM12 5v16"
      stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ClipboardIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)}>
    <rect x="6" y="4" width="12" height="17" rx="2" stroke={stroke} strokeWidth="1.7"/>
    <rect x="9" y="2" width="6" height="3" rx="1" stroke={stroke} strokeWidth="1.7"/>
    <path d="M9 11h6M9 15h4" stroke={stroke} strokeWidth="1.7" strokeLinecap="round"/>
  </svg>
);

export const ShoeIcon = ({ size = 22, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)}>
    <path d="M3 16v3h18v-2c0-2-2-3-4-3l-3-2-3-4-5 1-3 1v6z"
      stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7 13l1 2M11 12l1 2" stroke={stroke} strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

/* 状态指示器 (vitals 最近变化) */
export const DotIcon = ({ size = 14, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="12" r="6" stroke={stroke} strokeWidth="1.8"/>
  </svg>
);

export const HalfDotIcon = ({ size = 14, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)}>
    <circle cx="12" cy="12" r="6" stroke={stroke} strokeWidth="1.8"/>
    <path d="M12 6a6 6 0 0 1 0 12V6z" fill={stroke}/>
  </svg>
);

export const TriangleIcon = ({ size = 14, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)}>
    <path d="M12 5l7 13H5L12 5z" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* ─────────────────────────────────────────
   Quick View 图标 8 种 (基于 Figma 设计)
   - 细 stroke (1.4)
   - 简单形状
───────────────────────────────────────── */

export const HeartLineIcon = ({ size = 16, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)} viewBox="0 0 24 22">
    <path d="M20.84 3.61a5.5 5.5 0 0 0-7.78 0L12 4.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 20.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
      stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const MoonIcon = ({ size = 16, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
      fill={stroke}/>
  </svg>
);

export const LungIcon = ({ size = 16, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)}>
    <path d="M12 4v8M9 13c-2.5-2.5-5 0-5 4 0 2.5 1.5 4 3 4s2-1.5 2-4v-4zM15 13c2.5-2.5 5 0 5 4 0 2.5-1.5 4-3 4s-2-1.5-2-4v-4z"
      stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const PulseIcon = ({ size = 16, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)} viewBox="0 0 24 22">
    <path d="M2 11h4l2-4 4 8 3-6 2 2h7"
      stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const BrainIcon = ({ size = 16, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)}>
    <path d="M12 4a3 3 0 0 0-3 3v1a3 3 0 0 0-2 5 3 3 0 0 0 2 5v1a3 3 0 0 0 6 0v-1a3 3 0 0 0 2-5 3 3 0 0 0-2-5V7a3 3 0 0 0-3-3z"
      stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 4v16M9 9h0M15 9h0M9 15h0M15 15h0"
      stroke={stroke} strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

export const ThermometerIcon = ({ size = 16, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)} viewBox="0 0 14 24">
    <path d="M7 14V5a3 3 0 0 0-6 0v9a5 5 0 1 0 6 0z"
      stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4 5v9" stroke={stroke} strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

export const VenusIcon = ({ size = 16, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)} viewBox="0 0 16 22">
    <circle cx="8" cy="7" r="6" stroke={stroke} strokeWidth="1.4"/>
    <path d="M8 13v8M5 18h6" stroke={stroke} strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);

export const ThermoDotIcon = ({ size = 16, stroke = "currentColor", className }: P) => (
  <svg {...base(size, className)} viewBox="0 0 14 24">
    <path d="M7 14V5a3 3 0 0 0-6 0v9a5 5 0 1 0 6 0z"
      stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="4" cy="18" r="1.5" fill={stroke}/>
  </svg>
);
