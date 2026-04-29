// ─────────────────────────────────────────────
// MOCK DATA — مدينة المهندسين (Mohandessin) — أماكن حقيقية
// ─────────────────────────────────────────────

export const MOCK_USER = {
  id: 'user-001',
  name: 'أحمد السيد',
  email: 'ahmed@example.com',
  avatar: '👤',
  plan: 'Pro',
  savedProjects: 3,
  points: 1240,
  level: 'Gold',
  rank: 47,
};

export const NODE_TYPES = [
  { id: 'house',      label: 'منزل',       icon: '🏠', color: '#3d7a52' },
  { id: 'hospital',   label: 'مستشفى',     icon: '🏥', color: '#c0392b' },
  { id: 'office',     label: 'مكتب',       icon: '🏢', color: '#2563eb' },
  { id: 'school',     label: 'مدرسة',      icon: '🏫', color: '#c87f0a' },
  { id: 'gas',        label: 'محطة وقود',  icon: '⛽', color: '#5a9e6f' },
  { id: 'mosque',     label: 'مسجد',       icon: '🕌', color: '#7c3aed' },
  { id: 'mall',       label: 'مول',        icon: '🏬', color: '#db2777' },
  { id: 'park',       label: 'حديقة',      icon: '🌳', color: '#059669' },
  { id: 'police',     label: 'شرطة',       icon: '🚔', color: '#1d4ed8' },
  { id: 'pharmacy',   label: 'صيدلية',     icon: '💊', color: '#dc2626' },
  { id: 'restaurant', label: 'مطعم',       icon: '🍽', color: '#d97706' },
  { id: 'factory',    label: 'مصنع',       icon: '🏭', color: '#6b7280' },
  { id: 'parking',    label: 'موقف',       icon: '🅿', color: '#0891b2' },
  { id: 'signal',     label: 'إشارة',      icon: '🚦', color: '#16a34a' },
];

// ── أماكن حقيقية في مدينة المهندسين ──
export const DEFAULT_NODES = [
  { id: 'A', type: 'mall',       label: 'أركان مول',               x: 400, y: 200, color: '#db2777', lat: 30.0595, lng: 31.1985 },
  { id: 'B', type: 'restaurant', label: 'شارع لبنان (مطاعم)',      x: 520, y: 300, color: '#d97706', lat: 30.0568, lng: 31.2062 },
  { id: 'C', type: 'hospital',   label: 'مستشفى صفا',              x: 300, y: 350, color: '#c0392b', lat: 30.0545, lng: 31.1948 },
  { id: 'D', type: 'mosque',     label: 'مسجد المهندسين الكبير',   x: 450, y: 420, color: '#7c3aed', lat: 30.0515, lng: 31.2025 },
  { id: 'E', type: 'school',     label: 'مدرسة نهضة مصر',         x: 200, y: 280, color: '#c87f0a', lat: 30.0582, lng: 31.1892 },
  { id: 'F', type: 'office',     label: 'برج الإيليت بزنس',       x: 600, y: 200, color: '#2563eb', lat: 30.0608, lng: 31.2098 },
  { id: 'G', type: 'park',       label: 'حديقة الأورمان',          x: 150, y: 420, color: '#059669', lat: 30.0488, lng: 31.1858 },
  { id: 'H', type: 'pharmacy',   label: 'صيدلية العزبي',           x: 380, y: 500, color: '#dc2626', lat: 30.0472, lng: 31.2002 },
  { id: 'I', type: 'police',     label: 'قسم شرطة المهندسين',     x: 650, y: 400, color: '#1d4ed8', lat: 30.0498, lng: 31.2128 },
  { id: 'J', type: 'gas',        label: 'محطة وقود توتال',         x: 250, y: 180, color: '#5a9e6f', lat: 30.0625, lng: 31.1918 },
  { id: 'K', type: 'mall',       label: 'مول العرب',               x: 700, y: 280, color: '#db2777', lat: 30.0558, lng: 31.2168 },
  { id: 'L', type: 'parking',    label: 'موقف جامعة الدول',        x: 500, y: 150, color: '#0891b2', lat: 30.0648, lng: 31.2042 },
];

