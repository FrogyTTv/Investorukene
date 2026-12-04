import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AnimatedTabs } from '../rareui/animated-tab';
import { MONTH_LOG, WEEK_LOG, kr, type Entry } from '../../data';

const badge: Record<Entry['type'], string> = {
  'Kjøp': 'bg-[#EEF1F4] text-[#191923]',
  'Fast': 'bg-[#1C1D21] text-white',
  'Sparing': 'bg-[#D6E1FC] text-[#1F3BC0]',
  'Inntekt': 'bg-[#E3F2CF] text-[#3F6614]',
};

const cols = 'grid grid-cols-[minmax(0,1fr)_auto] items-center md:grid-cols-[minmax(200px,2fr)_repeat(3,minmax(100px,1fr))_minmax(110px,1fr)]';

export function MoneyLog() {
  const [period, setPeriod] = useState('uke');
  const rows = period === 'uke' ? WEEK_LOG : MONTH_LOG;

  return (
    <section id="aktivitet" className="overflow-hidden rounded-[20px] border border-[#E6E9EE] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex items-center gap-2.5">
          <h2 className="m-0 text-xl font-bold">Pengelogg</h2>
          <span className="rounded-full border border-[#C9D6FA] bg-[#EEF3FF] px-2.5 py-[3px] text-[13px] font-semibold text-[#2D4FEB]">{rows.length} poster</span>
        </div>
        {/* RareUI AnimatedTabs, restyled to Saldo: flat, no glass, selected = Saldo blue #2D4FEB */}
        <AnimatedTabs
          tabs={[{ id: 'uke', label: 'Uke' }, { id: 'maned', label: 'Måned' }]}
          activeTab={period}
          onChange={setPeriod}
          className="border-0 bg-[#EEF1F4] shadow-none backdrop-blur-none dark:bg-[#EEF1F4]"
          pillClassName="bg-[#2D4FEB] shadow-md dark:bg-[#2D4FEB] dark:shadow-md"
          activeTextClassName="text-white dark:text-white"
        />
      </div>

      <div role="table" aria-label="Pengelogg" className="text-[15px]">
        <div role="row" className={`${cols} bg-[#F6F8FB] text-[13px] font-semibold text-[#5A6752]`}>
          <span role="columnheader" className="px-4 py-3 sm:px-6">Hva</span>
          <span role="columnheader" className="hidden p-3 md:block">Kategori</span>
          <span role="columnheader" className="hidden p-3 md:block">Dato</span>
          <span role="columnheader" className="hidden p-3 md:block">Type</span>
          <span role="columnheader" className="px-4 py-3 text-right sm:px-6">Beløp</span>
        </div>
        <AnimatePresence initial={false}>
        {rows.map((r, i) => (
          <motion.div
            role="row"
            key={`${r.name}-${r.date}-${i}`}
            layout
            initial={{ opacity: 0, x: -16, height: 0 }}
            animate={{ opacity: 1, x: 0, height: 'auto' }}
            exit={{ opacity: 0, x: 16, height: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32, delay: i >= 6 ? (i - 6) * 0.03 : 0 }}
            whileHover="hover"
            className={`${cols} group overflow-hidden border-t border-[#EEF1F4] transition-colors hover:bg-[#F6F8FB]`}
          >
            <span role="cell" className="flex items-center gap-3 px-4 py-3.5 sm:px-6">
              <motion.span
                variants={{ hover: { scale: 1.12, rotate: -6 } }}
                transition={{ type: 'spring', stiffness: 700, damping: 30, mass: 0.6 }}
                className={`flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-[#1C1D21] transition-colors ${r.amount > 0 ? 'bg-[#97D24A]' : 'bg-[#D6E1FC] group-hover:bg-[#2D4FEB] group-hover:text-white'}`}
              >
                {r.name[0]}
              </motion.span>
              <span>
                <span className="block font-semibold">{r.name}</span>
                <span className="text-[13px] text-[#5A6752] md:hidden">{r.date} · {r.type}</span>
              </span>
            </span>
            <span role="cell" className="hidden px-3 py-3.5 text-[#5A6752] md:block">{r.cat}</span>
            <span role="cell" className="hidden px-3 py-3.5 tabular-nums md:block">{r.date}</span>
            <span role="cell" className="hidden px-3 py-3.5 md:block">
              <motion.span variants={{ hover: { scale: 1.06 } }} className={`inline-block rounded-full px-2.5 py-1 text-[13px] font-semibold ${badge[r.type]}`}>{r.type}</motion.span>
            </span>
            <span role="cell" className={`px-4 py-3.5 text-right font-bold tabular-nums sm:px-6 ${r.amount > 0 ? 'text-[#3F6614]' : 'text-[#B83A3A]'}`}>{kr(r.amount)}</span>
          </motion.div>
        ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
