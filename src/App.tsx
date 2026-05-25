import { useState } from 'react'
import Titlebar from './components/Titlebar'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import CommandPalette from './components/CommandPalette'

export default function App() {
  const [cmdOpen, setCmdOpen] = useState(true)

  return (
    <div className="flex flex-col w-[1728px] h-[1117px] relative bg-white font-sans">
      {/* Dimmed layer when command palette is open */}
      <div className={cmdOpen ? 'brightness-[0.94]' : ''}>
        <Titlebar />
        <div className="flex flex-1 overflow-hidden" style={{ height: 'calc(1117px - 40px)' }}>
          <Sidebar />
          <MainContent />
        </div>
      </div>

      {/* FAB */}
      <button
        className="fixed bottom-7 right-9 bg-[#fb5607] text-white border-none rounded-[50px] px-5 h-[42px] text-[13.5px] font-medium font-sans cursor-pointer flex items-center gap-[7px] z-50 tracking-[-0.01em]"
        style={{
          boxShadow: '0 4px 14px rgba(251,86,7,0.38), 0 1px 3px rgba(0,0,0,0.15)',
          filter: cmdOpen ? 'brightness(0.94)' : 'none',
        }}
      >
        <span className="text-[20px] font-light leading-none mt-[-1px]">+</span>
        New Block
      </button>

      {/* Command Palette */}
      {cmdOpen && (
        <CommandPalette onClose={() => setCmdOpen(false)} />
      )}
    </div>
  )
}