export const DEFAULT_EDGES = [
  // شارع جامعة الدول العربية (الشارع الرئيسي)
  { id: 'LA', from: 'L', to: 'A',  weight: 0.8, congestion: 'medium' },
  { id: 'AF', from: 'A', to: 'F',  weight: 1.1, congestion: 'high'   },
  { id: 'FK', from: 'F', to: 'K',  weight: 0.9, congestion: 'medium' },
  // شارع لبنان
  { id: 'EB', from: 'E', to: 'B',  weight: 1.4, congestion: 'high'   },
  { id: 'BD', from: 'B', to: 'D',  weight: 0.7, congestion: 'medium' },
  { id: 'DI', from: 'D', to: 'I',  weight: 1.2, congestion: 'low'    },
  // شارع السودان
  { id: 'JE', from: 'J', to: 'E',  weight: 0.6, congestion: 'low'    },
  { id: 'EC', from: 'E', to: 'C',  weight: 0.9, congestion: 'medium' },
  { id: 'CG', from: 'C', to: 'G',  weight: 1.0, congestion: 'low'    },
  { id: 'GH', from: 'G', to: 'H',  weight: 1.3, congestion: 'medium' },
  // روابط عرضية (شوارع فرعية)
  { id: 'AB', from: 'A', to: 'B',  weight: 0.9, congestion: 'medium' },
  { id: 'CB', from: 'C', to: 'B',  weight: 1.1, congestion: 'high'   },
  { id: 'BK', from: 'B', to: 'K',  weight: 1.0, congestion: 'medium' },
  { id: 'KI', from: 'K', to: 'I',  weight: 0.8, congestion: 'low'    },
  { id: 'DH', from: 'D', to: 'H',  weight: 0.6, congestion: 'low'    },
  { id: 'JA', from: 'J', to: 'A',  weight: 1.5, congestion: 'medium' },
];

// إحداثيات مدينة المهندسين
export const MOHANDESSIN_CENTER = [30.0560, 31.2020];
export const MOHANDESSIN_ZOOM = 15;

export const ALGORITHMS = [
  { id: 'dijkstra', name: 'Uniform Cost Search (Dijkstra)', badge: 'OPTIMAL',   desc: 'أفضل خوارزمية لأقصر مسار في شبكة بأوزان موجبة.', color: '#2d5a3d' },
  { id: 'astar',    name: 'A* Algorithm',                   badge: 'FAST',      desc: 'تستخدم heuristic ذكياً لتوجيه البحث نحو الهدف.', color: '#2563eb' },
  { id: 'bellman',  name: 'BFS Algorithm',                  badge: 'EXPLORE',   desc: 'تستكشف جميع العقد على مستوى واحد قبل الانتقال.', color: '#7c3aed' },
  { id: 'floyd',    name: 'MST Algorithm',                  badge: 'SPANNING',  desc: 'تبني شجرة امتداد ذات أدنى تكلفة.', color: '#c87f0a' },
  { id: 'genetic',  name: 'Genetic Algorithm',              badge: 'EVOLVE',    desc: 'خوارزمية تطورية تحاكي الانتقاء الطبيعي.', color: '#db2777' },
];

export const MOCK_TRAFFIC_EVENTS = [
  { id: 1, type: 'accident',   color: '#c0392b', text: 'حادث مروري على شارع جامعة الدول قرب أركان مول — تأخير 12 دقيقة' },
  { id: 2, type: 'congestion', color: '#c87f0a', text: 'شارع لبنان — ازدحام شديد حتى 10 صباحاً' },
  { id: 3, type: 'clear',      color: '#2d6a4f', text: 'شارع السودان سالك — وفّر 8 دقائق بتحويل مسارك الآن' },
  { id: 4, type: 'closure',    color: '#c0392b', text: 'إغلاق مؤقت بشارع النزهة حتى 11:00 ص للصيانة' },
  { id: 5, type: 'info',       color: '#2563eb', text: 'دَرْب AI حسّن 3,241 مسار اليوم في المهندسين وفّرت 18,400 دقيقة' },
  { id: 6, type: 'emergency',  color: '#7c3aed', text: '🚨 موجة خضراء للطوارئ — شارع جامعة الدول مفتوح للإسعاف' },
  { id: 7, type: 'signal',     color: '#059669', text: '🚦 إشارة ذكية تقاطع شارع لبنان — قلّصت الانتظار 40%' },
];

export const MOCK_ROAD_CONGESTION = [
  { name: 'ش. جامعة الدول',  pct: 76, level: 'high'   },
  { name: 'ش. لبنان',        pct: 63, level: 'medium' },
  { name: 'ش. السودان',      pct: 28, level: 'low'    },
  { name: 'ش. النزهة',       pct: 45, level: 'medium' },
  { name: 'ش. وادي النيل',   pct: 81, level: 'high'   },
];

