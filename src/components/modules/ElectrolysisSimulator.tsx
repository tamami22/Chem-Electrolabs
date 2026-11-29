import { useState, useEffect, useRef } from 'react';
import {
  Zap,
  RotateCcw,
  ExternalLink,
  Flame,
  HelpCircle,
  Play,
  Square,
} from 'lucide-react';

export type ElectrolyteKey = 'cu' | 'cuA' | 'nacl' | 'na2' | 'mol';

interface ElectrolyteSystem {
  id: ElectrolyteKey;
  name: string;
  sub: string;
  liq: string;
  cats: [string, number][];
  ans: [string, number][];
  act?: number;
  cyc?: number;
  k: {
    eq: string;
    pr: 'Cu' | 'Na' | 'H2';
    e: number;
    ion: string | null;
    tag: string;
    nm: string;
    why: string;
  };
  a: {
    eq: string;
    pr: 'O2' | 'Cl2' | 'Cu2+';
    e: number;
    ion: string | null;
    tag: string;
    nm: string;
    why: string;
  };
  all: string;
}

const SYSTEMS: Record<ElectrolyteKey, ElectrolyteSystem> = {
  cu: {
    id: 'cu',
    name: 'CuSO₄ (larutan)',
    sub: 'elektrode karbon (inert)',
    liq: 'rgba(50,140,235,0.38)',
    cats: [['Cu²⁺', 7]],
    ans: [['SO₄²⁻', 7]],
    k: {
      eq: 'Cu²⁺ + 2e⁻ → Cu',
      pr: 'Cu',
      e: 2,
      ion: 'Cu²⁺',
      tag: 'Cu menempel',
      nm: 'Endapan tembaga (Cu)',
      why: 'Cu²⁺ lebih mudah direduksi daripada air, sehingga tembaga mengendap di katode.',
    },
    a: {
      eq: '2H₂O → O₂ + 4H⁺ + 4e⁻',
      pr: 'O2',
      e: 4,
      ion: null,
      tag: 'O₂ ↑',
      nm: 'Gas oksigen (O₂)',
      why: 'SO₄²⁻ sulit dioksidasi, jadi air yang teroksidasi. SO₄²⁻ hanya menumpuk (ion penonton) dan larutan jadi asam karena ada H⁺.',
    },
    all: '2CuSO₄ + 2H₂O → 2Cu + O₂ + 2H₂SO₄',
  },
  cuA: {
    id: 'cuA',
    name: 'CuSO₄ (larutan)',
    sub: 'elektrode tembaga (aktif)',
    liq: 'rgba(50,140,235,0.38)',
    cats: [['Cu²⁺', 7]],
    ans: [['SO₄²⁻', 7]],
    act: 1,
    cyc: 1,
    k: {
      eq: 'Cu²⁺ + 2e⁻ → Cu',
      pr: 'Cu',
      e: 2,
      ion: 'Cu²⁺',
      tag: 'Cu menempel',
      nm: 'Katode bertambah tebal (Cu)',
      why: 'Cu²⁺ direduksi dan menempel di katode.',
    },
    a: {
      eq: 'Cu → Cu²⁺ + 2e⁻',
      pr: 'Cu2+',
      e: 2,
      ion: null,
      tag: 'Anode menipis',
      nm: 'Anode Cu menipis (larut)',
      why: 'Elektrode aktif ikut bereaksi: logam Cu di anode lebih mudah teroksidasi daripada air atau SO₄²⁻. Cocok untuk penyepuhan dan pemurnian tembaga.',
    },
    all: 'Cu dari anode berpindah ke katode (konsentrasi Cu²⁺ tetap)',
  },
  nacl: {
    id: 'nacl',
    name: 'NaCl (larutan)',
    sub: 'elektrode karbon (inert)',
    liq: 'rgba(150,200,240,0.25)',
    cats: [['Na⁺', 7]],
    ans: [['Cl⁻', 7]],
    k: {
      eq: '2H₂O + 2e⁻ → H₂ + 2OH⁻',
      pr: 'H2',
      e: 2,
      ion: null,
      tag: 'H₂ ↑',
      nm: 'Gas hidrogen (H₂)',
      why: 'Na⁺ sangat sulit direduksi, jadi air yang direduksi. Na⁺ hanya menumpuk (ion penonton) dan larutan jadi basa karena ada OH⁻.',
    },
    a: {
      eq: '2Cl⁻ → Cl₂ + 2e⁻',
      pr: 'Cl2',
      e: 2,
      ion: 'Cl⁻',
      tag: 'Cl₂ ↑',
      nm: 'Gas klorin (Cl₂)',
      why: 'Cl⁻ lebih mudah dioksidasi daripada air, sehingga terbentuk gas klorin.',
    },
    all: '2NaCl + 2H₂O → H₂ + Cl₂ + 2NaOH',
  },
  na2: {
    id: 'na2',
    name: 'Na₂SO₄ (larutan)',
    sub: 'elektrode karbon (inert)',
    liq: 'rgba(150,200,240,0.25)',
    cats: [['Na⁺', 8]],
    ans: [['SO₄²⁻', 4]],
    k: {
      eq: '2H₂O + 2e⁻ → H₂ + 2OH⁻',
      pr: 'H2',
      e: 2,
      ion: null,
      tag: 'H₂ ↑',
      nm: 'Gas hidrogen (H₂)',
      why: 'Na⁺ sulit direduksi, jadi air yang direduksi menjadi H₂.',
    },
    a: {
      eq: '2H₂O → O₂ + 4H⁺ + 4e⁻',
      pr: 'O2',
      e: 4,
      ion: null,
      tag: 'O₂ ↑',
      nm: 'Gas oksigen (O₂)',
      why: 'SO₄²⁻ sulit dioksidasi, jadi air yang teroksidasi menjadi O₂. Perhatikan: gelembung H₂ dua kali lebih banyak dari O₂.',
    },
    all: '2H₂O → 2H₂ + O₂ (air terurai)',
  },
  mol: {
    id: 'mol',
    name: 'NaCl (leburan)',
    sub: 'elektrode karbon, tanpa air',
    liq: 'rgba(245,150,60,0.4)',
    cats: [['Na⁺', 7]],
    ans: [['Cl⁻', 7]],
    k: {
      eq: 'Na⁺ + e⁻ → Na',
      pr: 'Na',
      e: 1,
      ion: 'Na⁺',
      tag: 'Na terbentuk',
      nm: 'Logam natrium (Na)',
      why: 'Tidak ada air, jadi Na⁺ sendiri yang direduksi menjadi logam natrium.',
    },
    a: {
      eq: '2Cl⁻ → Cl₂ + 2e⁻',
      pr: 'Cl2',
      e: 2,
      ion: 'Cl⁻',
      tag: 'Cl₂ ↑',
      nm: 'Gas klorin (Cl₂)',
      why: 'Cl⁻ teroksidasi menjadi gas klorin.',
    },
    all: '2NaCl → 2Na + Cl₂',
  },
};

