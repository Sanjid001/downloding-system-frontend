'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import ProcessHeader from './process-header';
import { useProcessFlowData } from '@/hooks/use-process-flow-data';

interface ProcessFlowAdvancedProps {
  defaultMode?: 'network' | 'map' | 'media' | 'linear' | 'orbital';
}

interface LogEntry {
  id: number;
  text: string;
  color: string;
  time: string;
}

interface Notification {
  id: number;
  title: string;
  body: string;
  color: string;
}

const BOOT_MSGS = [
  'Connecting to backend API (localhost:5000)...',
  'Syncing system statistics...',
  'Initializing advanced neural network...',
  'Loading Media Pipeline plugins...',
  'All modules verified. Booting V6 ULTRA...',
];

const BOOT_GRID = [
  { label: 'NODES', value: '36' },
  { label: 'DB API', value: ':5000' },
  { label: 'LIVE ARCS', value: '48' },
  { label: 'GPU', value: 'CUDA ✓' },
  { label: 'AI ENGINE', value: 'Ollama' },
  { label: 'VERSION', value: 'V6 ∞' },
];

const PHASES = [
  { name: 'INPUT',      color: '#ff4060' },
  { name: 'DETECT',     color: '#4c6ef5' },
  { name: 'DOWNLOAD',   color: '#2ec27e' },
  { name: 'AI',         color: '#20c997' },
  { name: 'SUBTITLE',   color: '#ffd43b' },
  { name: 'DUBBING',    color: '#e7127e' },
  { name: 'ENCODING',   color: '#c084fc' },
  { name: 'OUTPUT',     color: '#00e5ff' },
];

const LOG_COLORS = ['#ff4060','#4c6ef5','#2ec27e','#20c997','#ffd43b','#e7127e','#c084fc','#00e5ff'];

const TERMINAL_LINES = [
  { text: 'root@cygnova:~$ nexus --version', cls: 'p' },
  { text: 'CYGNOVA NEXUS V6 ULTRA ∞ — Global API Connected', cls: 'r' },
  { text: 'root@cygnova:~$ nexus --status', cls: 'p' },
  { text: '● 36 neural nodes online · 8 phases active', cls: 'r' },
  { text: '● Realtime WebSocket & API connected', cls: 'r' },
  { text: '● Media integration active [pipeline_v6]', cls: 'r' },
];

