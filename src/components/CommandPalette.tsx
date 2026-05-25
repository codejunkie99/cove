import { useState, useEffect, useCallback } from 'react'

const rows = [
  { id: 0, section: 'Recent', icon: 'page', label: 'Design System Notes', right: { type: 'breadcrumb', text: 'Notes › Work' } },
  { id: 1, section: null, icon: 'chart', label: 'Design Tokens v3', right: { type: 'breadcrumb', text: 'Pages' } },
  { id: 2, section: null, icon: 'person', label: 'Brand Guidelines', right: { type: 'breadcrumb', text: 'Pages' } },
  { id: 3, section: 'Actions', icon: 'bookmark', label: 'New Journal Entry', right: { type: 'kbd', text: '↵ Enter' } },
  { id: 4, section: null, icon: 'plus', label: 'New Page', right: { type: 'kbd', text: '↵ Enter' } },
  { id: 5, section: null, icon: 'share', label: 'Switch to Dark Mode', right: { type: 'toggle' } },
]

function PageIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="1.5" y="1" width="11" height="1.5" rx="0.75" fill="#a8a29e" />
      <rect x="1.5" y="4.75" width="8" height="1.5" rx="0.75" fill="#a8a29e" />
      <rect x="1.5" y="8.5" width="9.5" height="1.5" rx="0.75" fill="#a8a29e" />
      <rect x="1.5" y="12.25" width="6.5" height="1.5" rx="0.75" fill="#a8a29e" />
    </svg>
  )
}

function ChartIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="1" y="1" width="12" height="12" rx="1.5" stroke="#a8a29e" strokeWidth="1.3" fill="none" />
      <path d="M3.5 10L5.5 5L7 8L8.5 6L10.5 10" stroke="#a8a29e" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}

function PersonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="7" cy="7" r="5.5" stroke="#a8a29e" strokeWidth="1.3" fill="none" />
      <path d="M4.5 9C5 7.5 6 6.5 7 6.5C8 6.5 9 7.5 9.5 9" stroke="#a8a29e" strokeWidth="1.1" strokeLinecap="round" fill="none" />
      <circle cx="7" cy="5" r="1" fill="#a8a29e" />
    </svg>
  )
}

function BookmarkPlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2.5 2.5C2.5 1.67157 3.17157 1 4 1H10C10.8284 1 11.5 1.67157 11.5 2.5V13L7 10.5L2.5 13V2.5Z"
        stroke="#a8a29e" strokeWidth="1.3" fill="none" />
      <path d="M5 5.5H9M7 4V7" stroke="#a8a29e" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  )
}

function PlusSquareIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="1" y="1" width="12" height="12" rx="2" stroke="#a8a29e" strokeWidth="1.3" fill="none" />
      <path d="M4.5 7H9.5M7 4.5V9.5" stroke="#a8a29e" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

function ShareIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 1.5C4.0 1.5 1.5 4.0 1.5 7C1.5 10.0 4.0 12.5 7 12.5"
        stroke="#a8a29e" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <path d="M9.5 4.5C11.2 5.2 12.5 6.9 12.5 9C12.5 10.2 12.0 11.3 11.2 12.1"
        stroke="#a8a29e" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <circle cx="9.5" cy="3" r="1.5" fill="#a8a29e" />
    </svg>
  )
}

const icons: Record<string, React.ReactNode> = {
  page: <PageIcon />,
  chart: <ChartIcon />,
  person: <PersonIcon />,
  bookmark: <BookmarkPlusIcon />,
  plus: <PlusSquareIcon />,
  share: <ShareIcon />,
}

interface Props {
  onClose: () => void
}