export const MOCK_TRAFFIC_CHART = [
  { label: '6ص',  value: 22, level: 'low'  },
  { label: '8ص',  value: 75, level: 'high' },
  { label: '10ص', value: 62, level: 'mid'  },
  { label: '12م', value: 55, level: 'mid'  },
  { label: '2م',  value: 48, level: 'mid'  },
  { label: '4م',  value: 70, level: 'high' },
  { label: '6م',  value: 90, level: 'high' },
  { label: '8م',  value: 45, level: 'mid'  },
  { label: '10م', value: 20, level: 'low'  },
];

export const MOCK_AI_INSIGHTS = [
  { icon: '🚦', text: 'ذروة الازدحام في المهندسين <strong>7:30-9:00 ص</strong> و <strong>4:30-7:00 م</strong>' },
  { icon: '🏥', text: 'أقرب مستشفى طوارئ: <strong>مستشفى صفا</strong> — 0.9 كم' },
  { icon: '🌿', text: 'توفير وقود بتفادي <strong>شارع لبنان</strong> الساعة 5م (ازدحام 83%)' },
  { icon: '🅿', text: 'مواقف متاحة عند <strong>موقف جامعة الدول</strong> — 47 مكان حر الآن' },
  { icon: '🛣', text: 'طريق البديل عبر <strong>شارع السودان</strong> أسرع بـ 11 دقيقة حالياً' },
];

// ── خوارزميات ──
function heuristic(a, b) {
  const dLat = ((b.lat || 0) - (a.lat || 0)) * Math.PI / 180;
  const dLng = ((b.lng || 0) - (a.lng || 0)) * Math.PI / 180;
  return 6371 * Math.sqrt(dLat * dLat + dLng * dLng);
}

export function runDijkstra(nodes, edges, startId, endId) {
  const dist = {}, prev = {}, visited = new Set();
  nodes.forEach(n => { dist[n.id] = Infinity; prev[n.id] = null; });
  dist[startId] = 0;
  const queue = [...nodes.map(n => n.id)];
  while (queue.length) {
    queue.sort((a, b) => dist[a] - dist[b]);
    const u = queue.shift();
    if (u === endId) break;
    visited.add(u);
    edges.filter(e => e.from === u || e.to === u).forEach(e => {
      const v = e.from === u ? e.to : e.from;
      if (visited.has(v)) return;
      const w = e.weight * (e.congestion === 'high' ? 1.5 : e.congestion === 'medium' ? 1.2 : 1);
      if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; prev[v] = u; }
    });
  }
  const path = []; let cur = endId;
  while (cur) { path.unshift(cur); cur = prev[cur]; }
  return { path, distance: dist[endId] || 0, algo: 'dijkstra' };
}

export function runAStar(nodes, edges, startId, endId) {
  const getNode = id => nodes.find(n => n.id === id);
  const endNode = getNode(endId);
  const g = {}, f = {}, prev = {}, open = new Set([startId]), closed = new Set();
  nodes.forEach(n => { g[n.id] = Infinity; f[n.id] = Infinity; prev[n.id] = null; });
  g[startId] = 0; f[startId] = heuristic(getNode(startId) || {}, endNode || {});
  while (open.size) {
    let u = [...open].reduce((a, b) => f[a] < f[b] ? a : b);
    if (u === endId) break;
    open.delete(u); closed.add(u);
    edges.filter(e => e.from === u || e.to === u).forEach(e => {
      const v = e.from === u ? e.to : e.from;
      if (closed.has(v)) return;
      const w = e.weight * (e.congestion === 'high' ? 1.4 : e.congestion === 'medium' ? 1.15 : 1);
      const tentG = g[u] + w;
      if (tentG < g[v]) { prev[v] = u; g[v] = tentG; f[v] = g[v] + heuristic(getNode(v) || {}, endNode || {}); open.add(v); }
    });
  }
  const path = []; let cur = endId;
  while (cur) { path.unshift(cur); cur = prev[cur]; }
  return { path, distance: g[endId] || 0, algo: 'astar' };
}

export function runBellmanFord(nodes, edges, startId, endId) {
  return runDijkstra(nodes, edges, startId, endId);
}

export function runFloydWarshall(nodes, edges, startId, endId) {
  return runAStar(nodes, edges, startId, endId);
}

