'use client';

import React from 'react';

interface ProcessHeaderProps {
  mode: 'network' | 'map' | 'media' | 'linear' | 'orbital';
  onModeChange: (mode: 'network' | 'map' | 'media' | 'linear' | 'orbital') => void;
  metrics?: {
    cpu: number;
    gpu: number;
    ram: number;
    net?: number;
    tasks: number;
    dubbed: number;
    uptime: string;
  };
  apiOnline?: boolean;
  onStart?: () => void;
  onStop?: () => void;
  onRestart?: () => void;
  onFetch?: () => void;
}

const MODE_STYLES: Record<string, { border: string; color: string; activeBg: string; activeGlow: string; label: string }> = {
  map:     { border: 'rgba(255,107,0,0.4)',   color: 'rgba(255,140,48,0.7)',  activeBg: 'rgba(255,120,0,0.15)',  activeGlow: 'rgba(255,100,0,0.25)',  label: '🌍 MAP' },
  network: { border: 'rgba(0,200,255,0.35)',  color: 'rgba(0,200,255,0.7)',   activeBg: 'rgba(0,180,255,0.14)', activeGlow: 'rgba(0,180,255,0.25)',  label: '⚛ NETWORK' },
  media:   { border: 'rgba(123,47,255,0.4)',  color: 'rgba(123,47,255,0.7)',  activeBg: 'rgba(123,47,255,0.15)',activeGlow: 'rgba(123,47,255,0.35)', label: '📦 MEDIA' },
  linear:  { border: 'rgba(0,255,135,0.35)',  color: 'rgba(0,255,135,0.7)',   activeBg: 'rgba(0,255,135,0.12)', activeGlow: 'rgba(0,255,135,0.25)',  label: '📊 LINEAR' },
  orbital: { border: 'rgba(32,201,151,0.35)', color: 'rgba(32,201,151,0.7)',  activeBg: 'rgba(32,201,151,0.13)',activeGlow: 'rgba(32,201,151,0.25)', label: '🌐 ORBITAL' },
};

