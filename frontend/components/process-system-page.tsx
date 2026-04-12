"use client"

import {
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import {
  Activity,
  AlertTriangle,
  BrainCircuit,
  Cpu,
  HardDrive,
  Link2,
  Network,
  RadioTower,
  RefreshCw,
  TimerReset,
  Workflow,
} from "lucide-react"
import {
  normalizeProcessStageId,
  type ProcessGraphEdge,
  type ProcessGraphNode,
  type ProcessViewMode,
  useProcessFlowData,
} from "@/hooks/use-process-flow-data"

const GRAPH_WIDTH = 1380
const GRAPH_HEIGHT = 520
const NODE_WIDTH = 164
const NODE_HEIGHT = 74

const STAGE_TO_NODE_CARD: Record<string, string> = {
  queue: "queue", detection: "detection", browser: "browser",
  download: "download", ai: "ai", subtitle: "subtitle",
  tts: "tts", dubbing: "dubbing", output: "output",
}

// ── Design tokens matching the HTML ──
const C = {
  bg: '#00020e', panel: 'rgba(0,4,24,0.92)', border: 'rgba(0,180,255,0.18)',
  cyan: '#00e5ff', purple: '#7b2fff', pink: '#e7127e', green: '#00ff87',
  yellow: '#ffd43b', red: '#ff4060', orange: '#ff6b00', teal: '#20c997', blue: '#4c6ef5',
  text: 'rgba(180,220,255,0.88)', dim: 'rgba(80,140,255,0.38)',
}

function formatPercent(value: unknown) {
  const num = Number(value)
  return Number.isFinite(num) ? `${Math.round(num)}%` : "—"
}
function formatValue(value: unknown, suffix = "") {
  if (value === null || value === undefined || value === "") return "—"
  return `${value}${suffix}`
}

// ── Sparkline ──
function MetricSparkline({ samples, keyName, color }: {
  samples: Array<{ ts: number; cpu: number; ram: number; gpu: number }>
  keyName: "cpu" | "ram" | "gpu"
  color: string
}) {
  if (!samples.length) return (
    <div style={{ height:'56px', display:'flex', alignItems:'center', justifyContent:'center', borderRadius:'6px', border:'1px solid rgba(0,80,180,0.2)', fontSize:'9px', color:'rgba(0,180,255,0.3)' }}>
      No live signal
    </div>
  )
  const values = samples.map(s => s[keyName])
  const max = Math.max(100, ...values), min = Math.min(...values, 0)
  const points = values.map((v, i) => {
    const x = values.length === 1 ? 0 : (i / (values.length - 1)) * 100
    const y = max === min ? 50 : 100 - ((v - min) / (max - min)) * 100
    return `${x},${y}`
  }).join(" ")
  return (
    <div style={{ height:'56px', borderRadius:'6px', border:'1px solid rgba(0,80,180,0.18)', background:'rgba(0,5,28,0.7)', padding:'4px 8px' }}>
      <svg viewBox="0 0 100 100" style={{ width:'100%', height:'100%' }} preserveAspectRatio="none">
        <defs>
          <linearGradient id={`spark-${keyName}`} x1="0%" x2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.12" />
            <stop offset="100%" stopColor={color} stopOpacity="0.4" />
          </linearGradient>
        </defs>
        <polyline fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" points={points} />
        <polyline fill={`url(#spark-${keyName})`} stroke="none" points={`0,100 ${points} 100,100`} />
      </svg>
    </div>
  )
}

// ── Edge Layer ──
function EdgeLayer({ nodes, edges }: { nodes: ProcessGraphNode[]; edges: ProcessGraphEdge[] }) {
  const nodeMap = new Map(nodes.map(n => [n.id, n]))
  return (
    <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%', overflow:'visible' }}>
      <defs>
        <linearGradient id="edge-idle" x1="0%" x2="100%">
          <stop offset="0%" stopColor="rgba(0,180,255,0.14)" />
          <stop offset="100%" stopColor="rgba(80,130,255,0.1)" />
        </linearGradient>
        <linearGradient id="edge-active" x1="0%" x2="100%">
          <stop offset="0%" stopColor="rgba(0,229,255,0.95)" />
          <stop offset="100%" stopColor="rgba(123,47,255,0.8)" />
        </linearGradient>
        <filter id="edge-glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      {edges.map(edge => {
        const source = nodeMap.get(edge.source), target = nodeMap.get(edge.target)
        if (!source || !target) return null
        const sx = source.x + NODE_WIDTH, sy = source.y + NODE_HEIGHT / 2
        const tx = target.x, ty = target.y + NODE_HEIGHT / 2
        const cx = Math.max(84, (tx - sx) * 0.45)
        const path = `M ${sx} ${sy} C ${sx + cx} ${sy}, ${tx - cx} ${ty}, ${tx} ${ty}`
        return (
          <path
            key={edge.id}
            d={path}
            fill="none"
            stroke={edge.active ? "url(#edge-active)" : "url(#edge-idle)"}
            strokeWidth={edge.active ? 2.5 : 1.2}
            strokeDasharray={edge.active ? "8 10" : edge.custom ? "5 7" : undefined}
            filter={edge.active ? "url(#edge-glow)" : undefined}
            style={edge.active ? { animation: 'dashmove 6s linear infinite' } : undefined}
          />
        )
      })}
    </svg>
  )
}