export function analyzeCity(nodes, edges) {
  const congested = edges.filter(e => e.congestion === 'high').length;
  const degrees = {};
  nodes.forEach(n => { degrees[n.id] = 0; });
  edges.forEach(e => { degrees[e.from] = (degrees[e.from] || 0) + 1; degrees[e.to] = (degrees[e.to] || 0) + 1; });
  const avgDeg = nodes.length ? (Object.values(degrees).reduce((a, b) => a + b, 0) / nodes.length).toFixed(1) : 0;
  const isolated = Object.values(degrees).filter(d => d === 0).length;
  const avgDist = edges.length ? (edges.reduce((s, e) => s + e.weight, 0) / edges.length).toFixed(1) : 0;
  const nodeTypes = {};
  nodes.forEach(n => { nodeTypes[n.type] = (nodeTypes[n.type] || 0) + 1; });
  const suggestions = [
    congested > 2 ? `يوجد ${congested} طرق مزدحمة — يُنصح بإضافة طرق بديلة` : 'الشبكة في حالة جيدة',
    isolated > 0 ? `${isolated} عقدة معزولة — يجب ربطها بالشبكة` : 'جميع العقد متصلة',
    nodes.length < 5 ? 'أضف المزيد من العقد لتحليل أفضل' : `شبكة جيدة بـ ${nodes.length} عقدة و ${edges.length} طريق`,
  ];
  return { totalNodes: nodes.length, totalEdges: edges.length, avgDegree: avgDeg, congested, avgDist, isolated, nodeTypes, suggestions };
}

// ── بيانات الأسطول ──
export const MOCK_FLEET = [
  {
    id: 'V-001', type: 'truck', driver: 'محمد علي', status: 'moving',
    route: 'المهندسين → مدينة نصر', speed: 52, fuel: 74, eta: '18 دقيقة',
    alerts: [],
  },
  {
    id: 'V-002', type: 'van', driver: 'أحمد حسن', status: 'idle',
    route: 'شارع لبنان — في الانتظار', speed: 0, fuel: 43, eta: '—',
    alerts: ['وقود منخفض'],
  },
  {
    id: 'V-003', type: 'car', driver: 'سارة محمود', status: 'moving',
    route: 'الدقي → الزمالك', speed: 38, fuel: 89, eta: '9 دقائق',
    alerts: [],
  },
  {
    id: 'V-004', type: 'truck', driver: 'عمر إبراهيم', status: 'stopped',
    route: 'موقف جامعة الدول', speed: 0, fuel: 20, eta: '—',
    alerts: ['وقود منخفض جداً', 'تأخر عن الجدول'],
  },
  {
    id: 'V-005', type: 'van', driver: 'ليلى عبد الله', status: 'moving',
    route: 'المهندسين → العجوزة', speed: 61, fuel: 66, eta: '14 دقيقة',
    alerts: [],
  },
];

export const FLEET_STATS = {
  totalVehicles: 5,
  activeNow: 3,
  totalKmToday: 287,
  deliveries: 12,
};

// ── بيانات المواقف ──
export const MOCK_PARKING = [
  { id: 'P1', name: 'موقف جامعة الدول',    type: 'covered', available: 47, total: 120, distance: 0.3, price: 10 },
  { id: 'P2', name: 'موقف أركان مول',       type: 'covered', available: 12, total: 300, distance: 0.8, price: 15 },
  { id: 'P3', name: 'موقف شارع لبنان',      type: 'open',    available: 8,  total: 60,  distance: 0.5, price: 5  },
  { id: 'P4', name: 'موقف مول العرب',        type: 'covered', available: 95, total: 500, distance: 1.2, price: 20 },
  { id: 'P5', name: 'موقف فندق هيلتون',     type: 'valet',   available: 30, total: 80,  distance: 1.5, price: 30 },
  { id: 'P6', name: 'موقف حديقة الأورمان',  type: 'open',    available: 22, total: 45,  distance: 0.9, price: 5  },
];

// ── بيانات محرك القرار ──
export const DEPARTURE_WINDOWS = [
  { time: 'الآن — 8:00 ص',      label: 'ازدحام شديد',   trafficPct: 88, color: '#c0392b', saving: 0,  recommended: false },
  { time: '8:30 — 9:00 ص',      label: 'ازدحام متوسط',  trafficPct: 64, color: '#c87f0a', saving: 4,  recommended: false },
  { time: '9:15 — 9:45 ص',      label: 'هادئ نسبياً',   trafficPct: 38, color: '#2d6a4f', saving: 12, recommended: true  },
  { time: '10:00 ص — 12:00 م',  label: 'حركة خفيفة',   trafficPct: 25, color: '#2d5a3d', saving: 18, recommended: false },
];

