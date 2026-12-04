import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { LiquidTooltip } from '../rareui/liquid-tooltip';
import { Card, CardTitle } from './Card';
import { HOVER } from './motion';
import { TODAY, dayValue, type Heat } from '../../data';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Des'];
// Green = spent less than planned, red = spent more. Darker = bigger difference.
const SCALE = ['#A83434', '#D24A4A', '#EBA9A9', '#EEF1F4', '#D3EBB2', '#97D24A', '#5E8F22'];

function color(v: Heat) {
  if (v === null) return '#F6F7F9';
  if (v > 0.65) return SCALE[6];
  if (v > 0.35) return SCALE[5];
  if (v > 0.12) return SCALE[4];
  if (v < -0.65) return SCALE[0];
  if (v < -0.35) return SCALE[1];
  if (v < -0.12) return SCALE[2];
  return SCALE[3];
}

function label(v: Heat) {
  if (v === null) return 'Ikke ennå';
  const kr = Math.round(Math.abs(v) * 120);
  if (Math.abs(v) <= 0.12) return 'På planen';
  return v > 0 ? `${kr} kr under planen` : `${kr} kr over planen`;
}

export function Heatmap() {
  const [year, setYear] = useState(TODAY.getFullYear());

  const weeks = useMemo(() => {
    const lead = (new Date(year, 0, 1).getDay() + 6) % 7; // Monday first
    return Array.from({ length: 53 }, (_, w) =>
      Array.from({ length: 7 }, (_, d) => {
        const idx = w * 7 + d - lead;
        const date = new Date(year, 0, 1 + idx);
        const inYear = idx >= 0 && date.getFullYear() === year;
        const v = inYear ? dayValue(year, idx, date) : null;
        return { key: `${w}-${d}`, inYear, v, date, isToday: date.getTime() === TODAY.getTime() };
      }),
    );
  }, [year]);

  return (
    <Card id="pengekartet">
      <CardTitle
        right={
          <div className="flex items-center gap-1 rounded-xl border border-[#E1E5EB] p-[3px]">
            <motion.button whileTap={{ scale: 0.85, x: -2 }} type="button" aria-label="Forrige år" onClick={() => setYear(year - 1)} className="flex size-10 cursor-pointer items-center justify-center rounded-[9px] border-0 bg-transparent transition-colors hover:bg-[#D6E1FC] hover:text-[#2D4FEB]">
              <ChevronLeft size={16} aria-hidden />
            </motion.button>
            <span className="min-w-11 overflow-hidden text-center text-[15px] font-bold">
              <motion.span key={year} className="inline-block" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}>{year}</motion.span>
            </span>
            <motion.button whileTap={{ scale: 0.85, x: 2 }} type="button" aria-label="Neste år" disabled={year >= TODAY.getFullYear()} onClick={() => setYear(year + 1)} className="flex size-10 cursor-pointer items-center justify-center rounded-[9px] border-0 bg-transparent transition-colors hover:bg-[#D6E1FC] hover:text-[#2D4FEB] disabled:cursor-default disabled:bg-transparent disabled:text-inherit disabled:opacity-30">
              <ChevronRight size={16} aria-hidden />
            </motion.button>
          </div>
        }
      >
        Pengekartet – pluss og minus hver dag
      </CardTitle>

      <div className="mt-4 overflow-x-auto">
        <div className="flex min-w-[520px] flex-col gap-2">
          <div className="flex justify-between pr-5 text-[13px] text-[#5A6752]">
            {MONTHS.map((m) => <span key={m}>{m}</span>)}
          </div>
          <div role="img" aria-label={`Kart over pluss- og minusdager i ${year}`} className="flex gap-[2px]">
            {weeks.map((days, w) => (
              <motion.div
                key={`${year}-${w}`}
                className="flex flex-1 flex-col gap-[2px]"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: w * 0.005, type: 'spring', stiffness: 420, damping: 26 }}
              >
                {days.map((d) =>
                  d.inYear ? (
                    <LiquidTooltip key={d.key} className="block w-full" text={`${d.date.getDate()}.${d.date.getMonth() + 1}: ${label(d.v)}`}>
                      <motion.span
                        whileHover={{ scale: 1.6, zIndex: 10, borderRadius: 4 }}
                        transition={HOVER}
                        className="relative block aspect-square w-full cursor-pointer rounded-[2px]"
                        style={{
                          background: color(d.v),
                          outline: d.isToday ? '2px solid #1C1D21' : undefined,
                          outlineOffset: d.isToday ? 1 : undefined,
                        }}
                      />
                    </LiquidTooltip>
                  ) : (
                    <span key={d.key} className="block aspect-square w-full" />
                  ),
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#5A6752]">
        <span>
          Grønt = du brukte mindre enn planen. Rødt = du brukte mer. <a href="#hjelp" className="text-[#2D4FEB]">Les mer</a>
        </span>
        <span className="flex items-center gap-1">
          Minus
          {SCALE.map((c, i) => (
            <motion.span key={c} className="size-[13px] rounded-[3px]" style={{ background: c }} initial={{ scale: 0 }} whileInView={{ scale: 1, transition: { delay: 0.15 + i * 0.03, type: 'spring', stiffness: 500, damping: 20 } }} viewport={{ once: true }} transition={HOVER} whileHover={{ scale: 1.4 }} />
          ))}
          Pluss
        </span>
      </div>
    </Card>
  );
}
