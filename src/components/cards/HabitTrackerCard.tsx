const habits = [
  {
    name: 'Sleep 8h',
    dots: ['orange', 'orange', 'orange', 'orange', 'orange', 'none', 'today'],
  },
  {
    name: 'Exercise',
    dots: ['blue', 'none', 'blue', 'blue', 'none', 'blue', 'today'],
  },
  {
    name: 'Read',
    dots: ['blue', 'blue', 'blue', 'none', 'blue', 'blue', 'today'],
  },
  {
    name: 'Meditate',
    dots: ['orange', 'orange', 'none', 'orange', 'orange', 'none', 'today'],
  },
]

const dayLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

function dotClass(type: string) {
  if (type === 'orange') return 'bg-[#fb5607] border-[#fb5607]'
  if (type === 'blue') return 'bg-[#3b82f6] border-[#3b82f6]'
  if (type === 'today') return 'bg-[#f5f5f4] border-[#d1d5db] border-dashed'
  return 'bg-[#f5f5f4] border-[#e7e5e4]'
}

export default function HabitTrackerCard() {
  return (
    <div className="bg-white border border-[#e5e7eb] rounded-[12px] px-[22px] pt-[22px] pb-[20px]"
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.04)' }}>
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10.5px] font-medium text-[#9ca3af] uppercase tracking-[0.08em]">Habit Tracker</span>
        <span className="text-[11.5px] font-medium text-[#fb5607] cursor-pointer tracking-[-0.01em]">Edit habits</span>
      </div>

      {/* Day labels */}
      <div className="flex gap-[5px] mb-[7px] pl-[96px]">
        {dayLabels.map((d, i) => (
          <div key={i}
            className={`w-[22px] text-center font-mono text-[9px] ${
              i === 6 ? 'text-[#fb5607] font-medium' : 'text-[#9ca3af]'
            }`}>
            {d}
          </div>
        ))}
      </div>

      {habits.map((habit, hi) => (
        <div key={hi} className="flex items-center mb-2 last:mb-0">
          <span className="text-[12.5px] text-[#374151] w-[96px] flex-shrink-0">{habit.name}</span>
          <div className="flex gap-[5px]">
            {habit.dots.map((dot, di) => (
              <div
                key={di}
                className={`w-[22px] h-[22px] rounded-[6px] border flex-shrink-0 ${dotClass(dot)}`}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
