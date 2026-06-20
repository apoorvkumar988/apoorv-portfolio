'use client'

import { useRef, useEffect } from 'react'

function VirtualTryOnVisual() {
  return (
    <svg viewBox="0 0 800 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      {/* Before */}
      <rect x="20" y="20" width="340" height="260" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="190" y="50" textAnchor="middle" fontSize="11" fill="var(--muted)" fontWeight="600">BEFORE: Static Product Page</text>
      <rect x="50" y="70" width="120" height="160" rx="8" fill="var(--border)" />
      <text x="110" y="155" textAnchor="middle" fontSize="10" fill="var(--muted)">Product Image</text>
      <rect x="190" y="70" width="140" height="16" rx="4" fill="var(--border)" />
      <rect x="190" y="96" width="100" height="12" rx="4" fill="var(--border)" opacity="0.6" />
      <rect x="190" y="120" width="80" height="24" rx="6" fill="var(--border)" />
      <text x="230" y="136" textAnchor="middle" fontSize="9" fill="var(--muted)">Add to Cart</text>
      <text x="190" y="180" fontSize="9" fill="var(--muted-light)">User can&apos;t visualize fit</text>

      {/* Arrow */}
      <path d="M380 150 L420 150" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#arrowhead)" />
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="var(--accent)" />
        </marker>
      </defs>

      {/* After */}
      <rect x="440" y="20" width="340" height="260" rx="12" fill="var(--accent-light)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="610" y="50" textAnchor="middle" fontSize="11" fill="var(--accent)" fontWeight="600">AFTER: Virtual Try-On</text>
      <rect x="470" y="70" width="120" height="160" rx="8" fill="var(--surface-elevated)" stroke="var(--accent)" strokeWidth="1" />
      <text x="530" y="140" textAnchor="middle" fontSize="9" fill="var(--accent)">User Avatar</text>
      <text x="530" y="155" textAnchor="middle" fontSize="9" fill="var(--accent)">+ Product</text>
      <circle cx="575" cy="75" r="6" fill="var(--accent)" opacity="0.3" />
      <text x="586" y="79" fontSize="7" fill="var(--accent)">AI</text>
      <rect x="610" y="70" width="140" height="16" rx="4" fill="var(--accent)" opacity="0.15" />
      <rect x="610" y="96" width="100" height="12" rx="4" fill="var(--accent)" opacity="0.1" />
      <rect x="610" y="120" width="80" height="24" rx="6" fill="var(--accent)" />
      <text x="650" y="136" textAnchor="middle" fontSize="9" fill="white">Try It On</text>
      <text x="610" y="175" fontSize="9" fill="var(--accent)">+30% conversion on</text>
      <text x="610" y="188" fontSize="9" fill="var(--accent)">tried-on users</text>
    </svg>
  )
}

function LookGenerationVisual() {
  const pathRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    if (!pathRef.current) return
    const length = pathRef.current.getTotalLength()
    pathRef.current.style.strokeDasharray = `${length}`
    pathRef.current.style.strokeDashoffset = `${length}`
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && pathRef.current) {
          pathRef.current.animate(
            [{ strokeDashoffset: `${length}` }, { strokeDashoffset: '0' }],
            { duration: 2000, fill: 'forwards', easing: 'ease-in-out' }
          )
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (pathRef.current) observer.observe(pathRef.current)
    return () => observer.disconnect()
  }, [])

  const stages = [
    { x: 30, label: 'Catalogue\n500K SKUs' },
    { x: 160, label: 'Gemini\nEmbeddings' },
    { x: 290, label: 'Brand/Category\nFilters' },
    { x: 420, label: 'Gemini 2.5\nFlash' },
    { x: 550, label: 'MMR\nDiversity' },
    { x: 680, label: 'VTO\nRender' },
  ]

  return (
    <svg viewBox="0 0 800 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <path
        ref={pathRef}
        d="M 70 100 L 730 100"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      {stages.map((stage, i) => (
        <g key={i}>
          <rect x={stage.x} y="60" width="100" height="80" rx="10" fill="var(--surface-elevated)" stroke="var(--accent)" strokeWidth="1" opacity={0.9} />
          <text x={stage.x + 50} y="100" textAnchor="middle" fontSize="9" fill="var(--foreground)" fontWeight="500">
            {stage.label.split('\n').map((line, li) => (
              <tspan key={li} x={stage.x + 50} dy={li === 0 ? '-0.3em' : '1.2em'}>{line}</tspan>
            ))}
          </text>
          {i < stages.length - 1 && (
            <polygon points={`${stage.x + 110},100 ${stage.x + 120},95 ${stage.x + 120},105`} fill="var(--accent)" />
          )}
        </g>
      ))}
      <rect x="250" y="160" width="300" height="28" rx="8" fill="var(--accent-light)" stroke="var(--accent)" strokeWidth="1" />
      <text x="400" y="178" textAnchor="middle" fontSize="9" fill="var(--accent)" fontWeight="500">5-Stage Deterministic Eval Pipeline</text>
    </svg>
  )
}

