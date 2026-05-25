export default function QuickNoteCard() {
  return (
    <div className="bg-white border border-[#e5e7eb] rounded-[12px] px-[22px] pt-[22px] pb-[20px]"
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.04)' }}>
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10.5px] font-medium text-[#9ca3af] uppercase tracking-[0.08em]">Quick Note</span>
        <span className="text-[11.5px] font-medium text-[#fb5607] cursor-pointer tracking-[-0.01em]">Open in editor →</span>
      </div>

      <div className="bg-[#fafaf9] border border-[#e7e5e4] rounded-lg px-[14px] pt-[14px] pb-3 min-h-[96px]">
        <span className="text-[13.5px] italic text-[#9ca3af] leading-[1.65]">
          What's on your mind...
          <span className="inline-block w-[1.5px] h-[14px] bg-[#fb5607] ml-[2px] align-bottom animate-blink" />
        </span>
      </div>

      <div className="flex gap-[6px] mt-3">
        <span className="font-mono text-[10.5px] px-[9px] py-[3px] rounded-[5px] bg-[rgba(251,86,7,0.07)] text-[#c44200] border border-[rgba(251,86,7,0.18)]">#idea</span>
        <span className="font-mono text-[10.5px] px-[9px] py-[3px] rounded-[5px] bg-[rgba(251,86,7,0.07)] text-[#c44200] border border-[rgba(251,86,7,0.18)]">#work</span>
        <span className="font-mono text-[10.5px] px-[9px] py-[3px] rounded-[5px] bg-[rgba(251,86,7,0.07)] text-[#c44200] border border-[rgba(251,86,7,0.18)]">#personal</span>
      </div>
    </div>
  )
}