const EXPLANATIONS: Record<ElectrolyteKey, [string, string][]> = {
  cuA: [
    ['Ion terbentuk di larutan', 'CuSO₄ larut di air dan pecah menjadi ion Cu²⁺ (positif) dan SO₄²⁻ (negatif). Ion yang bebas bergerak inilah yang membawa arus listrik.'],
    ['Arus dinyalakan', 'Baterai membuat katode kelebihan elektron (negatif) dan anode kekurangan elektron (positif). Kation (merah) bergerak ke katode, anion (biru) ke anode.'],
    ['Kenapa Cu menempel di katode', 'Cu²⁺ tertarik ke katode lalu menangkap 2 elektron: Cu²⁺ + 2e⁻ → Cu. Ion yang larut berubah jadi atom Cu padat dan melekat di elektrode, jadi katode bertambah tebal. Menangkap elektron = reduksi.'],
    ['Kenapa anode mengikis', 'Baterai menyedot elektron dari anode. Atom Cu di permukaan anode melepas 2 elektron: Cu → Cu²⁺ + 2e⁻. Atom padat berubah jadi ion dan larut, jadi anode menipis. Melepas elektron = oksidasi.'],
    ['Kenapa Cu yang teroksidasi', 'Di anode ada 3 kandidat: logam Cu, air, dan SO₄²⁻. Cu paling mudah melepas elektron, jadi dia yang bereaksi. Elektrode yang ikut bereaksi disebut elektrode aktif.'],
    ['Hasil akhir', 'Cu²⁺ yang habis di katode diganti Cu²⁺ baru dari anode, jadi konsentrasi larutan tetap. Intinya tembaga berpindah dari anode ke katode. Prinsip ini dipakai untuk penyepuhan dan pemurnian logam.'],
  ],
  cu: [
    ['Ion terbentuk di larutan', 'CuSO₄ pecah menjadi Cu²⁺ dan SO₄²⁻ sehingga larutan menghantarkan listrik.'],
    ['Katode: Cu menempel', 'Cu²⁺ tertarik ke katode (−) dan menangkap 2 elektron: Cu²⁺ + 2e⁻ → Cu. Tembaga mengendap di katode.'],
    ['Anode: tidak mengikis', 'Elektrode karbon bersifat inert (tidak ikut bereaksi). Yang teroksidasi adalah air: 2H₂O → O₂ + 4H⁺ + 4e⁻, jadi muncul gelembung O₂.'],
    ['Hasil akhir', 'Cu²⁺ terus berkurang (larutan biru makin pudar) dan larutan menjadi asam karena ada H⁺. Bandingkan dengan pilihan elektrode tembaga (aktif) untuk melihat anode yang mengikis.'],
  ],
  nacl: [
    ['Ion di larutan', 'NaCl pecah menjadi Na⁺ dan Cl⁻. Di larutan juga ada air yang ikut bersaing bereaksi.'],
    ['Katode: air yang bereaksi', 'Na⁺ sangat sulit direduksi, jadi air yang menerima elektron: 2H₂O + 2e⁻ → H₂ + 2OH⁻. Muncul gas H₂ dan OH⁻ (basa).'],
    ['Anode: Cl⁻ teroksidasi', 'Cl⁻ melepas elektron menjadi gas klorin: 2Cl⁻ → Cl₂ + 2e⁻.'],
    ['Hasil akhir', 'Na⁺ dan OH⁻ tertinggal di larutan sebagai NaOH. Inilah dasar pembuatan NaOH, Cl₂, dan H₂ di industri.'],
  ],
  na2: [
    ['Ion di larutan', 'Na₂SO₄ pecah menjadi Na⁺ dan SO₄²⁻. Keduanya sulit bereaksi, jadi air yang akan bereaksi.'],
    ['Katode', 'Na⁺ tidak direduksi. Air yang direduksi: 2H₂O + 2e⁻ → H₂ + 2OH⁻ (gas H₂).'],
    ['Anode', 'SO₄²⁻ tidak teroksidasi. Air yang teroksidasi: 2H₂O → O₂ + 4H⁺ + 4e⁻ (gas O₂).'],
    ['Kenapa H₂ dua kali lebih banyak', 'Untuk jumlah elektron yang sama, 4 e⁻ menghasilkan 2 H₂ di katode tetapi hanya 1 O₂ di anode. Jadi perbandingan gas H₂ : O₂ = 2 : 1. Intinya air terurai.'],
  ],
  mol: [
    ['Leburan, bukan larutan', 'NaCl dilelehkan tanpa air, jadi hanya ada Na⁺ dan Cl⁻. Tidak ada air yang ikut bersaing.'],
    ['Katode', 'Na⁺ langsung menangkap elektron: Na⁺ + e⁻ → Na. Terbentuk logam natrium.'],
    ['Anode', 'Cl⁻ melepas elektron: 2Cl⁻ → Cl₂ + 2e⁻. Terbentuk gas klorin.'],
    ['Hasil akhir', 'Natrium murni hanya bisa dibuat dari leburan, karena di larutan air yang akan direduksi lebih dulu.'],
  ],
};

