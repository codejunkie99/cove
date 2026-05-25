import { useEffect, useRef } from 'react'
import * as d3 from 'd3'

const chartData = [
  { day: 'Mon', words: 520, today: false },
  { day: 'Tue', words: 340, today: false },
  { day: 'Wed', words: 720, today: false },
  { day: 'Thu', words: 280, today: false },
  { day: 'Fri', words: 610, today: false },
  { day: 'Sat', words: 0,   today: false },
  { day: 'Sun', words: 770, today: true  },
]

export default function WordsThisWeekCard() {
  const chartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!chartRef.current) return
    const container = chartRef.current
    container.innerHTML = ''

    const cw = container.parentElement ? container.parentElement.offsetWidth - 44 : 400
    const ch = 88
    const mTop = 4, mBot = 20
    const ih = ch - mTop - mBot

    const svg = d3.select(container)
      .append('svg')
      .attr('width', cw)
      .attr('height', ch)

    const g = svg.append('g').attr('transform', `translate(0,${mTop})`)

    const x = d3.scaleBand()
      .domain(chartData.map(d => d.day))
      .range([0, cw])
      .padding(0.38)

    const y = d3.scaleLinear()
      .domain([0, (d3.max(chartData, d => d.words) ?? 0) * 1.12])
      .range([ih, 0])

    g.selectAll<SVGRectElement, typeof chartData[0]>('rect')
      .data(chartData)
      .enter()
      .append('rect')
      .attr('x', d => x(d.day) ?? 0)
      .attr('y', d => d.words === 0 ? ih - 3 : y(d.words))
      .attr('width', x.bandwidth())
      .attr('height', d => d.words === 0 ? 3 : ih - y(d.words))
      .attr('rx', 4)
      .attr('fill', d => d.today ? '#fb5607' : '#e7e5e4')

    g.selectAll<SVGTextElement, typeof chartData[0]>('.lbl')
      .data(chartData)
      .enter()
      .append('text')
      .attr('x', d => (x(d.day) ?? 0) + x.bandwidth() / 2)
      .attr('y', ih + 14)
      .attr('text-anchor', 'middle')
      .attr('font-family', 'DM Mono, monospace')
      .attr('font-size', '9')
      .attr('fill', d => d.today ? '#fb5607' : '#a8a29e')
      .text(d => d.day)
  }, [])

  return (
    <div className="bg-white border border-[#e5e7eb] rounded-[12px] px-[22px] pt-[22px] pb-[20px]"
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.04)' }}>
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10.5px] font-medium text-[#9ca3af] uppercase tracking-[0.08em]">Words This Week</span>
        <span className="text-[11.5px] font-medium text-[#fb5607] cursor-pointer tracking-[-0.01em]">All writing →</span>
      </div>

      <div className="text-[28px] font-bold text-[#1c1c1c] tracking-[-0.03em] mb-[3px]">3,240</div>
      <div className="font-mono text-[10.5px] text-[#9ca3af] mb-[18px]">words written &nbsp;·&nbsp; +18% vs last week</div>

      <div ref={chartRef} />
    </div>
  )
}
