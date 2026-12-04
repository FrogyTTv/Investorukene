import { motion } from 'motion/react';
import { Card, CardTitle } from './Card';
import { DAILY_BUDGET, TODAY_INDEX, WEEK_PLAN } from '../../data';

export function WeekPlan() {
  return (
    <Card id="ukeplan" className="flex-[1_1_300px]">
      <CardTitle right={<span className="text-[13px] text-[#5A6752]">{DAILY_BUDGET} kr per dag</span>}>Ukeplan</CardTitle>
      <ul className="m-0 mt-3 flex list-none flex-col gap-1 p-0">
        {WEEK_PLAN.map(({ day, spent }, i) => {
          const over = spent !== null && spent > DAILY_BUDGET;
          const pct = spent === null ? 0 : Math.min(100, (spent / DAILY_BUDGET) * 100);
          return (
            <motion.li
              key={day}
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className={'flex items-center gap-3 rounded-[10px] px-2.5 py-1.5 transition-colors ' + (i === TODAY_INDEX ? 'bg-[#EEF3FF] outline-[1.5px] outline-[#2D4FEB] outline-solid' : 'hover:bg-[#F6F8FB]')}
            >
              <span className="flex w-9 items-center gap-1 text-sm font-semibold">
                {day}
                {i === TODAY_INDEX && (
                  <span className="relative flex size-1.5" aria-label="i dag">
                    <motion.span className="absolute inset-0 rounded-full bg-[#2D4FEB]" animate={{ scale: [1, 2.4], opacity: [0.7, 0] }} transition={{ duration: 1.4, repeat: Infinity }} />
                    <span className="relative size-1.5 rounded-full bg-[#2D4FEB]" />
                  </span>
                )}
              </span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#EEF1F4]">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: over ? '#D24A4A' : '#97D24A' }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${pct}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.06, type: 'spring', stiffness: 90, damping: 18 }}
                />
              </div>
              <span className="w-[84px] text-right text-sm tabular-nums">
                {spent === null ? '–' : spent} / {DAILY_BUDGET}
              </span>
            </motion.li>
          );
        })}
      </ul>
    </Card>
  );
}