interface Ion {
  l: string;
  s: number; // 1: kation, -1: anion
  w: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Bubble {
  x: number;
  y: number;
  r: number;
  c: string;
  vy: number;
}

const W = 700;
const H = 400;
const CX = 150;
const AX = 550;
const EW = 22;
const TOP = 70;
const BOT = 325;
const LIQ = 150;
const GAS_COLORS: Record<string, string> = {
  H2: '#8fc8ff',
  O2: '#ff8f85',
  Cl2: '#c9e24a',
};

export default function ElectrolysisSimulator() {
  const [currentKey, setCurrentKey] = useState<ElectrolyteKey>('cu');
  const [isOn, setIsOn] = useState(false);
  const [voltage, setVoltage] = useState(3);
  const [kCount, setKCount] = useState(0);
  const [aCount, setACount] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Mutable refs for high-fps canvas animation without re-render lag
  const stateRef = useRef({
    currentKey: 'cu' as ElectrolyteKey,
    isOn: false,
    voltage: 3,
    ions: [] as Ion[],
    bubbles: [] as Bubble[],
    dep: 0,
    eros: 0,
    qk: 0,
    qa: 0,
    nk: 0,
    na: 0,
    ph: 0,
  });

  // Keep stateRef synced with React state
  useEffect(() => {
    stateRef.current.isOn = isOn;
    stateRef.current.voltage = voltage;
  }, [isOn, voltage]);

  const rnd = (a: number, b: number) => a + Math.random() * (b - a);

  const mkIon = (l: string, s: number, x?: number, y?: number): Ion => ({
    l,
    s,
    w: l.length * 6.5 + 10,
    x: x != null ? x : rnd(CX + EW + 40, AX - 40),
    y: y != null ? y : rnd(LIQ + 20, BOT - 15),
    vx: 0,
    vy: 0,
  });

  const initSimState = (keyToSet: ElectrolyteKey) => {
    const sys = SYSTEMS[keyToSet];
    const s = stateRef.current;
    s.currentKey = keyToSet;
    s.ions = [];
    s.bubbles = [];
    s.dep = 0;
    s.eros = 0;
    s.qk = 0;
    s.qa = 0;
    s.nk = 0;
    s.na = 0;
    s.ph = 0;

    sys.cats.forEach(([label, count]) => {
      for (let i = 0; i < count; i++) {
        s.ions.push(mkIon(label, 1));
      }
    });

    sys.ans.forEach(([label, count]) => {
      for (let i = 0; i < count; i++) {
        s.ions.push(mkIon(label, -1));
      }
    });
  };

  const handleSelectElectrolyte = (key: ElectrolyteKey) => {
    setCurrentKey(key);
    setIsOn(false);
    initSimState(key);
    setKCount(0);
    setACount(0);
  };

  const handleReset = () => {
    setIsOn(false);
    initSimState(currentKey);
    setKCount(0);
    setACount(0);
  };

  const handleToggleCurrent = () => {
    setIsOn((prev) => !prev);
  };

  // Canvas render & animation loop
  useEffect(() => {
    initSimState(currentKey);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const addBubble = (x: number, c: string) => {
      stateRef.current.bubbles.push({
        x: x + rnd(-4, 4),
        y: rnd(LIQ + 50, BOT - 10),
        r: rnd(2.5, 4.5),
        c,
        vy: rnd(0.6, 1.2),
      });
    };

    const triggerProduct = (side: 'k' | 'a') => {
      const s = stateRef.current;
      const sys = SYSTEMS[s.currentKey];
      const r = side === 'k' ? sys.k : sys.a;
      const fk = CX + EW + s.dep;
      const fa = AX + s.eros;

      if (side === 'k') {
        s.nk++;
        setKCount(s.nk);
      } else {
        s.na++;
        setACount(s.na);
      }

      if (r.ion) {
        let candidateIndex = -1;
        for (let i = 0; i < s.ions.length; i++) {
          const ion = s.ions[i];
          if (ion.l === r.ion) {
            if (candidateIndex === -1) {
              candidateIndex = i;
            } else if (side === 'k' ? ion.x < s.ions[candidateIndex].x : ion.x > s.ions[candidateIndex].x) {
              candidateIndex = i;
            }
          }
        }

        if (candidateIndex !== -1) {
          if (sys.cyc) {
            s.ions.splice(candidateIndex, 1);
          } else {
            s.ions[candidateIndex].x = rnd(CX + EW + 60, AX - 60);
            s.ions[candidateIndex].y = rnd(LIQ + 20, BOT - 15);
          }
        }
      }

      if (GAS_COLORS[r.pr]) {
        addBubble(side === 'k' ? fk : fa, GAS_COLORS[r.pr]);
      }

      if (r.pr === 'Cu' || r.pr === 'Na') {
        s.dep = Math.min(s.dep + (r.pr === 'Cu' ? 0.45 : 0.3), 24);
      }

      if (r.pr === 'Cu2+') {
        s.eros = Math.min(s.eros + 0.45, 16);
        s.ions.push(mkIon('Cu²⁺', 1, fa - 12, rnd(LIQ + 30, BOT - 30)));
      }
    };

    const step = () => {
      const s = stateRef.current;
      const sys = SYSTEMS[s.currentKey];
      const fk = CX + EW + s.dep;
      const fa = AX + s.eros;
      const sp = s.isOn ? 0.35 + s.voltage * 0.22 : 0;

      s.ions.forEach((i) => {
        i.vx += rnd(-0.3, 0.3);
        i.vy += rnd(-0.3, 0.3);
        i.vx *= 0.85;
        i.vy *= 0.85;
        i.x += i.vx - i.s * sp;
        i.y += i.vy;
        i.x = Math.max(fk + i.w / 2 + 2, Math.min(fa - i.w / 2 - 2, i.x));
        i.y = Math.max(LIQ + 12, Math.min(BOT - 12, i.y));
      });

      if (s.isOn) {
        const c = s.voltage * 0.025;
        s.qk += c;
        s.qa += c;
        s.ph += 1 + s.voltage * 0.5;

        if (s.qk >= sys.k.e) {
          s.qk -= sys.k.e;
          triggerProduct('k');
        }
        if (s.qa >= sys.a.e) {
          s.qa -= sys.a.e;
          triggerProduct('a');
        }
      }

      s.bubbles.forEach((b) => {
        b.y -= b.vy + (s.isOn ? s.voltage * 0.1 : 0);
        b.x += rnd(-0.4, 0.4);
      });
      s.bubbles = s.bubbles.filter((b) => b.y > LIQ + 2);
    };

    const draw = () => {
      const s = stateRef.current;
      const sys = SYSTEMS[s.currentKey];
      const fk = CX + EW + s.dep;

      ctx.clearRect(0, 0, W, H);

      // Beaker liquid
      ctx.fillStyle = sys.liq;
      ctx.fillRect(62, LIQ, 576, BOT + 35 - LIQ);

      // Glass Beaker Outline
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(60, 110);
      ctx.lineTo(60, 360);
      ctx.lineTo(640, 360);
      ctx.lineTo(640, 110);
      ctx.stroke();

      // Electrodes (Cathode at CX, Anode at AX)
      const copperColor = '#b87333';
      const inertColor = '#475569';

      // Katode (-)
      ctx.fillStyle = sys.act ? copperColor : inertColor;
      ctx.fillRect(CX, TOP, EW, BOT - TOP);

      // Anode (+) with erosion
      ctx.fillStyle = sys.act ? copperColor : inertColor;
      ctx.fillRect(AX + s.eros, TOP, EW - s.eros, BOT - TOP);

      // Endapan pada Katode
      if (s.dep > 0) {
        ctx.fillStyle = sys.k.pr === 'Na' ? '#cbd5e1' : '#c8662c';
        ctx.fillRect(CX + EW, LIQ, s.dep, BOT - LIQ);
      }

      // Circuit Wires: Anode -> Battery -> Cathode
      const P: [number, number][] = [
        [AX + EW / 2, TOP],
        [AX + EW / 2, 30],
        [390, 30],
        [310, 30],
        [CX + EW / 2, 30],
        [CX + EW / 2, TOP],
      ];

      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(P[0][0], P[0][1]);
      ctx.lineTo(P[1][0], P[1][1]);
      ctx.lineTo(P[2][0], P[2][1]);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(P[3][0], P[3][1]);
      ctx.lineTo(P[4][0], P[4][1]);
      ctx.lineTo(P[5][0], P[5][1]);
      ctx.stroke();

      // Battery DC Box
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 2;
      ctx.fillRect(310, 14, 80, 32);
      ctx.strokeRect(310, 14, 80, 32);

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 16px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('−', 324, 30);
      ctx.fillText('+', 376, 30);
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.fillText(`${s.voltage} V`, 350, 30);

      // Electrons animation on wire
      if (s.isOn) {
        let L = 0;
        const seg: number[] = [];
        for (let i = 0; i < P.length - 1; i++) {
          const d = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]);
          seg.push(d);
          L += d;
        }

        for (let k = 0; k < 14; k++) {
          let d = ((k * L) / 14 + s.ph) % L;
          let i = 0;
          while (d > seg[i] && i < seg.length - 1) {
            d -= seg[i];
            i++;
          }
          const t = d / seg[i];
          const x = P[i][0] + (P[i + 1][0] - P[i][0]) * t;
          const y = P[i][1] + (P[i + 1][1] - P[i][1]) * t;
          if (y === 30 && x > 310 && x < 390) continue;

          ctx.fillStyle = '#f5c518';
          ctx.strokeStyle = '#a07800';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, 2 * Math.PI);
          ctx.fill();
          ctx.stroke();
        }

        ctx.fillStyle = '#64748b';
        ctx.font = 'bold 12px system-ui, sans-serif';
        ctx.fillText('← e⁻ mengalir', 230, 18);
      }

      // Ions Pills
      ctx.font = 'bold 11px system-ui, sans-serif';
      s.ions.forEach((i) => {
        const w = i.w;
        const h = 18;
        ctx.fillStyle = i.s > 0 ? '#ef4444' : '#2563eb';
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(i.x - w / 2, i.y - h / 2, w, h, 8);
        } else {
          ctx.rect(i.x - w / 2, i.y - h / 2, w, h);
        }
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.fillText(i.l, i.x, i.y + 0.5);
      });