function PDPFeedVisual() {
  return (
    <svg viewBox="0 0 800 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      {/* Before */}
      <rect x="20" y="20" width="340" height="240" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="1.5" />
      <text x="190" y="48" textAnchor="middle" fontSize="11" fill="var(--muted)" fontWeight="600">BEFORE: 8 Static Widgets</text>
      {[0, 1, 2, 3].map((row) => (
        <g key={row}>
          {[0, 1, 2, 3].map((col) => (
            <rect key={col} x={45 + col * 75} y={65 + row * 48} width="65" height="38" rx="4" fill="var(--border)" opacity={0.6} />
          ))}
        </g>
      ))}
      {/* Arrow */}
      <path d="M380 140 L420 140" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#arrowhead2)" />
      <defs>
        <marker id="arrowhead2" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="var(--accent)" />
        </marker>
      </defs>
      {/* After */}
      <rect x="440" y="20" width="340" height="240" rx="12" fill="var(--accent-light)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="610" y="48" textAnchor="middle" fontSize="11" fill="var(--accent)" fontWeight="600">AFTER: Infinite Ranked Feed</text>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="470" y={62 + i * 38} width="280" height="30" rx="6"
            fill={i < 4 ? 'var(--surface-elevated)' : 'var(--surface-elevated)'}
            stroke="var(--accent)" strokeWidth="0.5" opacity={1 - i * 0.12} />
          <circle cx="490" cy={77 + i * 38} r="8" fill="var(--accent)" opacity={0.15} />
          <rect x="506" y={71 + i * 38} width="80" height="6" rx="2" fill="var(--accent)" opacity={0.2} />
          <rect x="506" y={81 + i * 38} width="50" height="5" rx="2" fill="var(--border)" />
          <text x="730" y={80 + i * 38} textAnchor="end" fontSize="8" fill="var(--accent)" fontWeight="500">
            {['RPI: High', 'RPI: Med', 'RPI: High', 'Strategy', '...'][i]}
          </text>
        </g>
      ))}
      <text x="610" y="258" textAnchor="middle" fontSize="8" fill="var(--accent)" opacity="0.6">scroll for more...</text>
    </svg>
  )
}

