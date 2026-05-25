export default function Sidebar() {
  return (
    <aside className="w-[200px] bg-[#fafaf9] border-r border-[#e7e5e4] flex flex-col flex-shrink-0">
      {/* Header */}
      <div className="px-4 pt-[18px] pb-[14px] border-b border-[#e7e5e4]">
        <div className="font-mono text-[14px] font-medium text-[#1c1c1c] tracking-[-0.02em]">
          cove<span className="text-[#fb5607]">.</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 pt-3 pb-2 px-[10px] overflow-y-auto scrollbar-hide">
        <div className="font-mono text-[9.5px] font-medium text-[#9ca3af] uppercase tracking-[0.08em] px-2 pb-[6px] mb-[6px]">
          Workspace
        </div>

        {/* Active: Today */}
        <div className="flex items-center gap-[9px] py-[7px] px-2 rounded-[7px] cursor-pointer text-[13px] font-medium text-[#fb5607] mb-[1px] select-none bg-[rgba(251,86,7,0.08)] border-l-[2.5px] border-[#fb5607]">
          <span className="w-[15px] h-[15px] flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="1" y="1" width="5.5" height="5.5" rx="1.5" fill="currentColor" />
              <rect x="7.5" y="1" width="5.5" height="5.5" rx="1.5" fill="currentColor" opacity="0.55" />
              <rect x="1" y="7.5" width="5.5" height="5.5" rx="1.5" fill="currentColor" opacity="0.55" />
              <rect x="7.5" y="7.5" width="5.5" height="5.5" rx="1.5" fill="currentColor" opacity="0.3" />
            </svg>
          </span>
          Today
        </div>

        {/* Pages */}
        <NavItem icon={
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="1.5" y="1" width="11" height="1.5" rx="0.75" fill="currentColor" />
            <rect x="1.5" y="4.75" width="8" height="1.5" rx="0.75" fill="currentColor" />
            <rect x="1.5" y="8.5" width="9.5" height="1.5" rx="0.75" fill="currentColor" />
            <rect x="1.5" y="12.25" width="6.5" height="1.5" rx="0.75" fill="currentColor" />
          </svg>
        } badge="12">Pages</NavItem>

        {/* Journal */}
        <NavItem icon={
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 2.5C2.5 1.67157 3.17157 1 4 1H10C10.8284 1 11.5 1.67157 11.5 2.5V13L7 10.5L2.5 13V2.5Z"
              stroke="currentColor" strokeWidth="1.3" fill="none" />
          </svg>
        }>Journal</NavItem>

        {/* Tasks */}
        <NavItem icon={
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="3" cy="4" r="1" fill="currentColor" />
            <rect x="5.5" y="3.25" width="7" height="1.5" rx="0.75" fill="currentColor" />
            <circle cx="3" cy="7" r="1" fill="currentColor" />
            <rect x="5.5" y="6.25" width="5" height="1.5" rx="0.75" fill="currentColor" />
            <circle cx="3" cy="10" r="1" fill="currentColor" />
            <rect x="5.5" y="9.25" width="6" height="1.5" rx="0.75" fill="currentColor" />
          </svg>
        } badge="5">Tasks</NavItem>

        {/* Bookmarks */}
        <NavItem icon={
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="1.5" y="3.5" width="11" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" fill="none" />
            <path d="M1.5 6H12.5" stroke="currentColor" strokeWidth="1.3" />
            <path d="M4.5 3.5V6" stroke="currentColor" strokeWidth="1.3" />
            <path d="M9.5 3.5V6" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        }>Bookmarks</NavItem>

        {/* Archive */}
        <NavItem icon={
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="1" y="1" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.3" fill="none" />
            <path d="M4.5 7H9.5M7 4.5V9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        }>Archive</NavItem>

        <div className="h-px bg-[#e7e5e4] my-2 mx-0" />
      </nav>

      {/* Footer */}
      <div className="px-[10px] py-3 border-t border-[#e7e5e4]">
        <div className="flex items-center gap-[9px] px-2 py-[6px] rounded-[7px] cursor-pointer">
          <div className="w-[26px] h-[26px] rounded-full flex items-center justify-center text-[10px] font-semibold text-white flex-shrink-0 tracking-[0.02em]"
            style={{ background: 'linear-gradient(135deg, #fb5607, #ff8c42)' }}>
            AK
          </div>
          <div>
            <div className="text-[12.5px] font-medium text-[#1c1c1c] tracking-[-0.01em]">Arjun S.</div>
            <div className="font-mono text-[10px] text-[#9ca3af]">Pro plan</div>
          </div>
        </div>
      </div>
    </aside>
  )
}

function NavItem({ icon, badge, children }: { icon: React.ReactNode; badge?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-[9px] py-[7px] px-2 rounded-[7px] cursor-pointer text-[13px] font-[450] text-[#374151] mb-[1px] select-none border-l-[2.5px] border-transparent hover:bg-[#f5f5f4]">
      <span className="w-[15px] h-[15px] flex items-center justify-center flex-shrink-0 opacity-60">
        {icon}
      </span>
      {children}
      {badge && (
        <span className="ml-auto bg-[#e7e5e4] text-[#78716c] font-mono text-[10px] px-[6px] py-[1px] rounded-[5px]">
          {badge}
        </span>
      )}
    </div>
  )
}
