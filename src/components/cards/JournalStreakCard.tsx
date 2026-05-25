import { useEffect, useRef } from 'react'

const startDay = 6
const totalDays = 30
const today = 18

const intensity: Record<number, number> = {
  1: 2, 2: 3, 3: 4, 4: 2, 5: 1, 7: 3,
  8: 4, 9: 3, 11: 2, 12: 4, 13: 3, 14: 4,
  15: 3, 16: 4, 17: 3, 18: 4,
}

function calCellClass(d: number) {
  if (d === today) return 'cal-today'
  const v = intensity[d]
  if (!v) return 'cal-none'
  return `cal-${v}`
}

export default function JournalStreakCard() {
  return (
    <div className="bg-white border border-[#e5e7eb] rounded-[12px] px-[22px] pt-[22px] pb-[20px]"
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.04)' }}>
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10.5px] font-medium text-[#9ca3af] uppercase tracking-[0.08em]">Journal Streak</span>
        <span className="text-[11.5px] font-medium text-[#fb5607] cursor-pointer tracking-[-0.01em]">Write today →</span>
      </div>

      <div className="flex items-end gap-5 mb-[18px]">
        <div>
          <div className="text-[36px] font-bold text-[#1c1c1c] tracking-[-0.04em] leading-none">14</div>
          <div className="font-mono text-[10.5px] text-[#9ca3af] mt-[3px]">day streak</div>
        </div>
        <div className="flex-1">
          <div className="font-mono text-[10px] text-[#9ca3af] mb-[3px]">This month</div>
          <div className="text-[18px] font-semibold text-[#78716c] tracking-[-0.02em]">18 entries</div>
        </div>
        <div className="text-[28px] leading-none mb-[2px]">🔥</div>
      </div>

      <div className="font-mono text-[9.5px] text-[#9ca3af] uppercase tracking-[0.06em] mb-[7px]">November 2025</div>

      <CalGrid />
    </div>
  )
}

function CalGrid() {
  const cells: React.ReactNode[] = []

  for (let i = 0; i < startDay; i++) {
    cells.push(<div key={`e-${i}`} className="aspect-square" />)
  }

  for (let d = 1; d <= totalDays; d++) {
    const cls = calCellClass(d)
    let className = 'aspect-square rounded-[5px] flex items-center justify-center font-mono text-[9px] cursor-pointer '
    if (cls === 'cal-today') {
      className += 'bg-[#fb5607] text-white font-medium'
    } else if (cls === 'cal-none') {
      className += 'bg-[#f5f5f4] text-[#a8a29e] border border-[#e7e5e4]'
    } else if (cls === 'cal-1') {
      className += 'bg-[rgba(59,130,246,0.12)] text-[rgba(59,130,246,0.7)]'
    } else if (cls === 'cal-2') {
      className += 'bg-[rgba(59,130,246,0.25)] text-[rgba(59,130,246,0.85)]'
    } else if (cls === 'cal-3') {
      className += 'bg-[rgba(59,130,246,0.45)] text-[#1d4ed8]'
    } else if (cls === 'cal-4') {
      className += 'bg-[rgba(59,130,246,0.65)] text-[#eff6ff]'
    }

    const extraStyle = cls === 'cal-today'
      ? { boxShadow: '0 2px 8px rgba(251,86,7,0.35)' }
      : {}

    cells.push(
      <div key={d} className={className} style={extraStyle}>
        {d}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-7 gap-1">
      {cells}
    </div>
  )
}
