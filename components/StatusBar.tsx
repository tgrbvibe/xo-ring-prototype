export default function StatusBar({ dark = false }: { dark?: boolean }) {
  const color = dark ? "#ffffff" : "#000000";
  return (
    <div className="flex items-center justify-between px-5 pt-3 pb-1">
      <span className="text-[17px] font-semibold" style={{ color, fontFamily: "SF Pro Text, sans-serif" }}>
        9:41
      </span>
      <div className="flex items-center gap-1.5">
        {/* Cellular */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill={color}>
          <rect x="0" y="8" width="3" height="4" rx="0.5" opacity="0.35"/>
          <rect x="4.5" y="5.5" width="3" height="6.5" rx="0.5" opacity="0.55"/>
          <rect x="9" y="3" width="3" height="9" rx="0.5" opacity="0.75"/>
          <rect x="13.5" y="0" width="3.5" height="12" rx="0.5"/>
        </svg>
        {/* Wifi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill={color}>
          <path d="M8 9.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"/>
          <path d="M3.5 6.5C4.9 5.1 6.4 4.5 8 4.5s3.1.6 4.5 2" opacity="0.75"/>
          <path d="M1 3.5C3 1.5 5.4.5 8 .5s5 1 7 3" opacity="0.4"/>
        </svg>
        {/* Battery */}
        <div className="flex items-center gap-0.5">
          <div className="relative w-[25px] h-[12px] rounded-[3px] border"
               style={{ borderColor: `${color}60` }}>
            <div className="absolute inset-[2px] right-[3px] rounded-[1px]"
                 style={{ background: color, width: "70%" }} />
          </div>
          <div className="w-[1.5px] h-[5px] rounded-r-sm" style={{ background: `${color}60` }} />
        </div>
      </div>
    </div>
  );
}