function HomepageBanditVisual() {
  return (
    <svg viewBox="0 0 800 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <text x="400" y="30" textAnchor="middle" fontSize="12" fill="var(--foreground)" fontWeight="600">Thompson-Sampling Contextual Bandit</text>
      {/* Widget slots */}
      {['Banner', 'Trending', 'New In', 'Deals', 'Luxury', 'For You'].map((label, i) => {
        const x = 60 + (i % 3) * 240
        const y = 60 + Math.floor(i / 3) * 110
        const score = [0.82, 0.74, 0.68, 0.71, 0.55, 0.78][i]
        return (
          <g key={label}>
            <rect x={x} y={y} width="200" height="80" rx="10" fill="var(--surface-elevated)" stroke="var(--accent)" strokeWidth="1" />
            <text x={x + 15} y={y + 25} fontSize="11" fill="var(--foreground)" fontWeight="500">{label}</text>
            <rect x={x + 15} y={y + 40} width={score * 150} height="8" rx="4" fill="var(--accent)" opacity={0.3 + score * 0.5} />
            <text x={x + 15 + score * 150 + 8} y={y + 48} fontSize="9" fill="var(--muted)">{(score * 100).toFixed(0)}%</text>
            <text x={x + 185} y={y + 25} textAnchor="end" fontSize="8" fill="var(--muted)">#{i + 1}</text>
            <text x={x + 15} y={y + 68} fontSize="8" fill="var(--muted-light)">
              {['Exploit', 'Exploit', 'Explore', 'Exploit', 'Explore', 'Exploit'][i]}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

function ThailandLaunchVisual() {
  const milestones = [
    { label: 'User Research', period: 'Q3 2021' },
    { label: 'MVP Build', period: 'Q4 2021' },
    { label: 'Market Launch', period: 'Q1 2022' },
    { label: 'Finance Journey', period: 'Q2 2022' },
    { label: 'Scale & Optimise', period: 'Q3-Q4 2022' },
  ]
  return (
    <svg viewBox="0 0 800 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <line x1="60" y1="80" x2="740" y2="80" stroke="var(--accent)" strokeWidth="2" />
      {milestones.map((m, i) => {
        const x = 80 + i * 160
        return (
          <g key={i}>
            <circle cx={x} cy={80} r="8" fill="var(--accent)" />
            <circle cx={x} cy={80} r="4" fill="var(--surface-elevated)" />
            <text x={x} y={60} textAnchor="middle" fontSize="10" fill="var(--foreground)" fontWeight="500">{m.label}</text>
            <text x={x} y={110} textAnchor="middle" fontSize="9" fill="var(--muted)">{m.period}</text>
          </g>
        )
      })}
    </svg>
  )
}

function FintechVisual() {
  const nodes = [
    { label: 'Pricing', angle: 0 },
    { label: 'Risk', angle: 60 },
    { label: 'Partners', angle: 120 },
    { label: 'Conversion', angle: 180 },
    { label: 'Volume', angle: 240 },
    { label: 'Data', angle: 300 },
  ]
  const cx = 400, cy = 130, r = 100
  return (
    <svg viewBox="0 0 800 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <text x="400" y="25" textAnchor="middle" fontSize="12" fill="var(--foreground)" fontWeight="600">Risk-Pricing Flywheel</text>
      {nodes.map((node, i) => {
        const x = cx + r * Math.cos((node.angle - 90) * Math.PI / 180)
        const y = cy + r * Math.sin((node.angle - 90) * Math.PI / 180)
        const nextNode = nodes[(i + 1) % nodes.length]
        const nx = cx + r * Math.cos((nextNode.angle - 90) * Math.PI / 180)
        const ny = cy + r * Math.sin((nextNode.angle - 90) * Math.PI / 180)
        return (
          <g key={node.label}>
            <line x1={x} y1={y} x2={nx} y2={ny} stroke="var(--accent)" strokeWidth="1.5" opacity="0.3" />
            <circle cx={x} cy={y} r="30" fill="var(--surface-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="9" fill="var(--foreground)" fontWeight="500">{node.label}</text>
          </g>
        )
      })}
      <circle cx={cx} cy={cy} r="20" fill="var(--accent)" opacity="0.1" />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="8" fill="var(--accent)" fontWeight="600">P&L</text>
    </svg>
  )
}

function CRMVisual() {
  const channels = [
    { label: 'LINE', angle: 0 },
    { label: 'Push', angle: 72 },
    { label: 'Email', angle: 144 },
    { label: 'AI Calling', angle: 216 },
    { label: 'Chatbot', angle: 288 },
  ]
  const cx = 400, cy = 130, r = 95
  return (
    <svg viewBox="0 0 800 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <text x="400" y="20" textAnchor="middle" fontSize="12" fill="var(--foreground)" fontWeight="600">Channel Orchestration</text>
      <circle cx={cx} cy={cy} r="36" fill="var(--accent)" opacity="0.1" stroke="var(--accent)" strokeWidth="1.5" />
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize="10" fill="var(--accent)" fontWeight="600">CRM</text>
      <text x={cx} y={cy + 10} textAnchor="middle" fontSize="8" fill="var(--accent)">Hub</text>
      {channels.map((ch) => {
        const x = cx + r * Math.cos((ch.angle - 90) * Math.PI / 180)
        const y = cy + r * Math.sin((ch.angle - 90) * Math.PI / 180)
        return (
          <g key={ch.label}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="var(--accent)" strokeWidth="1" strokeDasharray="4 3" opacity="0.4" />
            <circle cx={x} cy={y} r="28" fill="var(--surface-elevated)" stroke="var(--accent)" strokeWidth="1" />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="9" fill="var(--foreground)" fontWeight="500">{ch.label}</text>
          </g>
        )
      })}
    </svg>
  )
}

const visuals: Record<string, () => React.JSX.Element> = {
  'virtual-try-on': VirtualTryOnVisual,
  'look-generation': LookGenerationVisual,
  'pdp-feed': PDPFeedVisual,
  'homepage-bandit': HomepageBanditVisual,
  'cars24-thailand': ThailandLaunchVisual,
  'cars24-fintech': FintechVisual,
  'cars24-crm': CRMVisual,
}

export default function ProjectVisual({ projectId }: { projectId: string }) {
  const Visual = visuals[projectId]
  if (!Visual) return null

  return (
    <div className="my-12 p-4 md:p-8 rounded-2xl bg-surface-elevated border border-border overflow-x-auto">
      <Visual />
    </div>
  )
}
