import TodayFocusCard from './cards/TodayFocusCard'
import QuickNoteCard from './cards/QuickNoteCard'
import HabitTrackerCard from './cards/HabitTrackerCard'
import BookmarksCard from './cards/BookmarksCard'
import JournalStreakCard from './cards/JournalStreakCard'
import WordsThisWeekCard from './cards/WordsThisWeekCard'

export default function MainContent() {
  return (
    <main className="flex-1 bg-white overflow-y-auto py-[44px] px-[56px] pb-[60px] scrollbar-thin">
      {/* Greeting */}
      <div className="mb-10">
        <div className="text-[58px] font-light text-[#a8a29e] tracking-[-0.03em] leading-none mb-2">
          09:41
        </div>
        <div className="text-[30px] font-semibold text-[#1c1c1c] tracking-[-0.025em] leading-[1.2] mb-2">
          Good morning.
        </div>
        <div className="font-mono text-[12px] text-[#a8a29e] tracking-[0.01em] flex items-center gap-2">
          Tuesday, November 18
          <span className="w-[3px] h-[3px] rounded-full bg-[#a8a29e] inline-block" />
          Clear skies in Bengaluru
          <span className="w-[3px] h-[3px] rounded-full bg-[#a8a29e] inline-block" />
          24°C
        </div>
      </div>

      {/* Widget Grid */}
      <div className="grid grid-cols-2 gap-[18px]">
        <TodayFocusCard />
        <QuickNoteCard />
        <HabitTrackerCard />
        <BookmarksCard />
        <JournalStreakCard />
        <WordsThisWeekCard />
      </div>
    </main>
  )
}