// ── Panel section title ──
export function ProcessSystemPage() {
  const [viewMode, setViewMode] = useState<ProcessViewMode>("flow")
  const [interactionMode, setInteractionMode] = useState<"live" | "edit">("live")
  const [selectedNodeId, setSelectedNodeId] = useState<string>("api")
  const [leftTab, setLeftTab] = useState<"log" | "terminal" | "stats">("log")
  const [bootVisible, setBootVisible] = useState(true)
  const [bootProgress, setBootProgress] = useState(0)
  const [linkToolArmed, setLinkToolArmed] = useState(false)
  const [linkSourceId, setLinkSourceId] = useState<string>("")
  const [clock, setClock] = useState("")
  const [viewport, setViewport] = useState({ x: 28, y: 26, scale: 0.86 })
  const [cursor, setCursor] = useState({ x: -100, y: -100, ix: -100, iy: -100 })

  const stageRef = useRef<HTMLDivElement>(null)
  const dragStateRef = useRef<
    | { type: "pan"; startX: number; startY: number; originX: number; originY: number }
    | { type: "node"; nodeId: string; startX: number; startY: number; originX: number; originY: number }
    | null
  >(null)

  const {
    isConnected, stats, systemStatus, systemSummary, communitySyncStatus,
    nodes, edges, activeTasks, recentEvents, pipelineStages,
    subsystemStatuses, health, diagnostics, storage, metricHistory,
    moveNode, resetGraphLayout, addCustomLink, removeCustomLink, customLinks,
    snapshotLoading, snapshotError, refreshState, refreshSnapshot,
  } = useProcessFlowData(viewMode)

  // ── Clock ──
  useEffect(() => {
    const t = setInterval(() => setClock(new Date().toLocaleTimeString('en-GB', { hour12: false })), 1000)
    setClock(new Date().toLocaleTimeString('en-GB', { hour12: false }))
    return () => clearInterval(t)
  }, [])

  // ── Boot ──
  useEffect(() => {
    const t = setInterval(() => {
      setBootProgress(prev => {
        const next = Math.min(100, prev + 8)
        if (next >= 100) { setTimeout(() => setBootVisible(false), 280); clearInterval(t) }
        return next
      })
    }, 90)
    return () => clearInterval(t)
  }, [])

  // ── Custom cursor ──
  useEffect(() => {
    let raf = 0
    const onMove = (e: MouseEvent) => {
      const x = e.clientX, y = e.clientY
      setCursor(prev => ({ ...prev, x, y }))
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        setCursor(prev => ({ ...prev, ix: prev.ix + (x - prev.ix) * 0.24, iy: prev.iy + (y - prev.iy) * 0.24 }))
      })
    }
    window.addEventListener("mousemove", onMove)
    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", onMove) }
  }, [])

  // ── Drag ──
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const drag = dragStateRef.current
      if (!drag) return
      if (drag.type === "pan") {
        setViewport(prev => ({ ...prev, x: drag.originX + (e.clientX - drag.startX), y: drag.originY + (e.clientY - drag.startY) }))
        return
      }
      moveNode(drag.nodeId, { x: drag.originX + (e.clientX - drag.startX) / viewport.scale, y: drag.originY + (e.clientY - drag.startY) / viewport.scale })
    }
    const onPointerUp = () => { dragStateRef.current = null }
    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", onPointerUp)
    return () => { window.removeEventListener("pointermove", onPointerMove); window.removeEventListener("pointerup", onPointerUp) }
  }, [moveNode, viewport.scale])

  const selectedNode = useMemo(() => nodes.find(n => n.id === selectedNodeId) || nodes[0] || null, [nodes, selectedNodeId])
  const alertEvents = useMemo(() => recentEvents.filter(e => /WARN|ERROR/i.test(String(e.level || ""))).slice(0, 6), [recentEvents])
  const nodeMap = useMemo(() => new Map(nodes.map(n => [n.id, n])), [nodes])

  const onManualRefresh = async () => { await Promise.all([refreshState(), refreshSnapshot()]) }
  const toggleCustomLink = (source: string, target: string) => {
    const id = `custom:${source}->${target}`
    if (customLinks.some(e => e.id === id)) removeCustomLink(id)
    else addCustomLink(source, target)
  }
  const onNodeSelect = (nodeId: string) => {
    setSelectedNodeId(nodeId)
    if (interactionMode !== "edit" || !linkToolArmed) return
    if (!linkSourceId) { setLinkSourceId(nodeId); return }
    if (linkSourceId === nodeId) { setLinkSourceId(""); return }
    toggleCustomLink(linkSourceId, nodeId)
    setLinkSourceId("")
  }

  const handleGraphWheel = (e: ReactWheelEvent<HTMLDivElement>) => {
    e.preventDefault()
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    const px = e.clientX - rect.left, py = e.clientY - rect.top
    setViewport(prev => {
      const nextScale = Math.min(1.65, Math.max(0.62, prev.scale + (e.deltaY < 0 ? 0.08 : -0.08)))
      const gx = (px - prev.x) / prev.scale, gy = (py - prev.y) / prev.scale
      return { scale: nextScale, x: px - gx * nextScale, y: py - gy * nextScale }
    })
  }

  const beginPan = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return
    dragStateRef.current = { type:"pan", startX:e.clientX, startY:e.clientY, originX:viewport.x, originY:viewport.y }
  }

  const beginNodeDrag = (e: ReactPointerEvent<HTMLButtonElement>, node: ProcessGraphNode) => {
    if (interactionMode !== "edit") return
    e.stopPropagation()
    dragStateRef.current = { type:"node", nodeId:node.id, startX:e.clientX, startY:e.clientY, originX:node.x, originY:node.y }
  }

  const signalStrength = Math.max(0, 100 - Number(health?.latency_p95_ms || 0) / 4)
  const networkMetrics = [
    ["Latency P95", formatValue(health?.latency_p95_ms, " ms"), C.cyan],
    ["Queue",       formatValue(systemSummary?.queue_depth),    C.text],
    ["Workers",     formatValue(systemSummary?.workers_online), C.text],
    ["Disk Free",   formatValue(health?.disk_free_gb, " GB"),   C.green],
    ["TTS Engine",  health?.active_tts_engine || "—",           C.purple],
    ["Peers",       formatValue(health?.peers_registered ?? communitySyncStatus?.peers_registered), C.cyan],
  ] as const

  const mapCities = ["NEW YORK","LONDON","TOKYO","SINGAPORE","SYDNEY","DUBAI","SAO PAULO","TORONTO","PARIS","BERLIN","MUMBAI","SEOUL","MOSCOW","ISTANBUL","DHAKA"]
  const mapPoints = mapCities.map((city, i) => ({
    city,
    latency: Math.max(8, Math.round((Number(health?.latency_p95_ms || 12) + i * 3) % 92)),
    color: [C.cyan, C.green, C.purple, C.yellow, C.pink, C.teal, C.blue, C.red, C.orange, C.cyan, C.green, C.purple, C.yellow, C.pink, C.teal][i],
  }))

  const mediaAssets = activeTasks
    .filter(t => ["download","subtitle","tts","dubbing","output"].includes(normalizeProcessStageId(t as unknown as Record<string, unknown>)))
    .slice(0, 6)

  const selectedNodeLinks = edges.filter(e => e.source === selectedNode?.id || e.target === selectedNode?.id)
  const terminalLines = recentEvents.slice(0, 8).map((event, i) => ({
    id: `${event.time}-${i}`,
    prompt: i % 2 === 0 ? "nexus@cygnova:~$" : "signal@mesh:~$",
    body: event.msg,
    color: /error/i.test(String(event.level || "")) ? C.red : /warn/i.test(String(event.level || "")) ? C.yellow : C.green,
  }))

  const toastEvents = recentEvents.filter(e => /warn|error|fail/i.test(`${e.level||""} ${e.msg||""}`)).slice(0, 3)

  // ────────────────────────────────────────────────
  // RENDER
  // ────────────────────────────────────────────────
  return (
    <div style={{
      position:'relative', height:'calc(100vh - 108px)', overflow:'hidden',
      borderRadius:'26px', border:'1px solid rgba(0,180,255,0.1)',
      background: C.bg, color: C.text,
      fontFamily: "'Share Tech Mono', monospace",
      cursor: 'none',
    }}>
      {/* ── Keyframes ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Share+Tech+Mono&family=Rajdhani:wght@300;400;500;600;700&display=swap');
        @keyframes dashmove { to { stroke-dashoffset: -54; } }
        @keyframes hudPulse { 0%,100%{opacity:.42;transform:scale(1)} 50%{opacity:1;transform:scale(1.08)} }
        @keyframes nodePing { 0%,100%{box-shadow:0 0 0 0 rgba(0,229,255,.48)} 50%{box-shadow:0 0 0 10px rgba(0,229,255,0)} }
        @keyframes scanline { from{background-position:0 0} to{background-position:0 120px} }
        @keyframes btp { 0%{letter-spacing:14px;text-shadow:0 0 40px #00e5ff,0 0 80px #005eff} 100%{letter-spacing:18px;text-shadow:0 0 65px #00e5ff,0 0 140px #005eff} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
        @keyframes hdb { 0%,100%{opacity:1} 50%{opacity:.12} }
        @keyframes fi { to{opacity:1} }
        ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-thumb{background:rgba(0,120,255,0.25);border-radius:2px} ::-webkit-scrollbar-track{background:transparent}
      `}</style>

      {/* ── Boot overlay ── */}
      {bootVisible && (
        <div style={{
          position:'absolute', inset:0, zIndex:120,
          display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'20px',
          background:'radial-gradient(circle at center,#04122e 0%,#020a1d 48%,#00020f 100%)',
        }}>
          <div style={{ fontFamily:'Orbitron, monospace', fontSize:'46px', fontWeight:900, letterSpacing:'0.35em', color:C.cyan, textShadow:`0 0 40px ${C.cyan}`, animation:'btp 3s ease-in-out infinite alternate' }}>
            CYGNOVA
          </div>
          <div style={{ fontFamily:'Orbitron, monospace', fontSize:'10px', letterSpacing:'0.4em', textTransform:'uppercase', color:'rgba(0,200,255,0.55)' }}>
            Nexus Process Boot Sequence
          </div>
          <div style={{ width:'420px', maxWidth:'78vw' }}>
            <div style={{ marginBottom:'8px', display:'flex', justifyContent:'space-between', fontSize:'10px', color:'rgba(0,220,255,0.7)', fontFamily:'Orbitron, monospace' }}>
              <span>Initializing realtime mesh</span>
              <span>{bootProgress}%</span>
            </div>
            <div style={{ height:'3px', background:'rgba(0,40,90,0.8)', borderRadius:'2px', overflow:'hidden' }}>
              <div style={{ height:'100%', width:`${bootProgress}%`, background:'linear-gradient(90deg,#002aff,#0090ff,#00e5ff,#00ff87)', transition:'width 0.15s', boxShadow:`0 0 14px ${C.cyan}` }} />
            </div>
          </div>
        </div>
      )}

      {/* ── Custom cursor ── */}
      <div style={{ position:'fixed', zIndex:160, pointerEvents:'none', width:'20px', height:'20px', marginLeft:'-10px', marginTop:'-10px', borderRadius:'50%', border:`1.5px solid ${C.cyan}`, left:cursor.ix, top:cursor.iy, boxShadow:`0 0 18px rgba(0,229,255,.35)`, mixBlendMode:'screen' }} />
      <div style={{ position:'fixed', zIndex:161, pointerEvents:'none', width:'4px', height:'4px', marginLeft:'-2px', marginTop:'-2px', borderRadius:'50%', background:C.cyan, left:cursor.x, top:cursor.y, boxShadow:`0 0 10px ${C.cyan}` }} />

      {/* ── Background ── */}
      <div style={{ position:'absolute', inset:0, background:`radial-gradient(circle at 20% 0%,rgba(0,229,255,0.14),transparent 20%),radial-gradient(circle at 85% 0%,rgba(123,47,255,0.16),transparent 22%),linear-gradient(180deg,#020617 0%,#020817 42%,#01030c 100%)` }} />
      <div style={{ position:'absolute', inset:0, opacity:.2, backgroundImage:'linear-gradient(rgba(0,180,255,0.08) 1px,transparent 1px),linear-gradient(90deg,rgba(0,180,255,0.08) 1px,transparent 1px)', backgroundSize:'24px 24px' }} />
      <div style={{ position:'absolute', inset:0, pointerEvents:'none', zIndex:2, opacity:.2, backgroundImage:'repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,.24) 3px,rgba(0,0,0,.24) 4px)', animation:'scanline 20s linear infinite' }} />

      {/* ── Toast events ── */}
      {toastEvents.length > 0 && (
        <div style={{ position:'absolute', top:'70px', right:'285px', zIndex:900, display:'flex', flexDirection:'column', gap:'8px', pointerEvents:'none' }}>
          {toastEvents.map((ev, i) => (
            <div key={i} style={{ background:'rgba(0,3,22,0.92)', border:`1px solid ${C.red}44`, borderRadius:'8px', padding:'12px 16px', fontSize:'11px', maxWidth:'260px', boxShadow:'0 4px 25px rgba(0,0,0,.8)', fontFamily:'Rajdhani, sans-serif', backdropFilter:'blur(10px)', animation:'fi .35s ease forwards' }}>
              <div style={{ fontFamily:'Orbitron, monospace', fontSize:'10px', letterSpacing:'1px', marginBottom:'4px', textTransform:'uppercase', color:C.yellow }}>
                <AlertTriangle size={10} style={{ display:'inline', marginRight:'4px' }} />
                {ev.level || 'WARNING'}
              </div>
              <div style={{ color:'rgba(180,220,255,0.8)', fontSize:'10px' }}>{ev.msg}</div>
            </div>
          ))}
        </div>
      )}

      {/* ── Grid layout ── */}
      <div style={{
        position:'relative', zIndex:10, display:'grid', height:'100%',
        gridTemplateColumns:'260px minmax(0,1fr) 260px',
        gridTemplateRows:'58px minmax(0,1fr) 220px',
      }}>

        {/* ════ HEADER ════ */}
        <div style={{ gridColumn:'1/-1', display:'flex', alignItems:'center', gap:'7px', borderBottom:`1px solid ${C.border}`, background:'rgba(0,1,16,0.99)', padding:'0 14px', position:'relative', flexShrink:0, boxShadow:'0 2px 40px rgba(0,0,0,.9)', zIndex:100 }}>
          <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'1px', background:'linear-gradient(90deg,transparent,#00e5ff30,#7b2fff28,#ff6b0018,#00e5ff30,transparent)', pointerEvents:'none' }} />

          {/* Logo */}
          <div style={{ fontFamily:'Orbitron, monospace', fontSize:'16px', fontWeight:900, letterSpacing:'4px', color:C.cyan, textShadow:`0 0 20px rgba(0,229,255,0.7)`, flexShrink:0 }}>
            CYGNOVA<span style={{ fontSize:'8px', color:C.pink, verticalAlign:'super', letterSpacing:'1.5px', marginLeft:'2px' }}>FLOW</span>
          </div>
          <div style={{ width:'1px', height:'30px', background:'rgba(0,80,180,0.2)', margin:'0 5px', flexShrink:0 }} />

          {/* Mode buttons */}
          {([['overview','🌍 MAP'],['flow','⚛ NETWORK'],['media','📦 MEDIA']] as [ProcessViewMode, string][]).map(([m, label]) => {
            const active = viewMode === m
            const colors: Record<string, { border:string; color:string; bg:string; glow:string }> = {
              overview: { border:`${C.orange}88`, color:C.orange, bg:`rgba(255,107,0,0.12)`, glow:`rgba(255,100,0,0.25)` },
              flow:     { border:`${C.cyan}88`,   color:C.cyan,   bg:'rgba(0,180,255,0.14)', glow:'rgba(0,180,255,0.25)' },
              media:    { border:`${C.purple}88`, color:'#c084fc', bg:'rgba(123,47,255,0.15)', glow:'rgba(123,47,255,0.35)' },
            }
            const cs = colors[m]
            return (
              <button key={m} onClick={() => setViewMode(m)} style={{
                display:'flex', alignItems:'center', gap:'5px', padding:'6px 14px', borderRadius:'4px',
                fontFamily:'Orbitron, monospace', fontSize:'9px', fontWeight:700, letterSpacing:'2px', textTransform:'uppercase',
                cursor:'pointer', transition:'all .3s', flexShrink:0, border:`1px solid ${active ? cs.border : 'rgba(0,200,255,0.2)'}`,
                background: active ? cs.bg : 'transparent',
                color: active ? cs.color : 'rgba(0,200,255,0.5)',
                boxShadow: active ? `0 0 16px ${cs.glow}` : 'none',
              }}>{label}</button>
            )
          })}
          <div style={{ width:'1px', height:'30px', background:'rgba(0,80,180,0.2)', margin:'0 5px', flexShrink:0 }} />

          {/* Status pill */}
          <div style={{ display:'flex', alignItems:'center', gap:'5px', padding:'3px 9px', borderRadius:'20px', fontFamily:'Rajdhani, sans-serif', fontSize:'10px', fontWeight:600, letterSpacing:'.8px', whiteSpace:'nowrap', flexShrink:0, background: isConnected ? 'rgba(0,255,120,0.06)':'rgba(255,0,40,0.05)', border:`1px solid ${isConnected ? 'rgba(0,255,135,0.32)':'rgba(255,50,80,0.35)'}`, color: isConnected ? C.green : C.red }}>
            <div style={{ width:'5px', height:'5px', borderRadius:'50%', background: isConnected ? C.green : C.red, boxShadow:`0 0 6px ${isConnected ? C.green : C.red}`, animation:'hdb 1.2s ease-in-out infinite' }} />
            {isConnected ? 'SYS LIVE' : 'LINK LOST'}
          </div>

          {/* Summary metrics */}
          <div style={{ width:'1px', height:'30px', background:'rgba(0,80,180,0.2)', margin:'0 5px', flexShrink:0 }} />
          {[
            { label:'TASKS',   value: String(activeTasks.length) },
            { label:'CPU',     value: formatPercent(health?.cpu_percent ?? stats?.cpu) },
            { label:'LATENCY', value: formatValue(health?.latency_p95_ms,' ms') },
            { label:'STORAGE', value: formatValue(health?.storage_total_human) },
          ].map(m => (
            <div key={m.label} style={{ display:'flex', flexDirection:'column', alignItems:'center', minWidth:'50px', flexShrink:0 }}>
              <div style={{ fontSize:'7px', color:'rgba(0,180,255,0.6)', letterSpacing:'1px', textTransform:'uppercase', marginBottom:'2px' }}>{m.label}</div>
              <div style={{ fontFamily:'Orbitron, monospace', fontSize:'11px', fontWeight:700, color:C.cyan }}>{m.value}</div>
            </div>
          ))}

          <div style={{ flex:1 }} />

          {/* Clock & controls */}
          <div style={{ fontFamily:'Orbitron, monospace', fontSize:'11px', color:'rgba(0,180,255,0.5)', flexShrink:0 }}>{clock}</div>
          <div style={{ width:'1px', height:'30px', background:'rgba(0,80,180,0.2)', margin:'0 5px', flexShrink:0 }} />
          {[
            { label:'EDIT', active: interactionMode==='edit', onClick:()=>setInteractionMode(m=>m==='edit'?'live':'edit'), color:C.yellow },
            { label:'LINK', active: linkToolArmed, onClick:()=>setLinkToolArmed(v=>!v), color:C.purple },
            { label:'RESET', active:false, onClick:resetGraphLayout, color:C.teal },
            { label:'⟳ SYNC', active:false, onClick:onManualRefresh, color:C.cyan },
          ].map(btn => (
            <button key={btn.label} onClick={btn.onClick} style={{
              padding:'5px 10px', fontFamily:'Rajdhani, sans-serif', fontSize:'10px', fontWeight:700, letterSpacing:'1px',
              borderRadius:'4px', cursor:'pointer', transition:'all .2s', textTransform:'uppercase', marginLeft:'4px',
              background: btn.active ? `${btn.color}22` : 'rgba(0,20,60,0.6)',
              color: btn.active ? btn.color : 'rgba(0,180,255,0.5)',
              border: `1px solid ${btn.active ? btn.color + '55' : 'rgba(0,80,180,0.2)'}` as string,
            }}>{btn.label}</button>
          ))}
        </div>

        {/* ════ LEFT PANEL ════ */}
        <div style={{ background:C.panel, borderRight:`1px solid ${C.border}`, display:'flex', flexDirection:'column', overflow:'hidden', zIndex:2 }}>
          <SectionTitle>◈ NEXUS INTELLIGENCE</SectionTitle>

          {/* Tabs */}
          <div style={{ display:'flex', borderBottom:'1px solid rgba(0,80,180,0.12)', flexShrink:0 }}>
            {(['log','terminal','stats'] as const).map(tab => (
              <button key={tab} onClick={() => setLeftTab(tab)} style={{
                flex:1, padding:'8px 0', fontFamily:'Rajdhani, sans-serif', fontSize:'10px', fontWeight:600,
                letterSpacing:'.8px', textTransform:'uppercase', textAlign:'center', cursor:'pointer', transition:'all .2s',
                background:'transparent', border:'none', borderBottom:`2px solid ${leftTab===tab ? C.cyan : 'transparent'}`,
                color: leftTab===tab ? C.cyan : 'rgba(100,150,255,0.4)', marginBottom:'-1px',
              }}>{tab}</button>
            ))}
          </div>

          {/* Tab: LOG */}
          {leftTab === 'log' && (
            <div style={{ flex:1, overflowY:'auto', padding:'8px' }}>
              {recentEvents.slice(0, 20).map((ev, i) => {
                const color = /error/i.test(String(ev.level||'')) ? C.red : /warn/i.test(String(ev.level||'')) ? C.yellow : /info/i.test(String(ev.level||'')) ? C.blue : C.teal
                return (
                  <div key={i} style={{ fontSize:'9.5px', padding:'6px 8px 6px 10px', marginBottom:'4px', borderRadius:'3px', background:'rgba(0,8,38,0.72)', lineHeight:1.5, borderLeft:`2px solid ${color}`, animation:'fi .4s forwards' }}>
                    <span style={{ color:'rgba(80,130,255,0.3)', fontSize:'7.5px', display:'block', marginBottom:'2px' }}>{ev.time || 'now'}</span>
                    {ev.msg}
                  </div>
                )
              })}
              {!recentEvents.length && (
                <div style={{ padding:'12px', fontSize:'9px', color:'rgba(0,180,255,0.3)', textAlign:'center' }}>Awaiting events...</div>
              )}
            </div>
          )}

          {/* Tab: TERMINAL */}
          {leftTab === 'terminal' && (
            <div style={{ flex:1, overflowY:'auto', padding:'10px', fontSize:'10px', lineHeight:1.7, color:'rgba(0,255,120,0.8)' }}>
              {terminalLines.map(l => (
                <div key={l.id} style={{ wordBreak:'break-all', color:l.color }}>{l.prompt} {l.body}</div>
              ))}
              {!terminalLines.length && (
                <>
                  <div style={{ color:'rgba(0,200,255,0.65)' }}>nexus@cygnova:~$ nexus --status</div>
                  <div>● {nodes.length} neural nodes · {edges.length} edges active</div>
                  <div>● Backend {isConnected ? 'connected' : 'simulated'}</div>
                  <div style={{ color:'rgba(0,200,255,0.65)' }}>nexus@cygnova:~$ <span style={{ display:'inline-block', width:'6px', height:'12px', background:'rgba(0,255,120,0.8)', animation:'pulse .8s step-end infinite', verticalAlign:'middle' }} /></div>
                </>
              )}
            </div>
          )}

          {/* Tab: STATS */}
          {leftTab === 'stats' && (
            <div style={{ flex:1, overflowY:'auto', padding:'8px' }}>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'6px', marginBottom:'8px' }}>
                {[
                  { label:'ACTIVE',  value: activeTasks.length,           color:C.green },
                  { label:'QUEUED',  value: systemSummary?.queue_depth||0, color:C.yellow },
                  { label:'WORKERS', value: systemSummary?.workers_online||0, color:C.cyan },
                  { label:'ERRORS',  value: alertEvents.length,             color:C.red },
                ].map(s => (
                  <div key={s.label} style={{ background:'rgba(0,6,32,0.9)', border:'1px solid rgba(0,80,180,0.18)', borderRadius:'5px', padding:'8px 10px', textAlign:'center' }}>
                    <div style={{ fontSize:'8px', color:'rgba(120,170,255,0.42)', textTransform:'uppercase', letterSpacing:'1.5px', marginBottom:'3px' }}>{s.label}</div>
                    <div style={{ fontSize:'16px', color:s.color, fontWeight:700, fontFamily:'Orbitron, monospace', lineHeight:1 }}>{s.value}</div>
                  </div>
                ))}
              </div>
              <MetricSparkline samples={metricHistory} keyName="cpu" color={C.blue} />
              <div style={{ height:'6px' }} />
              <MetricSparkline samples={metricHistory} keyName="gpu" color={C.purple} />
              <div style={{ height:'6px' }} />
              <MetricSparkline samples={metricHistory} keyName="ram" color={C.green} />
            </div>
          )}
        </div>

        {/* ════ MAIN GRAPH CANVAS ════ */}
        <div
          ref={stageRef}
          onWheel={handleGraphWheel}
          onPointerDown={beginPan}
          style={{ position:'relative', overflow:'hidden', background:C.bg, cursor: interactionMode==='edit' ? 'crosshair':'grab' }}
        >
          {/* Phase bar */}
          <div style={{ position:'absolute', top:0, left:0, right:0, height:'4px', display:'flex', zIndex:5, pointerEvents:'none' }}>
            {['#ff4060','#4c6ef5','#2ec27e','#20c997','#ffd43b','#e7127e','#c084fc','#00e5ff'].map((color, i) => (
              <div key={i} style={{ flex:1, opacity:.15, background:color }} />
            ))}
          </div>
          {/* Corner decorations */}
          {[{top:'8px',left:'8px',borderTop:`1.5px solid ${C.cyan}`,borderLeft:`1.5px solid ${C.cyan}`},{top:'8px',right:'8px',borderTop:`1.5px solid ${C.cyan}`,borderRight:`1.5px solid ${C.cyan}`},{bottom:'8px',left:'8px',borderBottom:`1.5px solid ${C.cyan}`,borderLeft:`1.5px solid ${C.cyan}`},{bottom:'8px',right:'8px',borderBottom:`1.5px solid ${C.cyan}`,borderRight:`1.5px solid ${C.cyan}`}].map((s,i) => (
            <div key={i} style={{ position:'absolute', width:'18px', height:'18px', opacity:.38, pointerEvents:'none', zIndex:4, ...s }} />
          ))}
          {/* Mode label */}
          <div style={{ position:'absolute', top:'15px', left:'50%', transform:'translateX(-50%)', fontFamily:'Orbitron, monospace', fontSize:'9px', letterSpacing:'4px', textTransform:'uppercase', color:'rgba(0,220,255,0.45)', pointerEvents:'none', zIndex:10, textShadow:'0 0 10px rgba(0,200,255,0.3)' }}>
            {viewMode === 'flow' ? 'NETWORK MODE' : viewMode === 'overview' ? 'MAP MODE' : 'MEDIA VAULT'}
          </div>

          {/* Background grid + gradient */}
          <div style={{ position:'absolute', inset:0, backgroundImage:'linear-gradient(rgba(0,100,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,100,255,0.04) 1px,transparent 1px)', backgroundSize:'40px 40px' }} />
          <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse at 50% 50%,rgba(0,100,255,0.04),transparent 65%)' }} />

          {/* Graph */}
          <div style={{ position:'absolute', transform:`translate(${viewport.x}px,${viewport.y}px) scale(${viewport.scale})`, transformOrigin:'0 0', width:GRAPH_WIDTH, height:GRAPH_HEIGHT }}>
            <EdgeLayer nodes={nodes} edges={[...edges, ...customLinks] as ProcessGraphEdge[]} />
            {nodes.map(node => (
              <button
                key={node.id}
                onPointerDown={e => beginNodeDrag(e, node)}
                onClick={() => onNodeSelect(node.id)}
                style={{
                  position:'absolute', left:node.x, top:node.y, width:NODE_WIDTH, height:NODE_HEIGHT,
                  background: node.id === selectedNodeId ? 'rgba(0,12,48,0.95)' : 'rgba(0,5,28,0.85)',
                  border: `1px solid ${node.status === 'active' ? 'rgba(0,200,255,0.45)' : node.status === 'warning' ? 'rgba(255,212,59,0.45)' : node.status === 'offline' ? 'rgba(255,64,96,0.45)' : 'rgba(0,60,150,0.3)'}`,
                  borderRadius:'10px', cursor:'pointer', transition:'all .3s', padding:'12px',
                  boxShadow: node.status === 'active' ? '0 0 20px rgba(0,180,255,0.15) inset, 0 0 0 0 rgba(0,229,255,.48)' : 'none',
                  animation: node.status === 'active' ? 'nodePing 2.5s ease-in-out infinite' : 'none',
                  backdropFilter:'blur(12px)',
                  display:'flex', flexDirection:'column', gap:'6px', alignItems:'flex-start', textAlign:'left',
                }}
              >
                <div style={{ display:'flex', alignItems:'center', gap:'8px', width:'100%' }}>
                  <div style={{ width:'9px', height:'9px', borderRadius:'50%', flexShrink:0, background: node.status==='active'?C.green:node.status==='warning'?C.yellow:node.status==='offline'?C.red:'rgba(0,180,255,0.4)', boxShadow: node.status==='active'?`0 0 8px ${C.green}`:'' }} />
                  <span style={{ fontFamily:'Orbitron, monospace', fontSize:'9px', letterSpacing:'1px', textTransform:'uppercase', color: node.id===selectedNodeId?C.cyan:'rgba(180,220,255,0.88)', flex:1 }}>{node.label}</span>
                  {linkToolArmed && linkSourceId === node.id && <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:C.pink, boxShadow:`0 0 8px ${C.pink}`, animation:'pulse 1s infinite' }} />}
                </div>
                {node.detail && <div style={{ fontSize:'9px', color:'rgba(120,160,255,0.55)', lineHeight:1.4 }}>{node.detail}</div>}
                {typeof (node as any).progress === 'number' && (
                  <div style={{ width:'100%', height:'2px', background:'rgba(0,20,60,0.9)', borderRadius:'1px', overflow:'hidden' }}>
                    <div style={{ height:'100%', width:`${(node as any).progress}%`, background:`linear-gradient(90deg,${C.blue},${C.cyan})`, borderRadius:'1px', transition:'width .8s ease' }} />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* HUD */}
          <div style={{ position:'absolute', top:'15px', right:'15px', zIndex:10, pointerEvents:'none' }}>
            <div style={{ background:'rgba(0,3,20,0.85)', border:`1px solid rgba(0,180,255,0.25)`, borderRadius:'6px', padding:'10px 14px', backdropFilter:'blur(16px)', minWidth:'160px', boxShadow:'0 10px 30px rgba(0,0,0,.5)', marginBottom:'8px' }}>
              <div style={{ fontFamily:'Orbitron, monospace', fontSize:'8px', letterSpacing:'2px', color:'rgba(0,180,255,0.55)', marginBottom:'9px', textTransform:'uppercase' }}>◈ SYSTEM LOAD</div>
              {[
                { label:'CPU', value: Math.round(Number(health?.cpu_percent||0)), bar:'linear-gradient(90deg,#4c6ef5,#00e5ff)' },
                { label:'GPU', value: Math.round(Number(health?.gpu_percent||0)), bar:'linear-gradient(90deg,#7b2fff,#e7127e)' },
                { label:'RAM', value: Math.round(Number(health?.ram_percent||0)), bar:'linear-gradient(90deg,#00ff87,#00e5ff)' },
              ].map(m => (
                <div key={m.label} style={{ display:'flex', alignItems:'center', marginBottom:'5px' }}>
                  <span style={{ fontSize:'9px', color:'rgba(120,160,255,0.55)', minWidth:'28px' }}>{m.label}</span>
                  <div style={{ flex:1, height:'3px', background:'rgba(0,20,60,0.8)', borderRadius:'2px', margin:'0 8px', overflow:'hidden' }}>
                    <div style={{ height:'100%', width:`${m.value}%`, background:m.bar, borderRadius:'2px', transition:'width .8s' }} />
                  </div>
                  <span style={{ fontFamily:'Orbitron, monospace', fontSize:'10px', color:C.cyan, minWidth:'32px', textAlign:'right' }}>{m.value}%</span>
                </div>
              ))}
            </div>
            {/* Selected node card */}
            {selectedNode && (
              <div style={{ background:'rgba(0,3,20,0.85)', border:`1px solid rgba(0,180,255,0.25)`, borderRadius:'6px', padding:'10px 14px', backdropFilter:'blur(16px)', minWidth:'160px', boxShadow:'0 10px 30px rgba(0,0,0,.5)' }}>
                <div style={{ fontFamily:'Orbitron, monospace', fontSize:'8px', letterSpacing:'2px', color:'rgba(0,180,255,0.55)', marginBottom:'8px', textTransform:'uppercase' }}>◈ FOCUSED NODE</div>
                <div style={{ fontFamily:'Orbitron, monospace', fontSize:'11px', fontWeight:700, color:C.cyan, marginBottom:'4px' }}>{selectedNode.label}</div>
                <div style={{ fontSize:'9px', color:'rgba(120,160,255,0.6)', marginBottom:'6px' }}>{selectedNode.detail || 'No detail'}</div>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:'9px' }}>
                  <span style={{ color:'rgba(100,150,255,0.5)' }}>Connections</span>
                  <span style={{ fontFamily:'Orbitron, monospace', color:C.cyan }}>{selectedNodeLinks.length}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ════ RIGHT PANEL ════ */}
        <div style={{ background:C.panel, borderLeft:`1px solid ${C.border}`, display:'flex', flexDirection:'column', overflow:'hidden', zIndex:2 }}>
          <SectionTitle accent="linear-gradient(180deg,#00e5ff,#e7127e)">
            ◈ {viewMode === 'overview' ? 'GLOBAL NODES' : viewMode === 'media' ? 'ASSET VAULT' : 'PIPELINE & METRICS'}
          </SectionTitle>

          {/* OVERVIEW */}
          {viewMode === 'overview' && (
            <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
              <div style={{ padding:'10px 14px 12px', borderBottom:'1px solid rgba(0,60,150,0.1)', flexShrink:0 }}>
                <div style={{ fontSize:'9px', letterSpacing:'2px', textTransform:'uppercase', color:'rgba(0,160,255,.55)', marginBottom:'8px', display:'flex', justifyContent:'space-between' }}>
                  <span>SIGNAL GRAPH</span>
                  <span style={{ fontFamily:'Orbitron, monospace', color:C.cyan }}>{formatValue(health?.latency_p95_ms,' ms')}</span>
                </div>
                <MetricSparkline samples={metricHistory} keyName="cpu" color={C.cyan} />
              </div>
              <div style={{ padding:'10px 14px 12px', borderBottom:'1px solid rgba(0,60,150,0.1)', flexShrink:0 }}>
                <div style={{ fontSize:'9px', letterSpacing:'2px', textTransform:'uppercase', color:'rgba(0,160,255,.55)', marginBottom:'8px', display:'flex', justifyContent:'space-between' }}>
                  <span>DATA TERRAIN</span><span style={{ color:C.green }}>LIVE</span>
                </div>
                <div style={{ height:'100px', background:'rgba(0,5,25,0.6)', border:'1px solid rgba(0,60,150,0.15)', borderRadius:'5px', display:'flex', alignItems:'flex-end', padding:'6px', gap:'3px' }}>
                  {metricHistory.slice(-12).map((s, i) => (
                    <div key={i} style={{ flex:1, background:`linear-gradient(to top,${C.cyan}70,${C.purple}70)`, borderRadius:'2px 2px 0 0', height:`${Math.max(8,Math.round(s.cpu))}%`, transition:'height 1s ease' }} />
                  ))}
                </div>
              </div>
              <SectionTitle size="sm">◈ GLOBAL NODES</SectionTitle>
              <div style={{ flex:1, overflowY:'auto', padding:'10px 12px' }}>
                {mapPoints.slice(0,8).map(n => (
                  <div key={n.city} style={{ display:'flex', alignItems:'center', gap:'8px', padding:'8px 10px', marginBottom:'5px', background:'rgba(0,5,28,0.8)', border:`1px solid ${n.color}22`, borderRadius:'6px', transition:'all .3s' }}>
                    <div style={{ width:'9px', height:'9px', borderRadius:'50%', background:n.color, boxShadow:`0 0 6px ${n.color}`, flexShrink:0 }} />
                    <span style={{ fontFamily:'Orbitron, monospace', fontSize:'9px', letterSpacing:'1px', textTransform:'uppercase', flex:1, color:n.color }}>{n.city}</span>
                    <span style={{ fontFamily:'Orbitron, monospace', fontSize:'9px', color:C.cyan }}>{n.latency}ms</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FLOW */}
          {viewMode === 'flow' && (
            <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
              <SectionTitle size="sm">◈ PIPELINE STAGES</SectionTitle>
              <div style={{ padding:'10px', borderBottom:'1px solid rgba(0,60,150,0.1)', overflowY:'auto', maxHeight:'260px' }}>
                {pipelineStages.map(stage => (
                  <div key={stage.id} style={{ display:'flex', alignItems:'center', gap:'8px', padding:'8px 10px', marginBottom:'5px', background:'rgba(0,5,28,0.8)', border:`1px solid ${stage.active?'rgba(0,200,255,0.4)':'rgba(0,60,150,0.15)'}`, borderRadius:'5px', transition:'all .3s', boxShadow: stage.active?'0 0 15px rgba(0,150,255,0.1) inset':'' }}>
                    <div style={{ width:'7px', height:'7px', borderRadius:'50%', background: stage.active?C.cyan:'rgba(0,100,200,0.4)', boxShadow: stage.active?`0 0 8px ${C.cyan}`:'', flexShrink:0 }} />
                    <span style={{ fontFamily:'Orbitron, monospace', fontSize:'9px', letterSpacing:'1px', textTransform:'uppercase', flex:1, color: stage.active?C.cyan:'rgba(100,150,255,0.5)' }}>{stage.label}</span>
                    <span style={{ fontFamily:'Orbitron, monospace', fontSize:'10px', color: stage.active?C.cyan:'rgba(0,150,255,0.4)' }}>{stage.task_count}</span>
                  </div>
                ))}
                {!pipelineStages.length && (
                  <div style={{ padding:'12px', fontSize:'9px', color:'rgba(0,180,255,0.3)', textAlign:'center' }}>No pipeline data</div>
                )}
              </div>
              <SectionTitle size="sm">◈ LIVE API METRICS</SectionTitle>
              <div style={{ flex:1, overflowY:'auto', padding:'10px' }}>
                {networkMetrics.map(([label, value, color]) => (
                  <div key={label} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'7px 10px', background:'rgba(0,6,30,0.8)', borderRadius:'5px', marginBottom:'5px', border:'1px solid rgba(0,60,160,0.15)' }}>
                    <span style={{ fontSize:'9px', color:'rgba(120,170,255,0.5)', letterSpacing:'.8px' }}>{label}</span>
                    <span style={{ fontFamily:'Orbitron, monospace', fontSize:'11px', color, fontWeight:700 }}>{value}</span>
                  </div>
                ))}
                {/* Selected node detail */}
                <div style={{ background:'rgba(0,6,30,0.8)', borderRadius:'5px', marginBottom:'5px', border:'1px solid rgba(0,60,160,0.15)', padding:'10px' }}>
                  <div style={{ fontSize:'8px', color:'rgba(0,160,255,0.55)', textTransform:'uppercase', letterSpacing:'1px', marginBottom:'6px' }}>Focused Node</div>
                  <div style={{ fontFamily:'Orbitron, monospace', fontSize:'13px', fontWeight:700, color:C.text }}>{selectedNode?.label || '—'}</div>
                  <div style={{ marginTop:'4px', fontSize:'10px', color:'rgba(120,160,255,0.55)' }}>{selectedNode?.detail || 'No live node detail'}</div>
                  <div style={{ marginTop:'8px', display:'flex', justifyContent:'space-between', fontSize:'10px' }}>
                    <span style={{ color:'rgba(100,150,255,0.5)' }}>Connections</span>
                    <span style={{ fontFamily:'Orbitron, monospace', color:C.cyan }}>{selectedNodeLinks.length}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MEDIA */}
          {viewMode === 'media' && (
            <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
              <div style={{ padding:'8px 14px', borderBottom:'1px solid rgba(0,60,150,0.1)', fontSize:'9px', letterSpacing:'2px', textTransform:'uppercase', color:'rgba(0,180,255,0.55)', display:'flex', justifyContent:'space-between' }}>
                <span>ASSET COUNT</span>
                <span style={{ fontFamily:'Orbitron, monospace', color:C.cyan }}>{mediaAssets.length}</span>
              </div>
              <div style={{ flex:1, overflowY:'auto', padding:'10px', display:'grid', gridTemplateColumns:'1fr', gap:'10px' }}>
                {(mediaAssets.length ? mediaAssets : []).map((task: any) => (
                  <div key={task.task_id} style={{ display:'grid', gridTemplateColumns:'80px 1fr', gap:'10px', background:'rgba(0,6,32,0.88)', border:'1px solid rgba(0,120,255,0.18)', borderRadius:'10px', overflow:'hidden', cursor:'pointer', height:'80px', transition:'all .2s' }}>
                    <div style={{ background:'radial-gradient(circle at center,rgba(0,229,255,0.12),transparent 52%),rgba(2,6,23,0.95)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'22px' }}>📦</div>
                    <div style={{ padding:'8px 8px 8px 0', display:'flex', flexDirection:'column', justifyContent:'space-between' }}>
                      <div style={{ fontSize:'10px', fontFamily:'Orbitron, monospace', color:'rgba(180,220,255,0.95)', lineHeight:1.3 }}>{task.title}</div>
                      <div>
                        <div style={{ fontSize:'9px', color:'rgba(125,175,255,0.65)', textTransform:'uppercase', letterSpacing:'1px' }}>{task.mode}</div>
                        <div style={{ display:'inline-flex', alignItems:'center', gap:'5px', marginTop:'4px', padding:'2px 7px', borderRadius:'12px', background:'rgba(123,47,255,0.15)', color:'#d8b4fe', fontSize:'8px', textTransform:'uppercase', letterSpacing:'1px', border:'1px solid rgba(123,47,255,0.4)' }}>{task.stage_label}</div>
                      </div>
                    </div>
                  </div>
                ))}
                {!mediaAssets.length && (
                  <div style={{ padding:'16px', textAlign:'center', fontSize:'10px', color:'rgba(0,180,255,0.3)', border:'1px solid rgba(0,80,180,0.15)', borderRadius:'8px' }}>
                    Media vault empty. Live dubbing or download চললে populate হবে।
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ════ BOTTOM ROW ════ */}
        <div style={{ gridColumn:'1/-1', display:'grid', gridTemplateColumns:'260px minmax(0,1fr) 260px', borderTop:`1px solid ${C.border}`, background:C.panel }}>
          {/* Alerts */}
          <div style={{ borderRight:`1px solid ${C.border}`, overflow:'hidden', display:'flex', flexDirection:'column' }}>
            <SectionTitle>◈ ALERTS</SectionTitle>
            <div style={{ flex:1, overflowY:'auto', padding:'8px' }}>
              {alertEvents.map((ev, i) => (
                <div key={i} style={{ fontSize:'9px', padding:'5px 8px 5px 10px', marginBottom:'3px', borderRadius:'3px', background:'rgba(255,64,96,0.05)', borderLeft:`2px solid ${C.red}`, lineHeight:1.5 }}>
                  <span style={{ color:'rgba(255,64,96,0.5)', fontSize:'7.5px', display:'block', marginBottom:'1px' }}>{ev.time}</span>
                  {ev.msg}
                </div>
              ))}
              {!alertEvents.length && <div style={{ padding:'10px', fontSize:'9px', color:'rgba(0,180,255,0.3)', textAlign:'center' }}>No alerts</div>}
            </div>
          </div>

          {/* Task timeline */}
          <div style={{ overflow:'hidden', display:'flex', flexDirection:'column' }}>
            <div style={{ padding:'10px 14px', borderBottom:'1px solid rgba(0,80,180,0.12)', display:'flex', justifyContent:'space-between', alignItems:'center', flexShrink:0 }}>
              <div>
                <div style={{ fontFamily:'Orbitron, monospace', fontSize:'9px', letterSpacing:'3px', textTransform:'uppercase', color:'rgba(0,200,255,0.5)' }}>Task Timeline</div>
                <div style={{ marginTop:'3px', fontSize:'11px', color:'rgba(150,180,255,0.7)', fontFamily:'Rajdhani, sans-serif' }}>Live queue, stage progression, recent activity.</div>
              </div>
              <div style={{ display:'flex', gap:'6px', fontSize:'10px' }}>
                {[
                  `Integration ${systemSummary ? 'live':'pending'}`,
                  `Storage ${formatValue(storage?.total_human)}`,
                  `Snapshot ${snapshotLoading?'syncing':'ready'}`,
                ].map((t,i) => (
                  <span key={i} style={{ padding:'3px 10px', borderRadius:'20px', border:'1px solid rgba(0,80,180,0.3)', color:'rgba(150,200,255,0.7)', fontFamily:'Rajdhani, sans-serif', fontSize:'10px' }}>{t}</span>
                ))}
              </div>
            </div>
            <div style={{ flex:1, overflowY:'auto', padding:'8px 10px', display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'8px', alignContent:'start' }}>
              {activeTasks.slice(0, 8).map((task: any) => (
                <div key={task.task_id} style={{ borderRadius:'12px', border:'1px solid rgba(0,80,180,0.2)', background:'rgba(0,5,30,0.9)', padding:'10px', backdropFilter:'blur(8px)' }}>
                  <div style={{ fontFamily:'Orbitron, monospace', fontSize:'10px', color:C.text, marginBottom:'4px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{task.title}</div>
                  <div style={{ fontSize:'9px', color:'rgba(100,150,255,0.5)', marginBottom:'8px' }}>{task.mode} · {task.status}</div>
                  <div style={{ height:'3px', background:'rgba(0,20,60,0.9)', borderRadius:'2px', overflow:'hidden', marginBottom:'6px' }}>
                    <div style={{ height:'100%', width:`${Math.max(3,Number(task.pipeline_percent||task.progress||0))}%`, background:`linear-gradient(90deg,${C.blue},${C.cyan})`, borderRadius:'2px', transition:'width .8s' }} />
                  </div>
                  <div style={{ display:'flex', justifyContent:'space-between', fontSize:'9px' }}>
                    <span style={{ color:'rgba(100,140,255,0.4)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', maxWidth:'70%' }}>{task.pipeline_detail||'Awaiting'}</span>
                    <span style={{ fontFamily:'Orbitron, monospace', color:C.cyan }}>{Math.round(Number(task.pipeline_percent||task.progress||0))}%</span>
                  </div>
                </div>
              ))}
              {!activeTasks.length && (
                <div style={{ gridColumn:'1/-1', textAlign:'center', padding:'20px', fontSize:'10px', color:'rgba(0,180,255,0.3)', border:'1px dashed rgba(0,80,180,0.2)', borderRadius:'12px', fontFamily:'Rajdhani, sans-serif' }}>
                  No active tasks. Queue, dubbing, subtitle, and download activity will appear here.
                </div>
              )}
            </div>
          </div>

          {/* Diagnostics */}
          <div style={{ borderLeft:`1px solid ${C.border}`, overflow:'hidden', display:'flex', flexDirection:'column' }}>
            <SectionTitle accent="linear-gradient(180deg,#e7127e,#ffd43b)">◈ DIAGNOSTICS</SectionTitle>
            <div style={{ flex:1, overflowY:'auto', padding:'8px 12px' }}>
              {(diagnostics || []).slice(0, 8).map((d: any, i: number) => (
                <div key={i} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'5px 8px', marginBottom:'4px', background:'rgba(0,5,28,0.7)', borderRadius:'4px', border:'1px solid rgba(0,60,150,0.15)' }}>
                  <span style={{ fontSize:'9px', color:'rgba(120,170,255,0.55)' }}>{d.label || d.name}</span>
                  <span style={{ fontFamily:'Orbitron, monospace', fontSize:'9px', color: d.ok ? C.green : C.red }}>{d.ok ? '✓ OK' : '✗ FAIL'}</span>
                </div>
              ))}
              {!(diagnostics||[]).length && (
                <>
                  <div style={{ display:'flex', justifyContent:'space-between', padding:'5px 8px', marginBottom:'4px', background:'rgba(0,5,28,0.7)', borderRadius:'4px', border:'1px solid rgba(0,60,150,0.15)' }}>
                    <span style={{ fontSize:'9px', color:'rgba(120,170,255,0.55)' }}>API Connection</span>
                    <span style={{ fontFamily:'Orbitron, monospace', fontSize:'9px', color: isConnected?C.green:C.red }}>{isConnected?'✓ OK':'✗ FAIL'}</span>
                  </div>
                  <div style={{ display:'flex', justifyContent:'space-between', padding:'5px 8px', marginBottom:'4px', background:'rgba(0,5,28,0.7)', borderRadius:'4px', border:'1px solid rgba(0,60,150,0.15)' }}>
                    <span style={{ fontSize:'9px', color:'rgba(120,170,255,0.55)' }}>Snapshot</span>
                    <span style={{ fontFamily:'Orbitron, monospace', fontSize:'9px', color: snapshotLoading?C.yellow:C.green }}>{snapshotLoading?'SYNCING':'READY'}</span>
                  </div>
                  {snapshotError && (
                    <div style={{ display:'flex', justifyContent:'space-between', padding:'5px 8px', marginBottom:'4px', background:'rgba(0,5,28,0.7)', borderRadius:'4px', border:`1px solid ${C.red}33` }}>
                      <span style={{ fontSize:'9px', color:'rgba(120,170,255,0.55)' }}>Last Error</span>
                      <span style={{ fontFamily:'Orbitron, monospace', fontSize:'9px', color:C.red }}>ERR</span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Helper sub-component for small section title (reused)
function SectionTitle({ children, accent, size }: { children: React.ReactNode; accent?: string; size?: 'sm' }) {
  return (
    <div style={{
      fontFamily:'Orbitron, monospace', fontSize: size==='sm'?'8px':'9px', letterSpacing:'2.5px',
      color:'rgba(0,180,255,0.6)', padding: size==='sm'?'8px 14px':'10px 14px',
      borderBottom:'1px solid rgba(0,80,180,0.12)', textTransform:'uppercase',
      display:'flex', alignItems:'center', gap:'7px', flexShrink:0,
    }}>
      <div style={{ width:'3px', height:'12px', flexShrink:0, borderRadius:'1px', background: accent||'linear-gradient(180deg,#00e5ff,#7b2fff)' }} />
      {children}
    </div>
  )
}
