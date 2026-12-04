import { motion } from 'motion/react';
import { Card, CardTitle } from './Card';

export function BalanceChart() {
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
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: 'easeInOut' }}
        />
        <motion.g initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1, duration: 0.4 }}>
          <path d="M210 177 L560 200" fill="none" stroke="#2D4FEB" strokeWidth="2" strokeDasharray="6 6" />
          <circle cx="210" cy="177" r="6" fill="#2D4FEB" stroke="#fff" strokeWidth="2" />
          <rect x="222" y="148" width="74" height="24" rx="12" fill="#1C1D21" />
          <text x="259" y="164" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">300 kr</text>
        </motion.g>
      </svg>
    </Card>
  );
}
