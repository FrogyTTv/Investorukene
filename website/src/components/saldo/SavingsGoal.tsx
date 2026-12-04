import { motion } from 'motion/react';
import { Card, CardTitle } from './Card';

const goal = 20000;
const saved = 15000;
const pct = Math.round((saved / goal) * 100);

const facts = [
  ['Mål', '20 000 kr'],
  ['Samlet', '15 000 kr'],
  ['Igjen', '5 000 kr'],
  ['Spar per uke', '625 kr'],
  ['Ferdig', 'Om 8 uker'],
];

export function SavingsGoal() {
  return (
    <Card id="sparemal">
      <CardTitle right={<span className="text-[15px] font-semibold">15 000 / 20 000 kr</span>}>Sparemål: Ny PC</CardTitle>
      <div className="relative mt-4 pt-[30px]">
        <div className="absolute top-0 -translate-x-1/2 text-sm font-bold whitespace-nowrap" style={{ left: `${pct}%` }}>
          {pct} % samlet ▾
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-[#EEF1F4]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Sparemål">
          <motion.div
            className="h-full rounded-full bg-[#2D4FEB]"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ type: 'spring', stiffness: 60, damping: 18 }}
          />
        </div>
      </div>
      <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-4">
        {facts.map(([k, v]) => (
          <div key={k}>
            <div className="text-[13px] text-[#5A6752]">{k}</div>
            <div className="text-[21px] font-bold">{v}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}