      // Gas Bubbles
      s.bubbles.forEach((b) => {
        ctx.fillStyle = b.c;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, 2 * Math.PI);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = 'rgba(255,255,255,0.7)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Product Tags Above Liquid
      ctx.font = 'bold 13px system-ui, sans-serif';
      if (s.nk > 0) {
        ctx.fillStyle = '#dc2626';
        ctx.fillText(sys.k.tag, fk + 40, LIQ - 10);
      }
      if (s.na > 0) {
        ctx.fillStyle = '#2563eb';
        ctx.fillText(sys.a.tag, AX - 30, LIQ - 10);
      }

      // Electrode Pole Labels
      ctx.font = 'bold 13px system-ui, sans-serif';
      ctx.fillStyle = '#dc2626';
      ctx.fillText('Katode (−) · Reduksi', CX + EW / 2, 384);
      ctx.fillStyle = '#2563eb';
      ctx.fillText('Anode (+) · Oksidasi', AX + EW / 2, 384);

      // Status Note in Middle
      ctx.fillStyle = '#64748b';
      ctx.font = '12px system-ui, sans-serif';
      ctx.fillText(
        s.isOn
          ? '⚡ Arus aktif: Kation (+) bergerak ke Katode (−), Anion (−) ke Anode (+)'
          : 'Arus mati: ion bergerak acak bebas (gerak Brown)',
        350,
        135
      );
    };

