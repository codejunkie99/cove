export default function Titlebar() {
  return (
    <div
      className="h-[40px] bg-[#f5f5f4] border-b border-[#e7e5e4] flex items-center px-4 flex-shrink-0 relative z-[1]"
    >
      {/* Traffic lights */}
      <div className="flex gap-2 items-center">
        <div className="w-3 h-3 rounded-full bg-[#ff5f57] border border-black/10 cursor-pointer flex-shrink-0" />
        <div className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-black/10 cursor-pointer flex-shrink-0" />
        <div className="w-3 h-3 rounded-full bg-[#28c840] border border-black/10 cursor-pointer flex-shrink-0" />
      </div>

      {/* Center title */}
      <div className="absolute left-1/2 -translate-x-1/2 font-mono text-[11px] text-[#a8a29e] tracking-[0.04em] select-none">
        cove
      </div>

      {/* Right controls */}
      <div className="ml-auto flex items-center gap-2">
        {/* View toggle */}
        <div className="flex items-center bg-[#e7e5e4] rounded-lg p-[3px] gap-[2px]">
          <button className="h-6 px-3 rounded-[6px] font-sans text-[11.5px] font-medium cursor-pointer flex items-center bg-white text-[#1c1c1c] tracking-[-0.01em]"
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.06)' }}
          >
            Today
          </button>
          <button className="h-6 px-3 rounded-[6px] font-sans text-[11.5px] font-medium cursor-pointer flex items-center bg-transparent text-[#78716c] tracking-[-0.01em] border-none">
            Editor
          </button>
        </div>
        {/* Theme toggle */}
        <div className="flex items-center bg-[#e7e5e4] rounded-[7px] px-[5px] h-[30px] gap-1 cursor-pointer">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-[#fb5607]">
            <circle cx="8" cy="8" r="3.2" fill="currentColor" />
            <path d="M8 1.5V3M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.06 1.06M11.54 11.54l1.06 1.06M3.4 12.6l1.06-1.06M11.54 4.46l1.06-1.06"
              stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  )
}
