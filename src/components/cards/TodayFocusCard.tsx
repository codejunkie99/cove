export default function TodayFocusCard() {
  return (
    <div className="bg-white border border-[#e5e7eb] rounded-[12px] px-[22px] pt-[22px] pb-[20px]"
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.04)' }}>
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10.5px] font-medium text-[#9ca3af] uppercase tracking-[0.08em]">Today's Focus</span>
        <span className="text-[11.5px] font-medium text-[#fb5607] cursor-pointer tracking-[-0.01em]">+ Add task</span>
      </div>

      {/* Checked item */}
      <div className="flex items-center gap-[11px] py-2 border-b border-[#f3f4f6] cursor-pointer rounded-[6px]">
        <div className="w-[17px] h-[17px] rounded-[5px] bg-[#fb5607] border border-[#fb5607] flex items-center justify-center flex-shrink-0">
          <span className="block w-[9px] h-[5px] border-l-[1.5px] border-b-[1.5px] border-white" style={{ transform: 'rotate(-45deg) translate(1px,-1px)' }} />
        </div>
        <span className="text-[13.5px] text-[#9ca3af] flex-1 leading-[1.4] line-through">Review design system tokens</span>
        <span className="font-mono text-[10px] px-2 py-[2px] rounded-[5px] bg-[#f5f5f4] text-[#78716c] border border-[#e7e5e4]">design</span>
      </div>

      <div className="flex items-center gap-[11px] py-2 border-b border-[#f3f4f6] cursor-pointer rounded-[6px]">
        <div className="w-[17px] h-[17px] rounded-[5px] bg-white border-[1.5px] border-[#d1d5db] flex-shrink-0" />
        <span className="text-[13.5px] text-[#374151] flex-1 leading-[1.4]">Finish onboarding flow draft</span>
        <span className="font-mono text-[10px] px-2 py-[2px] rounded-[5px] bg-[#f5f5f4] text-[#78716c] border border-[#e7e5e4]">product</span>
      </div>

      <div className="flex items-center gap-[11px] py-2 cursor-pointer rounded-[6px]">
        <div className="w-[17px] h-[17px] rounded-[5px] bg-white border-[1.5px] border-[#d1d5db] flex-shrink-0" />
        <span className="text-[13.5px] text-[#374151] flex-1 leading-[1.4]">Write weekly retrospective notes</span>
        <span className="font-mono text-[10px] px-2 py-[2px] rounded-[5px] bg-[#f5f5f4] text-[#78716c] border border-[#e7e5e4]">journal</span>
      </div>

      <div className="mt-[14px]">
        <div className="flex justify-between mb-[7px]">
          <span className="font-mono text-[10px] text-[#9ca3af]">1 of 3 complete</span>
          <span className="font-mono text-[10px] text-[#9ca3af]">33%</span>
        </div>
        <div className="h-1 bg-[#f5f5f4] rounded-[10px] overflow-hidden border border-[#e7e5e4]">
          <div className="h-full bg-[#fb5607] rounded-[10px]" style={{ width: '33%' }} />
        </div>
      </div>
    </div>
  )
}