export const ProcessFlowAdvanced: React.FC<ProcessFlowAdvancedProps> = ({ defaultMode = 'network' }) => {
  // ── Boot state ──
  const [booted, setBooted] = useState(false);
  const [bootProgress, setBootProgress] = useState(0);
  const [bootMsg, setBootMsg] = useState('Connecting to backend APIs...');
  const [showLaunch, setShowLaunch] = useState(false);
  const [bootFading, setBootFading] = useState(false);

  // ── Main state ──
  const [mode, setMode] = useState<'network' | 'map' | 'media' | 'linear' | 'orbital'>(defaultMode);
  const [leftTab, setLeftTab] = useState<0 | 1 | 2>(0);
  const [uptime, setUptime] = useState(0);
  const [activePhase, setActivePhase] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [notifs, setNotifs] = useState<Notification[]>([]);
  const [simMetrics, setSimMetrics] = useState({ cpu: 0, gpu: 0, ram: 0, net: 0 });
  const [taskProgress, setTaskProgress] = useState(0);
  const [taskStatus, setTaskStatus] = useState<'IDLE' | 'PROCESSING' | 'ERROR'>('IDLE');
  const [apiOnline, setApiOnline] = useState(false);

  // ── Canvas/refs ──
  const radialRef = useRef<HTMLCanvasElement>(null);
  const radialAnimRef = useRef<number>(0);
  const logScrollRef = useRef<HTMLDivElement>(null);
  const notifIdRef = useRef(0);
  const logIdRef = useRef(0);

  // ── Backend data ──
  const viewMode = mode === 'network' ? 'flow' : mode === 'map' ? 'overview' : 'media';
  const { snapshot: snapshotData, health, activeTasks, nodes: hookNodes, edges: hookEdges } = useProcessFlowData(viewMode as any);

  // ══ BOOT SEQUENCE ══
  useEffect(() => {
    let prog = 0;
    const tick = () => {
      prog = Math.min(100, prog + Math.random() * 4 + 2);
      setBootProgress(prog);
      setBootMsg(BOOT_MSGS[Math.floor(prog / 100 * (BOOT_MSGS.length - 1))]);
      if (prog < 100) setTimeout(tick, 80);
      else setShowLaunch(true);
    };
    setTimeout(tick, 400);
  }, []);

  const handleLaunch = useCallback(() => {
    setBootFading(true);
    setTimeout(() => {
      setBooted(true);
      addLog('⚛ CYGNOVA NEXUS [V6 ULTRA] online.', 0);
      addLog('📡 Backend API integration active.', 1);
      addLog('📦 Media Gallery ready. Try Map & Media views!', 6);
      setTimeout(() => pushNotif('System Upgrade', 'Welcome to CYGNOVA V6 ULTRA ∞', '#00ff87'), 800);
    }, 900);
  }, []);

  // ══ UPTIME ══
  useEffect(() => {
    if (!booted) return;
    const t = setInterval(() => setUptime(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [booted]);

  const fmtTime = (s: number) =>
    `${String(~~(s / 3600)).padStart(2, '0')}:${String(~~(s % 3600 / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  // ══ SIMULATE METRICS ══
  useEffect(() => {
    if (!booted) return;
    const t = setInterval(() => {
      setSimMetrics(prev => ({
        cpu: Math.max(15, Math.min(95, prev.cpu + (Math.random() * 14 - 5))),
        gpu: Math.max(20, Math.min(98, prev.gpu + (Math.random() * 12 - 4))),
        ram: Math.max(35, Math.min(80, prev.ram + (Math.random() * 5 - 2))),
        net: Math.max(8, Math.min(85, prev.net + (Math.random() * 28 - 10))),
      }));
      setActivePhase(p => (p + 1) % PHASES.length);
      setTaskProgress(p => p >= 100 ? 0 : p + Math.random() * 3);
    }, 2000);
    return () => clearInterval(t);
  }, [booted]);

  // ══ BACKEND SYNC ══
  useEffect(() => {
    if (!booted) return;
    if (health) {
      setSimMetrics(prev => ({
        cpu: health.cpu_percent ?? prev.cpu,
        gpu: health.gpu_percent ?? prev.gpu,
        ram: health.ram_percent ?? prev.ram,
        net: prev.net,
      }));
      setApiOnline(true);
      if (activeTasks.length > 0) setTaskStatus('PROCESSING');
      else setTaskStatus('IDLE');
    } else {
      setApiOnline(false);
    }
  }, [health, activeTasks, booted]);

  // ══ LOG / NOTIF ══
  const addLog = useCallback((text: string, colorIdx: number) => {
    const id = ++logIdRef.current;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`;
    setLogs(prev => [...prev.slice(-80), { id, text, color: LOG_COLORS[colorIdx] ?? '#00e5ff', time }]);
    setTimeout(() => { if (logScrollRef.current) logScrollRef.current.scrollTop = 9999; }, 50);
  }, []);

  const pushNotif = useCallback((title: string, body: string, color: string) => {
    const id = ++notifIdRef.current;
    setNotifs(prev => [...prev, { id, title, body, color }]);
    setTimeout(() => setNotifs(prev => prev.filter(n => n.id !== id)), 4500);
  }, []);

  // ══ RADIAL CANVAS ══
  useEffect(() => {
    if (!booted) return;
    const cv = radialRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d')!;
    let frame = 0;

    const draw = () => {
      const W = cv.offsetWidth || 240;
      const H = 170;
      cv.width = W; cv.height = H;
      const cx = W / 2, cy = H / 2 + 10, R = Math.min(W, H) * 0.38;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(0,5,28,0.7)';
      ctx.fillRect(0, 0, W, H);

      // Rings
      for (let i = 3; i >= 1; i--) {
        ctx.beginPath();
        ctx.arc(cx, cy, R * (i / 3), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0,100,255,0.${i * 4})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // Axes
      const axes = ['CPU', 'GPU', 'RAM', 'NET', 'AI', 'IO'];
      const vals = [simMetrics.cpu / 100, simMetrics.gpu / 100, simMetrics.ram / 100, simMetrics.net / 100, 0.72, 0.55];
      const aCount = axes.length;

      ctx.beginPath();
      vals.forEach((v, i) => {
        const angle = (i / aCount) * Math.PI * 2 - Math.PI / 2;
        const x = cx + Math.cos(angle) * R * v;
        const y = cy + Math.sin(angle) * R * v;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.closePath();
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
      grad.addColorStop(0, 'rgba(0,229,255,0.22)');
      grad.addColorStop(1, 'rgba(123,47,255,0.08)');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,229,255,0.7)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Dots + labels
      axes.forEach((ax, i) => {
        const angle = (i / aCount) * Math.PI * 2 - Math.PI / 2;
        const v = vals[i];
        const ex = cx + Math.cos(angle) * R;
        const ey = cy + Math.sin(angle) * R;
        const px = cx + Math.cos(angle) * R * v;
        const py = cy + Math.sin(angle) * R * v;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(ex, ey);
        ctx.strokeStyle = 'rgba(0,80,200,0.2)';
        ctx.lineWidth = 0.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#00e5ff';
        ctx.shadowColor = '#00e5ff';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.font = '8px Orbitron,monospace';
        ctx.fillStyle = 'rgba(0,180,255,0.65)';
        ctx.textAlign = 'center';
        ctx.fillText(ax, ex + Math.cos(angle) * 14, ey + Math.sin(angle) * 14 + 3);
      });

      // Rotating pulse ring
      ctx.beginPath();
      ctx.arc(cx, cy, R + 6, frame * 0.02, frame * 0.02 + Math.PI * 1.5);
      ctx.strokeStyle = 'rgba(0,229,255,0.2)';
      ctx.lineWidth = 1;
      ctx.stroke();

      frame++;
      radialAnimRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(radialAnimRef.current);
  }, [booted, simMetrics]);

  // ══ PIPELINE STAGES (right panel) ══
  const pipelineStages = [
    { name: 'Downloading',   color: '#20c997', pct: Math.round(simMetrics.net * 0.8) },
    { name: 'AI Processing', color: '#ffd43b', pct: Math.round(simMetrics.gpu * 0.9) },
    { name: 'Dubbing',       color: '#e7127e', pct: Math.round(simMetrics.cpu * 0.6) },
    { name: 'Output',        color: '#00e5ff', pct: Math.round(taskProgress) },
  ];

  const netMetrics = [
    { label: 'THROUGHPUT',  value: `${(simMetrics.net * 1.2).toFixed(1)} MB/s`, color: '#00e5ff' },
    { label: 'PACKETS/SEC', value: `${(simMetrics.net * 80 | 0)}`,              color: '#00ff87' },
    { label: 'LATENCY',     value: `${(8 + Math.random() * 12).toFixed(0)} ms`, color: '#ffd43b' },
    { label: 'AI SCORE',    value: '99.2%',                                      color: '#c084fc' },
    { label: 'UPTIME',      value: '99.8%',                                      color: '#00ff87' },
    { label: 'NODES',       value: `${36}`,                                      color: '#00e5ff' },
  ];

  const mapNodes = [
    { city: 'Tokyo',      ping: 12, color: '#00e5ff' },
    { city: 'London',     ping: 28, color: '#00ff87' },
    { city: 'New York',   ping: 45, color: '#c084fc' },
    { city: 'Singapore',  ping: 18, color: '#ffd43b' },
    { city: 'Frankfurt',  ping: 22, color: '#20c997' },
    { city: 'São Paulo',  ping: 61, color: '#e7127e' },
  ];

  const mediaAssets = activeTasks.slice(0, 8);

  // ── Computed metrics ──
  const metrics = {
    cpu: Math.round(simMetrics.cpu),
    gpu: Math.round(simMetrics.gpu),
    ram: Math.round(simMetrics.ram),
    net: Math.round(simMetrics.net),
    tasks: activeTasks.length,
    dubbed: activeTasks.filter((t: any) => t.mode === 'dub').length,
    uptime: fmtTime(uptime),
  };

  // ══ API CONTROLS ══
  const systemControl = useCallback(async (action: string) => {
    try {
      const res = await fetch(`/api/system/control/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ timestamp: new Date().toISOString() }),
      });
      if (res.ok) {
        pushNotif('API Success', `System ${action} commanded successfully.`, '#00ff87');
        addLog(`API: [${action}] commanded.`, 2);
      } else throw new Error();
    } catch {
      pushNotif('API Warning', `${action} simulated (API Offline).`, '#ff8c00');
      addLog(`SIM: [${action}] executed locally.`, 4);
    }
  }, [addLog, pushNotif]);

  // ══ MODE LABEL ══
  const modeLabels: Record<string, string> = {
    network: 'NETWORK MODE', map: 'MAP MODE',
    media: 'MEDIA VAULT', linear: 'LINEAR VIEW', orbital: 'ORBITAL VIEW',
  };

  // ════════════════════════════════════════════
  // RENDER — BOOT SCREEN
  // ════════════════════════════════════════════
  if (!booted) {
    return (
      <div style={{
        position: 'fixed', inset: 0, zIndex: 8000,
        background: 'radial-gradient(ellipse at 50% 38%,#04102e 0%,#020a1c 55%,#00020e 100%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        opacity: bootFading ? 0 : 1, transition: 'opacity 1.3s ease',
        fontFamily: 'Orbitron, monospace',
      }}>
        {/* Title */}
        <div style={{
          fontSize: '60px', fontWeight: 900, letterSpacing: '14px', color: '#00e5ff',
          textShadow: '0 0 40px #00e5ff,0 0 90px #0050ff,0 0 200px #002fff35',
          animation: 'btp 3s ease-in-out infinite alternate', marginBottom: '4px',
        }}>CYGNOVA</div>
        <div style={{
          fontSize: '9px', letterSpacing: '8px', color: 'rgba(0,180,255,0.3)',
          textTransform: 'uppercase', marginBottom: '26px',
        }}>⬡ nexus ultra final v6 · global ai intelligence ⬡</div>

        {/* Globe placeholder */}
        <div style={{
          width: '120px', height: '120px', borderRadius: '50%', marginBottom: '24px',
          background: 'radial-gradient(circle at 35% 35%, #0a1a48, #020818)',
          border: '1.5px solid rgba(0,180,255,0.4)',
          boxShadow: '0 0 50px rgba(0,200,255,0.35),0 0 100px rgba(0,80,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '40px',
        }}>🌐</div>

        {/* Progress bar */}
        <div style={{ width: '420px', marginBottom: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: 'rgba(0,180,255,0.4)', marginBottom: '6px', letterSpacing: '1px' }}>
            <span>GLOBAL NETWORK INITIALIZATION</span>
            <span>{Math.round(bootProgress)}%</span>
          </div>
          <div style={{ height: '3px', background: 'rgba(0,40,90,0.6)', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{
              height: '100%', width: `${bootProgress}%`,
              background: 'linear-gradient(90deg,#002aff,#0090ff,#00e5ff,#00ff87)',
              borderRadius: '2px', boxShadow: '0 0 14px #00e5ff',
              transition: 'width 0.07s linear',
            }} />
          </div>
          <div style={{ fontSize: '9px', color: 'rgba(0,205,255,0.45)', marginTop: '8px', textAlign: 'center', minHeight: '14px' }}>
            {bootMsg}
          </div>
        </div>

        {/* Info grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '6px', width: '420px', margin: '18px 0 22px' }}>
          {BOOT_GRID.map(({ label, value }) => (
            <div key={label} style={{
              background: 'rgba(0,10,45,0.65)', border: '1px solid rgba(0,100,200,0.22)',
              borderRadius: '5px', padding: '8px 10px', fontSize: '9px',
              color: 'rgba(0,160,255,0.5)', textAlign: 'center',
            }}>
              {label}
              <b style={{ display: 'block', fontFamily: 'Orbitron, monospace', fontSize: '13px', color: 'rgba(0,220,255,0.88)', marginTop: '3px' }}>{value}</b>
            </div>
          ))}
        </div>

        {/* Launch button */}
        {showLaunch && (
          <button
            onClick={handleLaunch}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.boxShadow='0 0 50px rgba(0,180,255,0.5),0 0 100px rgba(0,70,255,0.2)'; (e.currentTarget as HTMLButtonElement).style.transform='translateY(-3px)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.boxShadow='none'; (e.currentTarget as HTMLButtonElement).style.transform='none'; }}
            style={{
              padding: '14px 52px', fontFamily: 'Orbitron, monospace', fontSize: '11px', fontWeight: 700,
              letterSpacing: '5px', textTransform: 'uppercase',
              background: 'linear-gradient(135deg,rgba(0,55,160,0.3),rgba(0,180,255,0.16))',
              border: '1px solid rgba(0,200,255,0.6)', borderRadius: '5px', color: '#00e5ff',
              cursor: 'pointer', transition: 'all .35s',
            }}
          >◈ LAUNCH GLOBAL NEXUS ◈</button>
        )}

        <style>{`
          @keyframes btp {
            0%   { letter-spacing:14px; text-shadow:0 0 40px #00e5ff,0 0 80px #005eff }
            100% { letter-spacing:18px; text-shadow:0 0 65px #00e5ff,0 0 140px #005eff,0 0 260px #00e5ff22 }
          }
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Share+Tech+Mono&family=Rajdhani:wght@300;400;500;600;700&display=swap');
        `}</style>
      </div>
    );
  }

  // ════════════════════════════════════════════
  // RENDER — MAIN UI
  // ════════════════════════════════════════════
  return (
    <div style={{
      width: '100%', height: '100vh',
      background: '#00020e',
      display: 'flex', flexDirection: 'column',
      overflow: 'hidden', fontFamily: "'Share Tech Mono', monospace",
      color: 'rgba(180,220,255,0.88)', cursor: 'default',
      position: 'relative',
    }}>
      {/* ── SCANLINE OVERLAY ── */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9997,
        background: 'repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.035) 3px,rgba(0,0,0,0.035) 4px)',
        animation: 'scanmv 20s linear infinite',
      }} />

      {/* ── NOTIFICATIONS ── */}
      <div style={{
        position: 'fixed', top: '70px', right: '280px', zIndex: 900,
        display: 'flex', flexDirection: 'column', gap: '8px', pointerEvents: 'none',
      }}>
        {notifs.map(n => (
          <div key={n.id} style={{
            background: 'rgba(0,3,22,0.92)', border: `1px solid ${n.color}55`,
            borderRadius: '8px', padding: '12px 16px', fontSize: '11px', maxWidth: '260px',
            boxShadow: '0 4px 25px rgba(0,0,0,0.8)', fontFamily: 'Rajdhani, sans-serif',
            backdropFilter: 'blur(10px)', animation: 'ni .35s ease forwards',
          }}>
            <div style={{ fontFamily: 'Orbitron, monospace', fontSize: '10px', letterSpacing: '1px', marginBottom: '4px', textTransform: 'uppercase', color: n.color }}>
              {n.title}
            </div>
            <div style={{ color: 'rgba(180,220,255,0.8)' }}>{n.body}</div>
          </div>
        ))}
      </div>

      {/* ── HEADER ── */}
      <ProcessHeader
        mode={mode}
        onModeChange={setMode}
        metrics={metrics}
        apiOnline={apiOnline}
        onStart={() => systemControl('start_simulation')}
        onStop={() => systemControl('stop_simulation')}
        onRestart={() => systemControl('restart_system')}
        onFetch={() => { pushNotif('Fetch', 'Pipeline fetch initiated.', '#3c4ef5'); addLog('⬇ Pipeline fetch triggered.', 7); }}
      />

      {/* ── APP BODY ── */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

        {/* ════ LEFT PANEL ════ */}
        <div style={{
          width: '260px', flexShrink: 0,
          background: 'rgba(0,4,24,0.92)',
          borderRight: '1px solid rgba(0,180,255,0.18)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden', zIndex: 2,
        }}>
          {/* Title */}
          <PanelTitle>◈ NEXUS INTELLIGENCE</PanelTitle>

          {/* Radial Canvas */}
          <div style={{ padding: '10px', borderBottom: '1px solid rgba(0,60,150,0.12)', flexShrink: 0 }}>
            <canvas ref={radialRef} style={{
              width: '100%', height: '170px', borderRadius: '4px', display: 'block',
              background: 'rgba(0,5,28,0.7)', border: '1px solid rgba(0,100,255,0.1)',
            }} />
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid rgba(0,80,180,0.12)', flexShrink: 0 }}>
            {(['LOG', 'TERMINAL', 'STATS'] as const).map((tab, i) => (
              <button key={tab} onClick={() => setLeftTab(i as 0|1|2)} style={{
                flex: 1, padding: '8px 0',
                fontFamily: 'Rajdhani, sans-serif', fontSize: '10px', fontWeight: 600,
                letterSpacing: '.8px', textTransform: 'uppercase', textAlign: 'center',
                color: leftTab === i ? '#00e5ff' : 'rgba(100,150,255,0.4)',
                cursor: 'pointer', transition: 'all .2s', background: 'transparent',
                border: 'none', borderBottom: leftTab === i ? '2px solid #00e5ff' : '2px solid transparent',
                marginBottom: '-1px',
              }}>{tab}</button>
            ))}
          </div>

          {/* Tab: LOG */}
          {leftTab === 0 && (
            <div ref={logScrollRef} style={{ flex: 1, overflowY: 'auto', padding: '8px' }}>
              {logs.map(l => (
                <div key={l.id} style={{
                  fontSize: '9.5px', padding: '6px 8px 6px 10px', marginBottom: '4px',
                  borderRadius: '3px', background: 'rgba(0,8,38,0.72)',
                  lineHeight: 1.5, borderLeft: `2px solid ${l.color}`,
                  animation: 'fi .4s forwards',
                }}>
                  <span style={{ color: 'rgba(80,130,255,0.3)', fontSize: '7.5px', display: 'block', marginBottom: '2px' }}>{l.time}</span>
                  {l.text}
                </div>
              ))}
            </div>
          )}

          {/* Tab: TERMINAL */}
          {leftTab === 1 && (
            <div style={{ flex: 1, overflowY: 'auto', padding: '10px', fontSize: '10px', lineHeight: 1.7, color: 'rgba(0,255,120,0.8)' }}>
              {TERMINAL_LINES.map((l, i) => (
                <div key={i} style={{ wordBreak: 'break-all', color: l.cls === 'p' ? 'rgba(0,200,255,0.65)' : 'rgba(0,255,120,0.75)' }}>
                  {l.text}
                </div>
              ))}
              <div style={{ color: 'rgba(0,200,255,0.65)' }}>root@cygnova:~$ <span style={{ display:'inline-block',width:'6px',height:'12px',background:'rgba(0,255,120,0.8)',animation:'curb .8s step-end infinite',verticalAlign:'middle',marginLeft:'3px' }} /></div>
            </div>
          )}

          {/* Tab: STATS */}
          {leftTab === 2 && (
            <div style={{ flex: 1, overflowY: 'auto', padding: '8px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '6px' }}>
                {[
                  { label: 'ACTIVE',    value: activeTasks.length, color: '#00ff87' },
                  { label: 'QUEUED',    value: 0,                  color: '#ffd43b' },
                  { label: 'ERROR',     value: 0,                  color: '#ff4060' },
                  { label: 'DUBBED',    value: metrics.dubbed,     color: '#e7127e' },
                ].map(s => (
                  <div key={s.label} style={{
                    background: 'rgba(0,6,32,0.9)', border: '1px solid rgba(0,80,180,0.18)',
                    borderRadius: '5px', padding: '8px 10px', position: 'relative', overflow: 'hidden',
                  }}>
                    <div style={{ fontSize: '8px', color: 'rgba(120,170,255,0.42)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '3px' }}>{s.label}</div>
                    <div style={{ fontSize: '16px', color: s.color, fontWeight: 700, fontFamily: 'Orbitron, monospace', lineHeight: 1 }}>{s.value}</div>
                    <div style={{ height: '2px', background: 'rgba(0,20,65,0.9)', borderRadius: '1px', marginTop: '6px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${Math.min(100, s.value * 10)}%`, background: s.color, borderRadius: '1px', transition: 'width 1.5s ease' }} />
                    </div>
                  </div>
                ))}
              </div>
              {[
                { label: 'CPU',  value: metrics.cpu,  color: 'linear-gradient(90deg,#4c6ef5,#00e5ff)' },
                { label: 'GPU',  value: metrics.gpu,  color: 'linear-gradient(90deg,#7b2fff,#e7127e)' },
                { label: 'RAM',  value: metrics.ram,  color: 'linear-gradient(90deg,#00ff87,#00e5ff)' },
                { label: 'NET',  value: metrics.net,  color: 'linear-gradient(90deg,#ffd43b,#ff6b00)' },
              ].map(m => (
                <div key={m.label} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '7px 10px', background: 'rgba(0,6,30,0.8)', borderRadius: '5px', marginBottom: '5px', border: '1px solid rgba(0,60,160,0.15)' }}>
                  <span style={{ fontSize: '9px', color: 'rgba(120,170,255,0.5)', minWidth: '28px' }}>{m.label}</span>
                  <div style={{ flex: 1, height: '3px', background: 'rgba(0,20,60,0.8)', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${m.value}%`, background: m.color, borderRadius: '2px', transition: 'width .8s ease' }} />
                  </div>
                  <span style={{ fontFamily: 'Orbitron, monospace', fontSize: '10px', color: '#00e5ff', minWidth: '32px', textAlign: 'right' }}>{m.value}%</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ════ CANVAS AREA ════ */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: '#00020e' }}>

          {/* Phase bar */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', display: 'flex', zIndex: 5, pointerEvents: 'none' }}>
            {PHASES.map((ph, i) => (
              <div key={ph.name} style={{
                flex: 1, opacity: i === activePhase ? 1 : 0.1,
                background: ph.color,
                boxShadow: i === activePhase ? `0 0 12px ${ph.color}` : 'none',
                transition: 'opacity .5s, box-shadow .5s',
              }} />
            ))}
          </div>

          {/* Corner decorations */}
          {[
            { top:'8px',    left:'8px',   borderTop:'1.5px solid #00e5ff', borderLeft:'1.5px solid #00e5ff' },
            { top:'8px',    right:'8px',  borderTop:'1.5px solid #00e5ff', borderRight:'1.5px solid #00e5ff' },
            { bottom:'60px',left:'8px',   borderBottom:'1.5px solid #00e5ff', borderLeft:'1.5px solid #00e5ff' },
            { bottom:'60px',right:'8px',  borderBottom:'1.5px solid #00e5ff', borderRight:'1.5px solid #00e5ff' },
          ].map((s, i) => (
            <div key={i} style={{ position:'absolute', width:'18px', height:'18px', opacity:.38, pointerEvents:'none', zIndex:4, ...s }} />
          ))}

          {/* Mode label */}
          <div style={{
            position: 'absolute', top: '15px', left: '50%', transform: 'translateX(-50%)',
            fontFamily: 'Orbitron, monospace', fontSize: '9px', letterSpacing: '4px',
            textTransform: 'uppercase', color: 'rgba(0,220,255,0.45)', pointerEvents: 'none', zIndex: 10,
            textShadow: '0 0 10px rgba(0,200,255,0.3)',
          }}>
            {modeLabels[mode] || 'NETWORK MODE'}
          </div>

          {/* Canvas placeholder / main content */}
          <div style={{ position: 'absolute', inset: 0, zIndex: 2 }}>
            {/* Canvas visualizer would render here via CanvasProcessVisualizer */}
            <CanvasBg mode={mode} metrics={simMetrics} />
          </div>

          {/* HUD — System Load */}
          <div style={{ position: 'absolute', top: '15px', right: '15px', zIndex: 10, pointerEvents: 'none' }}>
            <div style={{
              background: 'rgba(0,3,20,0.85)', border: '1px solid rgba(0,180,255,0.25)',
              borderRadius: '6px', padding: '10px 14px', backdropFilter: 'blur(16px)',
              minWidth: '160px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
            }}>
              <div style={{ fontFamily: 'Orbitron, monospace', fontSize: '8px', letterSpacing: '2px', color: 'rgba(0,180,255,0.55)', marginBottom: '9px', textTransform: 'uppercase' }}>
                ◈ SYSTEM LOAD
              </div>
              {[
                { label: 'CPU', value: metrics.cpu, bar: 'linear-gradient(90deg,#4c6ef5,#00e5ff)' },
                { label: 'GPU', value: metrics.gpu, bar: 'linear-gradient(90deg,#7b2fff,#e7127e)' },
                { label: 'RAM', value: metrics.ram, bar: 'linear-gradient(90deg,#00ff87,#00e5ff)' },
                { label: 'NET', value: metrics.net, bar: 'linear-gradient(90deg,#ffd43b,#ff6b00)' },
              ].map(m => (
                <div key={m.label} style={{ display: 'flex', alignItems: 'center', marginBottom: '5px' }}>
                  <span style={{ fontSize: '9px', color: 'rgba(120,160,255,0.55)', minWidth: '28px' }}>{m.label}</span>
                  <div style={{ flex: 1, height: '3px', background: 'rgba(0,20,60,0.8)', borderRadius: '2px', margin: '0 8px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${m.value}%`, background: m.bar, borderRadius: '2px', transition: 'width .8s ease' }} />
                  </div>
                  <span style={{ fontFamily: 'Orbitron, monospace', fontSize: '10px', color: '#00e5ff', minWidth: '32px', textAlign: 'right' }}>{m.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Task bar */}
          <div style={{
            position: 'absolute', bottom: '12px', left: '15px', right: '15px', zIndex: 10, pointerEvents: 'none',
            background: 'rgba(0,2,18,0.85)', border: '1px solid rgba(0,180,255,0.3)',
            borderRadius: '8px', padding: '12px 18px 14px', backdropFilter: 'blur(22px)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.7)',
          }}>
            {/* Top line */}
            <div style={{ position:'absolute',top:0,left:'10%',right:'10%',height:'1px',background:'linear-gradient(90deg,transparent,rgba(0,200,255,0.45),transparent)' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <span style={{ fontFamily: 'Orbitron, monospace', fontSize: '9px', letterSpacing: '2px', color: 'rgba(0,210,255,0.65)', textTransform: 'uppercase' }}>◈ ACTIVE PROCESS</span>
              <span style={{
                padding: '3px 9px', borderRadius: '4px', fontSize: '8px', letterSpacing: '1px',
                fontFamily: 'Orbitron, monospace', border: '1px solid',
                textTransform: 'uppercase', transition: 'all .4s',
                color: taskStatus === 'IDLE' ? '#00e5ff' : taskStatus === 'PROCESSING' ? '#00ff87' : '#ff4060',
                borderColor: taskStatus === 'IDLE' ? 'rgba(0,200,255,0.35)' : taskStatus === 'PROCESSING' ? 'rgba(0,255,135,0.35)' : 'rgba(255,64,96,0.35)',
                background: taskStatus === 'IDLE' ? 'rgba(0,200,255,0.08)' : taskStatus === 'PROCESSING' ? 'rgba(0,255,135,0.08)' : 'rgba(255,64,96,0.08)',
              }}>{taskStatus}</span>
              <span style={{ marginLeft: 'auto', fontSize: '9px', color: 'rgba(80,130,255,0.45)', fontFamily: 'Orbitron, monospace' }}>
                {activeTasks.length} / {activeTasks.length + 4}
              </span>
            </div>
            <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '13px', fontWeight: 500, color: 'rgba(200,225,255,0.95)', lineHeight: 1.5, minHeight: '20px', marginBottom: '10px' }}>
              {activeTasks.length > 0
                ? `${activeTasks.length} task(s) running — ${metrics.dubbed} dubbed · ${pipelineStages[0].pct}% download`
                : 'Awaiting backend pipeline initialization...'}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{ flex: 1, height: '4px', background: 'rgba(0,25,70,0.9)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{
                  height: '100%', width: `${Math.round(taskProgress)}%`,
                  background: 'linear-gradient(90deg,#3c4ef5,#0090ff,#00e5ff,#00ff90)',
                  boxShadow: '0 0 12px rgba(0,200,255,0.5)', transition: 'width .7s ease',
                }} />
              </div>
              <span style={{ fontFamily: 'Orbitron, monospace', fontSize: '11px', color: '#00e5ff', minWidth: '38px', textAlign: 'right' }}>
                {Math.round(taskProgress)}%
              </span>
            </div>
          </div>
        </div>

        {/* ════ RIGHT PANEL ════ */}
        <div style={{
          width: '265px', flexShrink: 0,
          background: 'rgba(0,4,24,0.92)',
          borderLeft: '1px solid rgba(0,180,255,0.18)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden', zIndex: 2,
        }}>
          <PanelTitle gradient="linear-gradient(180deg,#00e5ff,#e7127e)">
            ◈ {mode === 'map' ? 'PIPELINE & METRICS' : mode === 'media' ? 'ASSET VAULT' : 'PIPELINE & METRICS'}
          </PanelTitle>

          {/* MAP mode */}
          {mode === 'map' && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <div style={{ padding: '10px 14px 12px', borderBottom: '1px solid rgba(0,60,150,0.1)', flexShrink: 0 }}>
                <div style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(0,160,255,0.55)', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>SIGNAL GRAPH</span>
                  <span style={{ fontFamily: 'Orbitron, monospace', color: '#00e5ff', fontSize: '12px' }}>{(8 + Math.random() * 12).toFixed(0)} ms</span>
                </div>
                <SignalGraph value={simMetrics.net} />
              </div>
              <div style={{ padding: '10px 14px 12px', borderBottom: '1px solid rgba(0,60,150,0.1)', flexShrink: 0 }}>
                <div style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(0,160,255,0.55)', marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
                  <span>3D DATA TERRAIN</span><span style={{ color: '#00ff87' }}>LIVE</span>
                </div>
                <DataTerrain metrics={simMetrics} />
              </div>
              <PanelTitle size="sm">◈ GLOBAL NODES</PanelTitle>
              <div style={{ flex: 1, overflowY: 'auto', padding: '10px 12px' }}>
                {mapNodes.map(n => (
                  <div key={n.city} style={{
                    display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 10px', marginBottom: '5px',
                    background: 'rgba(0,5,28,0.8)', border: '1px solid rgba(0,60,150,0.15)',
                    borderRadius: '6px', transition: 'all .3s',
                  }}>
                    <div style={{ width: '9px', height: '9px', borderRadius: '50%', background: n.color, boxShadow: `0 0 6px ${n.color}`, flexShrink: 0 }} />
                    <span style={{ fontFamily: 'Orbitron, monospace', fontSize: '9px', letterSpacing: '1px', textTransform: 'uppercase', flex: 1, color: n.color }}>{n.city}</span>
                    <span style={{ fontFamily: 'Orbitron, monospace', fontSize: '9px', color: '#00e5ff' }}>{n.ping}ms</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NETWORK mode */}
          {mode === 'network' && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <PanelTitle size="sm">◈ PIPELINE STAGES</PanelTitle>
              <div style={{ padding: '10px', borderBottom: '1px solid rgba(0,60,150,0.1)', overflowY: 'auto', maxHeight: '280px' }}>
                {pipelineStages.map(stage => (
                  <div key={stage.name} style={{
                    display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 10px', marginBottom: '5px',
                    background: 'rgba(0,5,28,0.8)', border: `1px solid ${stage.pct > 20 ? `${stage.color}44` : 'rgba(0,60,150,0.15)'}`,
                    borderRadius: '5px', transition: 'all .3s',
                    boxShadow: stage.pct > 20 ? `0 0 15px ${stage.color}18 inset` : 'none',
                  }}>
                    <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: stage.color, boxShadow: `0 0 6px ${stage.color}66`, flexShrink: 0 }} />
                    <span style={{ fontFamily: 'Orbitron, monospace', fontSize: '9px', letterSpacing: '1px', textTransform: 'uppercase', flex: 1, color: stage.color }}>{stage.name}</span>
                    <span style={{ fontFamily: 'Orbitron, monospace', fontSize: '10px', color: stage.color }}>{stage.pct}%</span>
                  </div>
                ))}
              </div>
              <PanelTitle size="sm">◈ LIVE API METRICS</PanelTitle>
              <div style={{ flex: 1, overflowY: 'auto', padding: '10px' }}>
                {netMetrics.map(m => (
                  <div key={m.label} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 10px',
                    background: 'rgba(0,6,30,0.8)', borderRadius: '5px', marginBottom: '5px',
                    border: '1px solid rgba(0,60,160,0.15)',
                  }}>
                    <span style={{ fontSize: '9px', color: 'rgba(120,170,255,0.5)', letterSpacing: '.8px' }}>{m.label}</span>
                    <span style={{ fontFamily: 'Orbitron, monospace', fontSize: '11px', color: m.color, fontWeight: 700 }}>{m.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MEDIA mode */}
          {(mode === 'media' || mode === 'linear' || mode === 'orbital') && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <div style={{ padding: '8px 14px', borderBottom: '1px solid rgba(0,60,150,0.1)', fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(0,180,255,0.55)', display: 'flex', justifyContent: 'space-between' }}>
                <span>ASSET VAULT</span>
                <span style={{ color: '#00e5ff', fontFamily: 'Orbitron, monospace' }}>{mediaAssets.length || 23}</span>
              </div>
              <div style={{ flex: 1, overflowY: 'auto', padding: '10px', display: 'grid', gridTemplateColumns: '1fr', gap: '10px' }}>
                {(mediaAssets.length ? mediaAssets : Array.from({ length: 4 }, (_, i) => ({ task_id: `demo-${i}`, title: `Media Asset ${i + 1}`, mode: 'dub', stage_label: 'Processing' }))).map((asset: any) => (
                  <div key={asset.task_id} style={{
                    display: 'grid', gridTemplateColumns: '80px 1fr', gap: '10px',
                    background: 'rgba(0,6,32,0.88)', border: '1px solid rgba(0,120,255,0.18)',
                    borderRadius: '10px', overflow: 'hidden', cursor: 'pointer',
                    transition: 'transform .2s, box-shadow .2s', height: '80px',
                  }}>
                    <div style={{
                      background: 'radial-gradient(circle at center,rgba(0,229,255,0.12),transparent 52%),rgba(2,6,23,0.95)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '22px',
                    }}>📦</div>
                    <div style={{ padding: '8px 8px 8px 0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div style={{ fontSize: '10px', fontFamily: 'Orbitron, monospace', color: 'rgba(180,220,255,0.95)', lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {asset.title || `Asset ${asset.task_id}`}
                      </div>
                      <div>
                        <div style={{ fontSize: '9px', color: 'rgba(125,175,255,0.65)', textTransform: 'uppercase', letterSpacing: '1px' }}>{asset.mode || 'media'}</div>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', marginTop: '4px', padding: '2px 7px', borderRadius: '12px', background: 'rgba(123,47,255,0.15)', color: '#d8b4fe', fontSize: '8px', textTransform: 'uppercase', letterSpacing: '1px', border: '1px solid rgba(123,47,255,0.4)' }}>
                          {asset.stage_label || 'Ready'}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── GLOBAL STYLES ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Share+Tech+Mono&family=Rajdhani:wght@300;400;500;600;700&display=swap');
        @keyframes scanmv { 0%{background-position:0 0} 100%{background-position:0 500px} }
        @keyframes fi { to{opacity:1} }
        @keyframes ni { from{transform:translateX(20px);opacity:0} to{transform:none;opacity:1} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
        @keyframes hdb { 0%,100%{opacity:1} 50%{opacity:.12} }
        @keyframes curb { 0%,100%{opacity:1} 50%{opacity:0} }
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-thumb{background:rgba(0,120,255,0.25);border-radius:2px}
        ::-webkit-scrollbar-track{background:transparent}
      `}</style>
    </div>
  );
};

// ══ Sub-components ══

function PanelTitle({ children, gradient, size }: { children: React.ReactNode; gradient?: string; size?: 'sm' }) {
  return (
    <div style={{
      fontFamily: 'Orbitron, monospace',
      fontSize: size === 'sm' ? '8px' : '9px',
      letterSpacing: '2.5px',
      color: 'rgba(0,180,255,0.6)',
      padding: size === 'sm' ? '8px 14px' : '10px 14px',
      borderBottom: '1px solid rgba(0,80,180,0.12)',
      textTransform: 'uppercase',
      display: 'flex', alignItems: 'center', gap: '7px',
      flexShrink: 0,
    }}>
      <div style={{
        width: '3px', height: '12px', flexShrink: 0,
        background: gradient || 'linear-gradient(180deg,#00e5ff,#7b2fff)',
        borderRadius: '1px',
      }} />
      {children}
    </div>
  );
}

function SignalGraph({ value }: { value: number }) {
  const pts = Array.from({ length: 40 }, (_, i) => ({
    x: (i / 39) * 100,
    y: 100 - Math.max(0, Math.min(100, value + Math.sin(i * 0.6) * 20 + Math.random() * 10)),
  }));
  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  return (
    <div style={{ width: '100%', height: '58px', background: 'rgba(0,5,25,0.6)', border: '1px solid rgba(0,60,150,0.15)', borderRadius: '5px', overflow: 'hidden' }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="sig-g" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#00e5ff" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={path + ` L 100 100 L 0 100 Z`} fill="url(#sig-g)" />
        <path d={path} fill="none" stroke="#00e5ff" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

function DataTerrain({ metrics }: { metrics: { cpu: number; gpu: number; ram: number; net: number } }) {
  const bars = [metrics.cpu, metrics.gpu, metrics.ram, metrics.net, 65, 72, 58, 80];
  return (
    <div style={{ width: '100%', height: '125px', background: 'rgba(0,5,25,0.6)', border: '1px solid rgba(0,60,150,0.15)', borderRadius: '5px', display: 'flex', alignItems: 'flex-end', padding: '8px', gap: '4px' }}>
      {bars.map((v, i) => (
        <div key={i} style={{
          flex: 1, background: `linear-gradient(to top,${['#00e5ff','#7b2fff','#00ff87','#ffd43b','#e7127e','#20c997','#4c6ef5','#c084fc'][i]},transparent)`,
          borderRadius: '2px 2px 0 0',
          height: `${Math.max(8, Math.round(v))}%`,
          opacity: 0.75,
          transition: 'height 1s ease',
        }} />
      ))}
    </div>
  );
}

function CanvasBg({ mode, metrics }: { mode: string; metrics: { cpu: number; gpu: number; ram: number; net: number } }) {
  return (
    <div style={{
      width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Ambient gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: mode === 'map'
          ? 'radial-gradient(ellipse at 50% 50%, rgba(0,80,180,0.08) 0%, transparent 70%)'
          : mode === 'media'
          ? 'radial-gradient(ellipse at 50% 50%, rgba(123,47,255,0.06) 0%, transparent 70%)'
          : 'radial-gradient(ellipse at 50% 50%, rgba(0,180,255,0.05) 0%, transparent 70%)',
      }} />
      {/* Grid lines */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(0,100,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,100,255,0.04) 1px,transparent 1px)',
        backgroundSize: '40px 40px',
      }} />
      {/* Mode indicator */}
      <div style={{
        fontFamily: 'Orbitron, monospace', fontSize: '14px', fontWeight: 700, letterSpacing: '8px',
        color: mode === 'map' ? 'rgba(255,140,0,0.08)' : mode === 'media' ? 'rgba(123,47,255,0.1)' : 'rgba(0,229,255,0.08)',
        textTransform: 'uppercase', userSelect: 'none',
      }}>
        {mode === 'map' ? 'GLOBAL INTELLIGENCE MESH' : mode === 'media' ? 'NEXUS ASSET VAULT' : 'NEURAL PROCESS NETWORK'}
      </div>
      {/* Floating metric blobs */}
      {[
        { x: '20%', y: '30%', label: `CPU ${Math.round(metrics.cpu)}%`, color: '#4c6ef5' },
        { x: '70%', y: '25%', label: `GPU ${Math.round(metrics.gpu)}%`, color: '#e7127e' },
        { x: '45%', y: '65%', label: `RAM ${Math.round(metrics.ram)}%`, color: '#00ff87' },
        { x: '80%', y: '60%', label: `NET ${Math.round(metrics.net)}MB`, color: '#ffd43b' },
      ].map((blob, i) => (
        <div key={i} style={{
          position: 'absolute', left: blob.x, top: blob.y,
          padding: '6px 12px', borderRadius: '20px',
          background: `${blob.color}14`, border: `1px solid ${blob.color}33`,
          fontFamily: 'Orbitron, monospace', fontSize: '9px', color: blob.color,
          boxShadow: `0 0 20px ${blob.color}18`,
          animation: `pulse ${2 + i * 0.5}s ease-in-out infinite`,
          transition: 'all 1s ease',
        }}>{blob.label}</div>
      ))}
    </div>
  );
}

export default ProcessFlowAdvanced;
