const bookmarks = [
  {
    initial: 'N',
    bg: 'rgba(255,100,50,0.09)',
    color: '#e05a2b',
    title: 'How to build great design systems',
    url: 'notion.so · Design Systems',
    time: '2h ago',
  },
  {
    initial: 'L',
    bg: 'rgba(16,185,129,0.09)',
    color: '#059669',
    title: 'The unreasonable effectiveness of simple HTML',
    url: 'lobste.rs · Programming',
    time: 'Yesterday',
  },
  {
    initial: 'L',
    bg: 'rgba(59,130,246,0.09)',
    color: '#2563eb',
    title: "Linear's approach to product engineering",
    url: 'linear.app · Product',
    time: '2d ago',
  },
]

export default function BookmarksCard() {
  return (
    <div className="bg-white border border-[#e5e7eb] rounded-[12px] px-[22px] pt-[22px] pb-[20px]"
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.04)' }}>
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10.5px] font-medium text-[#9ca3af] uppercase tracking-[0.08em]">Recent Bookmarks</span>
        <span className="text-[11.5px] font-medium text-[#fb5607] cursor-pointer tracking-[-0.01em]">View all →</span>
      </div>

      {bookmarks.map((b, i) => (
        <div key={i} className={`flex items-center gap-[11px] py-[9px] rounded-[6px] ${
          i < bookmarks.length - 1 ? 'border-b border-[#f3f4f6]' : ''
        }`}>
          <div
            className="w-[30px] h-[30px] rounded-lg flex items-center justify-center text-[12px] font-semibold flex-shrink-0 border border-[#e5e7eb]"
            style={{ background: b.bg, color: b.color }}
          >
            {b.initial}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[12.5px] font-medium text-[#1c1c1c] truncate mb-[2px]">{b.title}</div>
            <div className="font-mono text-[10px] text-[#9ca3af] truncate">{b.url}</div>
          </div>
          <div className="font-mono text-[10px] text-[#9ca3af] flex-shrink-0">{b.time}</div>
        </div>
      ))}
    </div>
  )
}