    const animRef = { id: 0 };
    const loop = () => {
      step();
      draw();
      animRef.id = requestAnimationFrame(loop);
    };

    animRef.id = requestAnimationFrame(loop);

    return () => {
      if (animRef.id) {
        cancelAnimationFrame(animRef.id);
      }
    };
  }, [currentKey]);

  const activeSystem = SYSTEMS[currentKey];
  const explanations = EXPLANATIONS[currentKey];

  return (
    <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 sm:p-7 shadow-xs space-y-6">
      {/* Header Bagian Laboratorium Virtual */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
            <Zap className="w-3.5 h-3.5 text-amber-600" />
            <span>Praktikum Digital Interaktif</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>⚡ Simulasi Sel Elektrolisis</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
            Amati bagaimana energi listrik searah (DC) memicu perpindahan elektron, migrasi ion kation/anion, dan pembentukan produk di elektrode secara langsung.
          </p>
        </div>

        <a
          href="/simulasi/elektrolisis.html"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-300 transition-colors shadow-2xs self-start sm:self-auto min-h-[44px]"
          title="Buka simulasi di tab peramban terpisah"
        >
          <ExternalLink className="w-4 h-4 text-slate-600" />
          <span>Buka Layar Penuh</span>
        </a>
      </div>

      {/* 1. Pemilihan Zat Elektrolit & Elektrode */}
      <div className="space-y-2.5">
        <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">
          1. Pilih Sistem Elektrolit &amp; Jenis Elektrode:
        </label>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(SYSTEMS) as ElectrolyteKey[]).map((key) => {
            const sys = SYSTEMS[key];
            const isSelected = currentKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleSelectElectrolyte(key)}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all min-h-[44px] cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20 ring-2 ring-sky-300'
                    : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
                }`}
              >
                <span>{sys.name}</span>
                <span className="text-[11px] opacity-80 font-medium">({sys.sub})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Kontrol Daya & Kanvas Simulasi */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleToggleCurrent}
              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-white font-extrabold text-xs shadow-sm transition-all min-h-[44px] cursor-pointer ${
                isOn
                  ? 'bg-rose-600 hover:bg-rose-700'
                  : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              {isOn ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
              <span>{isOn ? 'Matikan Arus' : 'Nyalakan Arus'}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-300 transition-colors shadow-2xs min-h-[44px] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-slate-500" />
              <span>Ulangi (Reset)</span>
            </button>
          </div>

          <div className="flex items-center gap-3 min-w-[200px]">
            <label htmlFor="voltage-slider" className="text-xs font-bold text-slate-700 whitespace-nowrap">
              Tegangan: <strong className="text-sky-700 font-mono text-sm">{voltage} V</strong>
            </label>
            <input
              id="voltage-slider"
              type="range"
              min={1}
              max={6}
              step={1}
              value={voltage}
              onChange={(e) => setVoltage(Number(e.target.value))}
              aria-label="Tegangan Baterai"
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Kanvas Grafis Interaktif */}
        <div className="overflow-x-auto rounded-2xl border-2 border-slate-200 bg-white p-2">
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            className="w-full min-w-[560px] h-auto block rounded-xl bg-slate-900/5 mx-auto"
            aria-label="Kanvas Simulasi Bejana Sel Elektrolisis"
          />
        </div>

        {/* Legenda Representasi Visual */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 pt-1 px-1">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500 inline-block shrink-0" />
            <span>Kation (+)</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-blue-600 inline-block shrink-0" />
            <span>Anion (−)</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-amber-400 inline-block shrink-0 border border-amber-600" />
            <span>Elektron (e⁻)</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full border border-sky-400 bg-sky-100 inline-block shrink-0" />
            <span>Gelembung Gas (H₂ / O₂ / Cl₂)</span>
          </span>
        </div>
      </div>

      {/* 3. Panel Reaksi Elektrode (Katode & Anode) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Kartu Katode */}
        <div className="p-4 sm:p-5 rounded-2xl bg-rose-50/70 border border-rose-200 text-left space-y-2">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-rose-600 text-white">
              KATODE (−)
            </span>
            <span className="text-xs font-bold text-rose-900">Reaksi Reduksi</span>
          </div>
          <div className="font-mono font-bold text-rose-950 text-sm sm:text-base pt-1">
            {activeSystem.k.eq}
          </div>
          <p className="text-xs text-rose-900 leading-relaxed">{activeSystem.k.why}</p>
          <div className="pt-2 border-t border-rose-200 text-xs font-bold text-rose-800">
            {activeSystem.k.nm}: <span className="font-mono text-sm">{kCount}</span> satuan
          </div>
        </div>

        {/* Kartu Anode */}
        <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/70 border border-blue-200 text-left space-y-2">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-blue-600 text-white">
              ANODE (+)
            </span>
            <span className="text-xs font-bold text-blue-900">Reaksi Oksidasi</span>
          </div>
          <div className="font-mono font-bold text-blue-950 text-sm sm:text-base pt-1">
            {activeSystem.a.eq}
          </div>
          <p className="text-xs text-blue-900 leading-relaxed">{activeSystem.a.why}</p>
          <div className="pt-2 border-t border-blue-200 text-xs font-bold text-blue-800">
            {activeSystem.a.nm}: <span className="font-mono text-sm">{aCount}</span> satuan
          </div>
        </div>
      </div>

      {/* 4. Persamaan Reaksi Total */}
      <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 text-center space-y-1">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
          Persamaan Reaksi Total Sel
        </span>
        <div className="font-mono font-extrabold text-slate-900 text-xs sm:text-sm">
          {activeSystem.all}
        </div>
      </div>

      {/* 5. Bagian "Kenapa ini terjadi?" & "Ingat 3 Hal Ini" */}
      <div className="space-y-4">
        {/* Penjelasan Langkah-demi-Langkah */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-sky-600" />
            <span>Kenapa ini terjadi? • {activeSystem.name} ({activeSystem.sub})</span>
          </h3>
          <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
            {explanations.map(([title, desc], idx) => (
              <li key={idx}>
                <strong className="text-slate-900">{title}:</strong> {desc}
              </li>
            ))}
          </ol>
        </div>

        {/* 3 Hal Penting */}
        <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-950 text-xs leading-relaxed space-y-2">
          <h4 className="font-extrabold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-amber-600" />
            <span>Ingat 3 Prinsip Dasar Sel Elektrolisis:</span>
          </h4>
          <ul className="list-disc pl-5 space-y-1 text-amber-900">
            <li>
              <strong>Katode</strong> terhubung ke kutub <strong>negatif (−)</strong> baterai &rarr; menarik <strong>kation (+)</strong>, di sini selalu terjadi <strong>reduksi</strong>.
            </li>
            <li>
              <strong>Anode</strong> terhubung ke kutub <strong>positif (+)</strong> baterai &rarr; menarik <strong>anion (−)</strong>, di sini selalu terjadi <strong>oksidasi</strong>.
            </li>
            <li>
              Elektron mengalir melalui kabel eksternal dari <strong>anode &rarr; baterai &rarr; katode</strong>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
