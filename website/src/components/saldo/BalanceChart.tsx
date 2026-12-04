import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const POINTS = [
  { x: 40, y: 20, day: '1. des', kr: '2 400 kr' },
  { x: 95, y: 46, day: '2. des', kr: '2 060 kr' },
  { x: 150, y: 62, day: '3. des', kr: '1 840 kr' },
  { x: 210, y: 177, day: '4. des', kr: '300 kr' },
];
import { Card, CardTitle } from './Card';

export function BalanceChart() {
  const [hover, setHover] = useState<number | null>(null);
  const p = hover === null ? null : POINTS[hover];
  return (
    <Card className="flex-[999_1_300px]">
      <CardTitle right={<span className="text-[13px] text-[#5A6752]">Lønn 16. des</span>}>Saldograf – desember</CardTitle>
      <svg
        role="img"
        aria-label="Saldoen går ned fra 2 400 kr til 300 kr fram til i dag. Planen viser 0 kr dagen før lønn."
        viewBox="0 0 600 220"
        className="mt-3 h-auto w-full"
      >
        <g stroke="#EEF1F4" strokeWidth="1">
          {[20, 80, 140, 200].map((y) => <line key={y} x1="40" y1={y} x2="590" y2={y} />)}
        </g>
        <g fontSize="11" fill="#5A6752">
          <text x="0" y="24">2 400</text>
          <text x="0" y="84">1 600</text>
          <text x="6" y="144">800</text>
          <text x="20" y="204">0</text>
          <text x="40" y="216">1.</text>
          <text x="204" y="216">4.</text>
          <text x="556" y="216">16.</text>
        </g>
        <motion.path
          d="M40 20 L95 46 L150 62 L210 177" fill="none" stroke="#2D4FEB" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.g initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.45, duration: 0.25 }}>
          <path d="M210 177 L560 200" fill="none" stroke="#2D4FEB" strokeWidth="2" strokeDasharray="6 6" />
          <circle cx="210" cy="177" r="6" fill="#2D4FEB" stroke="#fff" strokeWidth="2" />
          <rect x="222" y="148" width="74" height="24" rx="12" fill="#1C1D21" />
          <text x="259" y="164" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">300 kr</text>
        </motion.g>
        {POINTS.map((pt, i) => (
          <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} className="cursor-pointer">
            <circle cx={pt.x} cy={pt.y} r="16" fill="transparent" />
            <motion.circle cx={pt.x} cy={pt.y} fill="#2D4FEB" stroke="#fff" strokeWidth="2" initial={{ r: 0 }} animate={{ r: hover === i ? 7 : 4 }} transition={{ type: 'spring', stiffness: 700, damping: 30 }} />
          </g>
        ))}
        <AnimatePresence>
          {p && (
            <motion.g key={p.day} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.1 }} pointerEvents="none">
              <line x1={p.x} y1={p.y} x2={p.x} y2="200" stroke="#2D4FEB" strokeOpacity="0.3" strokeDasharray="3 3" />
              <rect x={p.x + 12} y={p.y - 2} width="92" height="38" rx="10" fill="#1C1D21" />
              <text x={p.x + 22} y={p.y + 14} fontSize="11" fill="#B9BCC6">{p.day}</text>
              <text x={p.x + 22} y={p.y + 29} fontSize="13" fontWeight="700" fill="#fff">{p.kr}</text>
            </motion.g>
          )}
        </AnimatePresence>
      </svg>
    </Card>
  );
}
