import { memo, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LiquidTooltip } from '../rareui/liquid-tooltip';
import { Card, CardTitle } from './Card';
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

type Day = { key: string; inYear: boolean; text: string; bg: string; isToday: boolean };

// The grid only re-renders when the year changes (memo). Cells use plain CSS hover, so 371 cells stay cheap.
const Grid = memo(function Grid({ weeks, onHover }: { weeks: Day[][]; onHover: (t: string | null) => void }) {
  return (
    <div className="flex gap-[2px]" onMouseLeave={() => onHover(null)}>
      {weeks.map((days, w) => (
        <div key={w} className="flex flex-1 flex-col gap-[2px]">
          {days.map((d) =>
            d.inYear ? (
              <span
                key={d.key}
                onMouseEnter={() => onHover(d.text)}
                className="block aspect-square w-full cursor-pointer rounded-[2px] transition-transform duration-75 ease-out hover:relative hover:z-10 hover:scale-150"
                style={{ background: d.bg, outline: d.isToday ? '2px solid #1C1D21' : undefined, outlineOffset: d.isToday ? 1 : undefined }}
              />
            ) : (
              <span key={d.key} className="block aspect-square w-full" />
            ),
          )}
        </div>
      ))}
    </div>
  );
});

export function Heatmap() {
  const [year, setYear] = useState(TODAY.getFullYear());
  const [hovered, setHovered] = useState<string | null>(null);

  const weeks = useMemo<Day[][]>(() => {
    const lead = (new Date(year, 0, 1).getDay() + 6) % 7; // Monday first
    return Array.from({ length: 53 }, (_, w) =>
      Array.from({ length: 7 }, (_, d) => {
        const idx = w * 7 + d - lead;
        const date = new Date(year, 0, 1 + idx);
        const inYear = idx >= 0 && date.getFullYear() === year;
        const v = inYear ? dayValue(year, idx, date) : null;
        return {
          key: `${w}-${d}`,
          inYear,
          bg: color(v),
          text: `${date.getDate()}.${date.getMonth() + 1}.${year}: ${label(v)}`,
          isToday: date.getTime() === TODAY.getTime(),
        };
      }),
    );
  }, [year]);

  const yearBtn =
    'flex size-10 cursor-pointer items-center justify-center rounded-[9px] border-0 bg-transparent transition duration-150 ease-out hover:scale-110 hover:bg-[#D6E1FC] hover:text-[#2D4FEB] active:scale-90 disabled:scale-100 disabled:cursor-default disabled:bg-transparent disabled:text-inherit disabled:opacity-30';

  return (
    <Card id="pengekartet">
      <CardTitle
        right={
          <div className="flex items-center gap-1 rounded-xl border border-[#E1E5EB] p-[3px]">
            <LiquidTooltip text="Forrige år">
              <button type="button" aria-label="Forrige år" onClick={() => setYear(year - 1)} className={yearBtn}>
                <ChevronLeft size={16} aria-hidden />
              </button>
            </LiquidTooltip>
            <span className="min-w-11 text-center text-[15px] font-bold">{year}</span>
            <LiquidTooltip text="Neste år">
              <button type="button" aria-label="Neste år" disabled={year >= TODAY.getFullYear()} onClick={() => setYear(year + 1)} className={yearBtn}>
                <ChevronRight size={16} aria-hidden />
              </button>
            </LiquidTooltip>
          </div>
        }
      >
        Pengekartet – pluss og minus hver dag
      </CardTitle>

      <div className="mt-4 overflow-x-auto">
        <div className="flex min-w-[520px] flex-col gap-2" role="img" aria-label={`Kart over pluss- og minusdager i ${year}`}>
          <div className="flex justify-between pr-5 text-[13px] text-[#5A6752]">
            {MONTHS.map((m) => <span key={m}>{m}</span>)}
          </div>
          <Grid weeks={weeks} onHover={setHovered} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#5A6752]">
        <span className="min-h-5 font-semibold text-[#191923]" aria-live="polite">
          {hovered ?? <span className="font-normal text-[#5A6752]">Grønt = du brukte mindre enn planen. Rødt = du brukte mer.</span>}
        </span>
        <span className="flex items-center gap-1">
          Minus
          {SCALE.map((c) => <span key={c} className="size-[13px] rounded-[3px]" style={{ background: c }} />)}
          Pluss
        </span>
      </div>
    </Card>
  );
}
