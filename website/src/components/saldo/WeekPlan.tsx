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
            <li
              key={day}
              className={'flex items-center gap-3 rounded-[10px] px-2.5 py-1.5 ' + (i === TODAY_INDEX ? 'bg-[#EEF3FF] outline-[1.5px] outline-[#2D4FEB] outline-solid' : '')}
            >
              <span className="w-9 text-sm font-semibold">{day}</span>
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
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