export const ProcessHeader: React.FC<ProcessHeaderProps> = ({
  mode,
  onModeChange,
  metrics = { cpu: 0, gpu: 0, ram: 0, net: 0, tasks: 0, dubbed: 0, uptime: '00:00:00' },
  apiOnline = true,
  onStart,
  onStop,
  onRestart,
  onFetch,
}) => {
  return (
    <div style={{
      height: '58px',
      background: 'rgba(0,1,16,0.99)',
      borderBottom: '1px solid rgba(0,180,255,0.18)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 14px',
      gap: '7px',
      position: 'relative',
      zIndex: 100,
      flexShrink: 0,
      boxShadow: '0 2px 40px rgba(0,0,0,0.9)',
      backdropFilter: 'blur(12px)',
    }}>
      {/* Gradient bottom line */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '1px',
        background: 'linear-gradient(90deg,transparent,#00e5ff30,#7b2fff28,#ff6b0018,#00e5ff30,transparent)',
        pointerEvents: 'none',
      }} />

      {/* Logo */}
      <div style={{
        fontFamily: 'Orbitron, monospace',
        fontSize: '16px',
        fontWeight: 900,
        letterSpacing: '4px',
        color: '#00e5ff',
        textShadow: '0 0 20px rgba(0,229,255,0.7)',
        flexShrink: 0,
      }}>
        CYGNOVA<span style={{ fontSize: '8px', color: '#e7127e', verticalAlign: 'super', letterSpacing: '1.5px', marginLeft: '2px' }}>V6 ULTRA</span>
      </div>

      <Divider />

      {/* Mode Buttons */}
      {(['map','network','media','linear','orbital'] as const).map((m) => {
        const s = MODE_STYLES[m];
        const active = mode === m;
        return (
          <button key={m} onClick={() => onModeChange(m)} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            padding: '6px 14px',
            borderRadius: '4px',
            fontFamily: 'Orbitron, monospace',
            fontSize: '9px',
            fontWeight: 700,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            transition: 'all 0.3s',
            border: `1px solid ${active ? s.border.replace('0.4','0.9').replace('0.35','0.9') : s.border}`,
            flexShrink: 0,
            background: active ? s.activeBg : 'transparent',
            color: active ? s.color.replace('0.7','1') : s.color,
            boxShadow: active ? `0 0 16px ${s.activeGlow}` : 'none',
          }}>
            {s.label}
          </button>
        );
      })}

      <Divider />

      {/* Status Pills */}
      {apiOnline ? (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '5px',
          padding: '3px 9px', borderRadius: '20px',
          fontFamily: 'Rajdhani, sans-serif', fontSize: '10px', fontWeight: 600,
          letterSpacing: '.8px', whiteSpace: 'nowrap', flexShrink: 0,
          background: 'rgba(0,255,120,0.06)', border: '1px solid rgba(0,255,135,0.32)', color: '#00ff87',
        }}>
          <PulseDot color="#00ff87" />
          SYS LIVE
        </div>
      ) : (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '5px',
          padding: '3px 9px', borderRadius: '20px',
          fontFamily: 'Rajdhani, sans-serif', fontSize: '10px', fontWeight: 600,
          letterSpacing: '.8px', whiteSpace: 'nowrap', flexShrink: 0,
          background: 'rgba(255,0,40,0.05)', border: '1px solid rgba(255,50,80,0.35)', color: '#ff4060',
        }}>
          <PulseDot color="#ff4060" />
          API OFFLINE
        </div>
      )}

      <Divider />

      {/* Metrics */}
      {[
        { label: 'CPU',    value: `${metrics.cpu}%`,    warn: metrics.cpu > 80,  crit: metrics.cpu > 90 },
        { label: 'GPU',    value: `${metrics.gpu}%`,    warn: metrics.gpu > 80,  crit: metrics.gpu > 90 },
        { label: 'RAM',    value: `${metrics.ram}%`,    warn: metrics.ram > 75,  crit: metrics.ram > 88 },
        { label: 'NET',    value: `${Math.round((metrics.net||0)*1.2)}MB`, warn:false, crit:false },
        { label: 'TASKS',  value: metrics.tasks,        warn: false,             crit: false },
        { label: 'DUBBED', value: metrics.dubbed,       warn: false,             crit: false },
        { label: 'UPTIME', value: metrics.uptime,       warn: false,             crit: false, small: true },
      ].map((m) => (
        <div key={m.label} style={{ display:'flex', flexDirection:'column', alignItems:'center', minWidth:'46px', flexShrink:0 }}>
          <div style={{ fontSize:'7px', color:'rgba(0,180,255,0.6)', letterSpacing:'1px', textTransform:'uppercase', marginBottom:'2px' }}>
            {m.label}
          </div>
          <div style={{
            fontFamily: 'Orbitron, monospace',
            fontSize: m.small ? '10px' : '11px',
            fontWeight: 700,
            color: m.crit ? '#ff4060' : m.warn ? '#ffd43b' : '#00e5ff',
          }}>
            {m.value}
          </div>
        </div>
      ))}

      <div style={{ flex: 1 }} />

      {/* API Controls */}
      {[
        { label: '▶ START',   onClick: onStart,   bg: 'linear-gradient(45deg,#00ff87,#00b4aa)', glow: 'rgba(0,255,135,0.4)' },
        { label: '⏸ STOP',   onClick: onStop,    bg: 'linear-gradient(45deg,#ff4060,#ff1744)', glow: 'rgba(255,64,96,0.4)' },
        { label: '↺ RESTART', onClick: onRestart, bg: 'linear-gradient(45deg,#ffd43b,#ff8c00)', glow: 'rgba(255,212,59,0.4)' },
        { label: '⬇ FETCH',  onClick: onFetch,   bg: 'linear-gradient(45deg,#3c4ef5,#7b2fff)', glow: 'rgba(123,47,255,0.4)' },
      ].map((btn) => (
        <button
          key={btn.label}
          onClick={btn.onClick}
          onMouseEnter={e => {
            (e.currentTarget as HTMLButtonElement).style.transform='translateY(-1px)';
            (e.currentTarget as HTMLButtonElement).style.boxShadow=`0 0 15px ${btn.glow}`;
            (e.currentTarget as HTMLButtonElement).style.filter='brightness(1.15)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLButtonElement).style.transform='translateY(0)';
            (e.currentTarget as HTMLButtonElement).style.boxShadow='none';
            (e.currentTarget as HTMLButtonElement).style.filter='brightness(1)';
          }}
          style={{
            padding: '6px 12px',
            fontFamily: 'Rajdhani, sans-serif',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '1px',
            borderRadius: '4px',
            color: '#fff',
            cursor: 'pointer',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease',
            border: 'none',
            textTransform: 'uppercase',
            marginLeft: '5px',
            background: btn.bg,
            flexShrink: 0,
          }}
        >
          {btn.label}
        </button>
      ))}

      <style>{`
        @keyframes hdb { 0%,100%{opacity:1} 50%{opacity:.12} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
      `}</style>
    </div>
  );
};

function Divider() {
  return <div style={{ width:'1px', height:'30px', background:'rgba(0,80,180,0.2)', margin:'0 5px', flexShrink:0 }} />;
}

function PulseDot({ color }: { color: string }) {
  return (
    <div style={{
      width: '5px', height: '5px', borderRadius: '50%',
      background: color,
      boxShadow: `0 0 6px ${color}`,
      animation: 'hdb 1.2s ease-in-out infinite',
      flexShrink: 0,
    }} />
  );
}

export default ProcessHeader;