export default function CommandPalette({ onClose }: Props) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [darkMode, setDarkMode] = useState(false)

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIdx(i => (i + 1) % rows.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIdx(i => (i - 1 + rows.length) % rows.length)
    } else if (e.key === 'Escape') {
      onClose()
    }
  }, [onClose])

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center pt-[140px]"
      style={{ background: 'rgba(0,0,0,0.18)', backdropFilter: 'blur(1px)', WebkitBackdropFilter: 'blur(1px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="w-[580px] max-h-[520px] bg-white rounded-[12px] border border-[#e5e7eb] flex flex-col overflow-hidden animate-cmd-appear"
        style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.15), 0 8px 20px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.04)' }}
      >
        {/* Search Row */}
        <div className="h-[52px] flex items-center px-[18px] gap-3 flex-shrink-0">
          <div className="text-[#a8a29e] flex-shrink-0 flex items-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="6.5" cy="6.5" r="4.5" stroke="#a8a29e" strokeWidth="1.4" />
              <path d="M10.5 10.5L14 14" stroke="#a8a29e" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </div>
          <div className="flex-1 font-sans text-[16px] font-normal text-[#1c1c1c] tracking-[-0.015em] flex items-center leading-none">
            <span>design system</span>
            <span
              className="inline-block w-[1.5px] h-[17px] bg-[#fb5607] ml-[1px] animate-blink flex-shrink-0"
              style={{ verticalAlign: 'middle' }}
            />
          </div>
          <button
            onClick={onClose}
            className="font-mono text-[10px] text-[#78716c] bg-[#f5f5f4] border border-[#e7e5e4] rounded-[5px] px-2 py-[3px] flex-shrink-0 tracking-[0.02em] cursor-pointer hover:bg-[#e7e5e4] transition-colors"
          >
            ESC
          </button>
        </div>

        <div className="h-px bg-[#f3f4f6] flex-shrink-0" />

        {/* Results */}
        <div className="px-[6px] py-[6px] overflow-y-auto flex-1 scrollbar-hide">
          {rows.map((row, i) => {
            const isActive = activeIdx === i
            const showSection = row.section !== null
            return (
              <div key={row.id}>
                {showSection && (
                  <div className="font-mono text-[9px] font-medium text-[#a8a29e] uppercase tracking-[0.1em] px-[10px] pt-2 pb-[5px]">
                    {row.section}
                  </div>
                )}
                {!showSection && row.id === 3 && (
                  <div className="font-mono text-[9px] font-medium text-[#a8a29e] uppercase tracking-[0.1em] px-[10px] pt-3 pb-[5px]">
                    Actions
                  </div>
                )}
                <div
                  className={`flex items-center h-9 rounded-lg cursor-pointer px-[10px] border-l-2 transition-colors ${
                    isActive
                      ? 'bg-[#fafaf9] border-[#fb5607]'
                      : 'border-transparent hover:bg-[#fafaf9]'
                  }`}
                  onMouseEnter={() => setActiveIdx(i)}
                >
                  <div className="w-7 flex-shrink-0 flex items-center justify-start text-[14px] leading-none">
                    {icons[row.icon]}
                  </div>
                  <span
                    className={`flex-1 font-sans text-[13.5px] tracking-[-0.01em] truncate ${
                      isActive ? 'font-semibold text-[#1c1c1c]' : 'font-normal text-[#1c1c1c]'
                    } ${
                      row.id === 5 ? 'text-[#374151]' : ''
                    }`}
                  >
                    {row.label}
                  </span>

                  {row.right.type === 'breadcrumb' && (
                    <span className={`font-mono text-[10px] flex-shrink-0 tracking-[0.01em] whitespace-nowrap ${
                      isActive ? 'text-[rgba(251,86,7,0.6)]' : 'text-[#a8a29e]'
                    }`}>
                      {row.right.text}
                    </span>
                  )}

                  {row.right.type === 'kbd' && (
                    <div className="font-mono text-[10px] text-[#78716c] bg-[#f5f5f4] border border-[#e7e5e4] rounded-[5px] px-[7px] py-[2px] flex-shrink-0 tracking-[0.01em] flex items-center gap-[3px]">
                      <span>↵</span>
                      <span className="text-[9px] text-[#a8a29e]">Enter</span>
                    </div>
                  )}

                  {row.right.type === 'toggle' && (
                    <div className="flex-shrink-0 flex items-center">
                      <div
                        className={`w-[30px] h-[17px] rounded-[9px] relative cursor-pointer transition-colors border ${
                          darkMode
                            ? 'bg-[#fb5607] border-[#fb5607]'
                            : 'bg-[#e7e5e4] border-[#e7e5e4]'
                        }`}
                        onClick={(e) => { e.stopPropagation(); setDarkMode(v => !v) }}
                      >
                        <span
                          className="absolute top-[2px] left-[2px] w-[11px] h-[11px] bg-white rounded-full transition-transform"
                          style={{
                            transform: darkMode ? 'translateX(13px)' : 'translateX(0)',
                            boxShadow: '0 1px 2px rgba(0,0,0,0.15)',
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Footer */}
        <div className="h-8 border-t border-[#f3f4f6] flex items-center justify-between px-[14px] flex-shrink-0">
          <div className="font-mono text-[10px] text-[#9ca3af] tracking-[0.01em] flex items-center gap-[6px]">
            <span className="font-medium text-[#a8a29e]">↑↓</span>
            <span className="text-[#a8a29e]">navigate</span>
            <span className="text-[#d1d5db] mx-[2px]">·</span>
            <span className="font-medium text-[#a8a29e]">↵</span>
            <span className="text-[#a8a29e]">open</span>
            <span className="text-[#d1d5db] mx-[2px]">·</span>
            <span className="font-medium text-[#a8a29e]">ESC</span>
            <span className="text-[#a8a29e]">close</span>
          </div>
          <div className="font-mono text-[10px] text-[#a8a29e] tracking-[0.02em]">
            cove<span className="text-[#fb5607]">.</span>
          </div>
        </div>
      </div>
    </div>
  )
}
