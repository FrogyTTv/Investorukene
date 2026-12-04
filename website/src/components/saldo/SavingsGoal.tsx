import { motion } from 'motion/react';
import { Card, CardTitle } from './Card';
import { HOVER } from './motion';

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
        <motion.div
          className="absolute top-0 -translate-x-1/2 text-sm font-bold whitespace-nowrap"
          initial={{ left: '0%', opacity: 0 }}
          whileInView={{ left: `${pct}%`, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 140, damping: 22 }}
        >
          {pct} % samlet ▾
        </motion.div>
        <div className="h-3 overflow-hidden rounded-full bg-[#EEF1F4]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Sparemål">
          <motion.div
            className="relative h-full overflow-hidden rounded-full bg-[#2D4FEB]"
            initial={{ width: 0 }}
            whileInView={{ width: `${pct}%` }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 140, damping: 22 }}
          >
            <motion.span
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              animate={{ left: ['-35%', '110%'] }}
              transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
            />
          </motion.div>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-4">
        {facts.map(([k, v], i) => (
          <motion.div key={k} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0, transition: { delay: 0.08 + i * 0.04 } }} viewport={{ once: true }} transition={HOVER} whileHover={{ y: -2 }} className="rounded-xl p-2 -m-2 transition-colors hover:bg-[#F6F8FB]">
            <div className="text-[13px] text-[#5A6752]">{k}</div>
            <div className="text-[21px] font-bold">{v}</div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}