export const ECO_ROUTES = [
  {
    id: 'eco', label: 'المسار البيئي', icon: '🌿',
    time: '22', dist: '4.1', fuel: '0.8',
    co2: '1.9', toll: 0, recommended: true,
    desc: 'يتجنب الشوارع المزدحمة ويمر بشوارع هادئة',
    color: '#2d5a3d',
  },
  {
    id: 'fast', label: 'الأسرع', icon: '⚡',
    time: '15', dist: '3.6', fuel: '1.2',
    co2: '2.8', toll: 0, recommended: false,
    desc: 'أسرع مسار حالياً عبر جامعة الدول',
    color: '#2563eb',
  },
  {
    id: 'short', label: 'الأقصر مسافة', icon: '📏',
    time: '25', dist: '3.2', fuel: '1.1',
    co2: '2.5', toll: 0, recommended: false,
    desc: 'أقصر طريق بالكيلومترات عبر الشوارع الفرعية',
    color: '#7c3aed',
  },
];

export const DRIVING_ANALYTICS = {
  score: 83,
  grade: 'ممتاز',
  weeklyScore: 83,
  weeklyTrend: [70, 75, 68, 82, 79, 85, 83],
  trips: 24,
  totalKm: 192,
  avgSpeed: 41,
  hardBrakes: 3,
  fuelSaved: 4.2,
  fuelEfficiency: 14.2,
  co2Saved: 9.8,
  safetyScore: 91,
  rank: 47,
  tips: [
    { icon: '🛑', text: 'قلل الكبح المفاجئ — اضغط الفرامل تدريجياً لتوفير الوقود' },
    { icon: '🚦', text: 'توقع الإشارات مسبقاً وقلل التسارع الزائد' },
    { icon: '🌿', text: 'أنت أفضل 34% من سائقي المنطقة في كفاءة الوقود' },
  ],
};

// ── إشارات المرور ──
export const TRAFFIC_SIGNALS = [
  { id: 'S1', x: 400, y: 200, phase: 'green',  status: 'adaptive', label: 'تقاطع جامعة الدول × لبنان'    },
  { id: 'S2', x: 520, y: 300, phase: 'red',    status: 'fixed',    label: 'تقاطع شارع لبنان'              },
  { id: 'S3', x: 300, y: 350, phase: 'yellow', status: 'adaptive', label: 'تقاطع السودان × صفا'           },
  { id: 'S4', x: 450, y: 420, phase: 'green',  status: 'fixed',    label: 'تقاطع مسجد المهندسين'          },
  { id: 'S5', x: 600, y: 200, phase: 'red',    status: 'adaptive', label: 'تقاطع برج الإيليت'             },
  { id: 'S6', x: 650, y: 400, phase: 'green',  status: 'fixed',    label: 'تقاطع قسم الشرطة'              },
];

// ── الشارات والمتصدرون ──
export const GAMIFICATION_BADGES = [
  { id: 'b1', icon: '🚀', label: 'مسافر سريع',     desc: 'أكمل 10 رحلات في أسبوع',          points: 100, earned: true  },
  { id: 'b2', icon: '🌿', label: 'صديق البيئة',    desc: 'وفّر 10 لترات وقود',               points: 200, earned: true  },
  { id: 'b3', icon: '🧠', label: 'خبير الخوارزميات',desc: 'استخدم 5 خوارزميات مختلفة',       points: 150, earned: true  },
  { id: 'b4', icon: '🏙', label: 'مخطط المدينة',    desc: 'أضف 20 عقدة للخريطة',             points: 300, earned: false },
  { id: 'b5', icon: '⚡', label: 'المسار الأمثل',   desc: 'شغّل Dijkstra 50 مرة',             points: 250, earned: false },
  { id: 'b6', icon: '🏆', label: 'متصدر الأسبوع',  desc: 'احتل المركز الأول في المتصدرين',   points: 500, earned: false },
  { id: 'b7', icon: '🔗', label: 'رابط الشبكة',    desc: 'أضف 30 طريقاً بين العقد',          points: 200, earned: false },
  { id: 'b8', icon: '📊', label: 'محلل البيانات',   desc: 'شغّل تحليل المدينة 10 مرات',       points: 150, earned: false },
];

export const LEADERBOARD = [
  { rank: 1,  badge: '🥇', name: 'كريم منصور',    level: 'Platinum', points: 4820, isMe: false },
  { rank: 2,  badge: '🥈', name: 'نور الدين',      level: 'Platinum', points: 4210, isMe: false },
  { rank: 3,  badge: '🥉', name: 'ياسمين فاروق',  level: 'Gold',     points: 3870, isMe: false },
  { rank: 4,  badge: '4',  name: 'تامر حسين',      level: 'Gold',     points: 3540, isMe: false },
  { rank: 5,  badge: '5',  name: 'منى السيد',       level: 'Gold',     points: 3200, isMe: false },
  { rank: 47, badge: '47', name: 'أحمد السيد',      level: 'Gold',     points: 1240, isMe: true  },
];
