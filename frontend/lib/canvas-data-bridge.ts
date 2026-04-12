/**
 * Canvas Data Bridge
 * Converts backend process snapshot data into canvas visualization formats
 */

export interface ProcessSnapshot {
  status: string;
  timestamp: string;
  topology: {
    nodes: Array<{
      id: string;
      label: string;
      short_label?: string;
      group: string;
      detail?: string;
      x: number;
      y: number;
    }>;
    edges: Array<{
      id: string;
      source: string;
      target: string;
      kind?: string;
    }>;
  };
  counts: {
    active: number;
    queued: number;
    downloading: number;
    processing: number;
    completed: number;
    error: number;
    dubbing: number;
    subtitle: number;
  };
  health: {
    connection_state: string;
    cpu_percent: number;
    ram_percent: number;
    gpu_percent: number;
    disk_free_gb: number;
    latency_p95_ms: number;
    active_tts_engine: string;
    available_tts_engines: number;
  };
  pipeline?: {
    active_stage: string;
    stages: Array<{
      id: string;
      label: string;
      task_count: number;
      active: boolean;
      avg_progress: number;
    }>;
  };
  tasks?: Array<{
    task_id: string;
    title: string;
    status: string;
    mode: string;
    stage_id: string;
    progress: number;
    speed: string;
    eta: string;
  }>;
}

// Phase colors matching CYGNOVA design
export const PHASE_COLORS = {
  0: '#ff4060', // core - red
  1: '#4c6ef5', // interface - blue
  2: '#2ec27e', // detect - green
  3: '#20c997', // download - teal
  4: '#ffd43b', // ai - yellow
  5: '#e7127e', // dubbing - pink
  6: '#c084fc', // advanced - purple
  7: '#00e5ff', // output - cyan
};

// Node icons
export const NODE_ICONS = {
  core: '⚛',
  ui: '🖥',
  api: '🔌',
  queue: '📋',
  detection: '🔍',
  browser: '🌐',
  download: '⚡',
  ai: '🤖',
  subtitle: '📝',
  tts: '🗣',
  dubbing: '🎬',
  storage: '📦',
  monitoring: '📊',
  output: '🎥',
};

/**
 * Convert backend snapshot to visualization state
 */
export const convertSnapshotToVizState = (
  snapshot: ProcessSnapshot,
  activeNodeIds: Set<string> = new Set()
): {
  nodes: Array<any>;
  edges: Array<any>;
  metrics: any;
  taskCounts: any;
} => {
  // Convert nodes
  const nodes = snapshot.topology.nodes.map((node, idx) => {
    const phaseNum = Math.floor(idx / 6); // Approximate phase from topology
    const isActive = activeNodeIds.has(node.id);

    return {
      id: node.id,
      label: node.label,
      icon: NODE_ICONS[node.group as keyof typeof NODE_ICONS] || '⚙',
      phase: phaseNum < 8 ? phaseNum : 0,
      x: node.x,
      y: node.y,
      color: PHASE_COLORS[phaseNum as keyof typeof PHASE_COLORS] || '#00e5ff',
      active: isActive,
      hover: false,
      burst: isActive ? 1 : 0,
      group: node.group,
      detail: node.detail,
    };
  });

  // Convert edges
  const edges = snapshot.topology.edges.map((edge) => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
    kind: edge.kind,
    active: activeNodeIds.has(edge.source) || activeNodeIds.has(edge.target),
  }));

  // Extract metrics
  const metrics = {
    cpu: snapshot.health.cpu_percent,
    gpu: snapshot.health.gpu_percent,
    ram: snapshot.health.ram_percent,
    net: snapshot.health.disk_free_gb, // Using disk as a proxy
    latency: snapshot.health.latency_p95_ms,
    connectionState: snapshot.health.connection_state,
  };

  // Task counts
  const taskCounts = {
    active: snapshot.counts.active,
    queued: snapshot.counts.queued,
    downloading: snapshot.counts.downloading,
    processing: snapshot.counts.processing,
    completed: snapshot.counts.completed,
    error: snapshot.counts.error,
    dubbing: snapshot.counts.dubbing,
    subtitle: snapshot.counts.subtitle,
  };

  return { nodes, edges, metrics, taskCounts };
};

/**
 * Determine which nodes should spawn particles based on active tasks
 */
export const getActiveNodeIdsFromTasks = (tasks: any[] = []): Set<string> => {
  const activeNodeIds = new Set<string>();

  tasks.forEach((task) => {
    // Map task stages to node IDs
    const stageToNodeMap: Record<string, string[]> = {
      download: ['download'],
      subtitle: ['subtitle', 'tts'],
      translation: ['tts'],
      dubbing: ['dubbing'],
      lipsync: ['dubbing'],
      finalizing: ['output'],
    };

    const nodeIds = stageToNodeMap[task.stage_id] || [];
    nodeIds.forEach((id) => activeNodeIds.add(id));
  });

  return activeNodeIds;
};

/**
 * Calculate particle spawn hints from pipeline progress
 */
export const getPipelineParticleHints = (pipeline: any = null): Array<{
  sourceId: string;
  targetId: string;
  weight: number;
}> => {
  if (!pipeline?.stages) return [];

  return pipeline.stages
    .filter((stage: any) => stage.active)
    .map((stage: any) => {
      // Map stage to edge
      const stageToEdgeMap: Record<string, [string, string]> = {
        download: ['download', 'ai'],
        subtitle: ['ai', 'tts'],
        translation: ['tts', 'dubbing'],
        dubbing: ['dubbing', 'output'],
      };

      const edge = stageToEdgeMap[stage.id];
      return {
        sourceId: edge?.[0] || 'core',
        targetId: edge?.[1] || 'output',
        weight: (stage.avg_progress || 0) / 100,
      };
    });
};

/**
 * Format metrics for HUD display
 */
export const formatMetrics = (metrics: any) => ({
  cpu: `${Math.round(metrics.cpu)}%`,
  gpu: `${Math.round(metrics.gpu)}%`,
  ram: `${Math.round(metrics.ram)}%`,
  net: `${Math.round(metrics.net)}GB`,
  latency: `${Math.round(metrics.latency)}ms`,
});

/**
 * Get status color based on health
 */
export const getHealthColor = (value: number, thresholds = { warning: 70, critical: 90 }): string => {
  if (value >= thresholds.critical) return '#ff4060'; // Red
  if (value >= thresholds.warning) return '#ffd43b'; // Yellow
  return '#00ff87'; // Green
};

/**
 * Create phase label positions
 */
export const getPhaseLabels = (): Array<{ id: number; name: string; color: string; x: number }> => {
  const phaseNames = [
    { name: 'CORE', color: '#ff4060' },
    { name: 'INTERFACE', color: '#4c6ef5' },
    { name: 'DETECT', color: '#2ec27e' },
    { name: 'DOWNLOAD', color: '#20c997' },
    { name: 'AI BRAIN', color: '#ffd43b' },
    { name: 'DUBBING', color: '#e7127e' },
    { name: 'ADVANCED', color: '#c084fc' },
    { name: 'OUTPUT', color: '#00e5ff' },
  ];

  const phaseXPositions = [30, 210, 390, 570, 750, 930, 1110, 1290];

  return phaseNames.map((phase, idx) => ({
    id: idx,
    name: phase.name,
    color: phase.color,
    x: phaseXPositions[idx] || 0,
  }));
};

export default {
  convertSnapshotToVizState,
  getActiveNodeIdsFromTasks,
  getPipelineParticleHints,
  formatMetrics,
  getHealthColor,
  getPhaseLabels,
};
