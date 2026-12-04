import { memo, useMemo, useState, type CSSProperties } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LiquidTooltip } from '../rareui/liquid-tooltip';
import { Card, CardTitle } from './Card';
import { TODAY, dayValue, type Heat } from '../../data';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Des'];
// Shade by amount: small = light, big = deep. Each step: [fill, border].
const GREENS = [['#D3EBB2', '#A9D57A'], ['#97D24A', '#76AE2E'], ['#5E8F22', '#45701A']];
const REDS = [['#EBA9A9', '#DB7C7C'], ['#D24A4A', '#B33636'], ['#A83434', '#862626']];

// Square style from the app (overview-components): rounded square with a border in its colour.
// Today gets a dark ring. 0 kr = grey, no purchases = light grey, future = faded.
function dayStyle(kr: number | null, isToday: boolean): CSSProperties {
  const ring = isToday ? '#1A261A' : undefined;
  if (kr === null) return { background: '#F6F7F9', opacity: 0.4 };
  if (kr === 0) return { background: '#D7DBE5', borderColor: ring ?? 'transparent' };
  const a = Math.abs(kr);
  const step = a < 45 ? 0 : a < 90 ? 1 : 2;
  const [fill, border] = (kr > 0 ? GREENS : REDS)[step];
  return { background: fill, borderColor: ring ?? border };
}

/** Sample amount in kr for a day (null = future, undefined = no purchases). */
function dayKr(v: Heat): number | null | undefined {
  if (v === null) return null;
  if (Math.abs(v) < 0.04) return undefined;
  const kr = Math.round(v * 120);
  return Math.abs(kr) < 8 ? 0 : kr;
}

const fmt = (n: number) => `${n < 0 ? '−' : n > 0 ? '+' : ''}${Math.abs(n).toLocaleString('nb-NO')} kr`;

type Day = { key: string; col: number; row: number; date: string; amount: string; tone: string; style: CSSProperties };

// The grid only re-renders when the year changes (memo). Each square has its own label;
// it opens at once with a short fade and rise (CSS only, so 365 labels stay cheap).
const Grid = memo(function Grid({ days }: { days: Day[] }) {
  return (
    <div className="grid grid-flow-col grid-cols-[repeat(53,minmax(0,1fr))] grid-rows-[repeat(7,auto)] gap-[3px]">
      {days.map((d) => (
        <span key={d.key} className="group relative aspect-square" style={{ gridColumn: d.col + 1, gridRow: d.row + 1 }}>
          <button
            type="button"
            aria-label={`${d.date}: ${d.amount}`}
            className="block size-full cursor-default rounded-[4px] border-2 border-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2D4FEB]"
            style={d.style}
          />
          <span
            role="tooltip"
            className={
              'pointer-events-none invisible absolute bottom-[calc(100%+6px)] z-20 translate-y-1 scale-95 rounded-lg bg-[#1C1D21] px-2.5 py-1.5 whitespace-nowrap opacity-0 transition-[opacity,transform,visibility] duration-150 ease-out group-hover:visible group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:opacity-100 ' +
              (d.col < 4 ? 'left-0 origin-bottom-left' : d.col > 48 ? 'right-0 origin-bottom-right' : 'left-1/2 -ml-[60px] w-[120px] origin-bottom text-center')
            }
          >
            <span className="block text-xs text-[#B9BCC6] first-letter:uppercase">{d.date}</span>
            <span className="block text-sm font-bold tabular-nums" style={{ color: d.tone }}>{d.amount}</span>
          </span>
        </span>
      ))}
    </div>
  );
});

export function Heatmap() {
  const [year, setYear] = useState(TODAY.getFullYear());
  const { days, months, total } = useMemo(() => {
    const lead = (new Date(year, 0, 1).getDay() + 6) % 7; // Monday first
    const days: Day[] = [];
    const months: { name: string; col: number }[] = [];
    let total = 0;
    for (let idx = 0; ; idx++) {
      const date = new Date(year, 0, 1 + idx);
      if (date.getFullYear() !== year) break;
      const pos = idx + lead;
      const col = Math.floor(pos / 7);
      if (date.getDate() === 1) months.push({ name: MONTHS[date.getMonth()], col });
      const kr = dayKr(dayValue(year, idx, date));
      if (kr) total += kr;
      const isToday = date.getTime() === TODAY.getTime();
      days.push({
        key: String(idx),
        col,
        row: pos % 7,
        date: date.toLocaleDateString('nb-NO', { weekday: 'short', day: 'numeric', month: 'short' }),
        amount: kr === null ? 'Ikke ennå' : kr === undefined ? 'Ingen kjøp' : fmt(kr),
        tone: kr ? (kr > 0 ? '#BDE58A' : '#F0A0A0') : '#FFFFFF',
        style: kr === undefined ? { background: '#F6F7F9', borderColor: isToday ? '#1A261A' : 'transparent' } : dayStyle(kr, isToday),
      });
    }
    return { days, months, total };
  }, [year]);

  const yearBtn =
    'flex size-10 cursor-pointer items-center justify-center rounded-[9px] border-0 bg-transparent transition-transform duration-100 ease-out hover:scale-110 active:scale-90 disabled:scale-100 disabled:cursor-default disabled:bg-transparent disabled:text-inherit disabled:opacity-30';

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
        Pengekartet
      </CardTitle>

      <div className="mt-4 grid grid-cols-[18px_minmax(0,1fr)] gap-x-2 gap-y-1.5" aria-label={`Kart over pluss- og minusdager i ${year}`}>
        <span />
        <div className="grid grid-cols-[repeat(53,minmax(0,1fr))] gap-[3px] text-[13px] text-[#5A6752]">
          {months.map((m) => (
            <span key={m.name} className="whitespace-nowrap" style={{ gridColumn: `${m.col + 1} / span 4` }}>{m.name}</span>
          ))}
        </div>
        <div className="grid grid-rows-7 items-center gap-[3px] text-xs text-[#5A6752]" aria-hidden>
          <span>M</span><span /><span>O</span><span /><span>F</span><span /><span>S</span>
        </div>
        <Grid days={days} />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-[15px] text-[#5A6752]">Spart i {year}</span>
        <span className="flex flex-wrap items-center gap-5">
          <span className="flex items-center gap-3 text-[13px] text-[#5A6752]">
            <span className="flex items-center gap-1">
              Minus
              {[...REDS].reverse().concat(GREENS).map(([fill, border]) => (
                <span key={fill} className="box-border size-3 rounded-[3px] border-2" style={{ background: fill, borderColor: border }} />
              ))}
              Pluss
            </span>
            <span className="flex items-center gap-1.5"><span className="size-3 rounded-[3px] bg-[#D7DBE5]" />Går i null</span>
            <span className="flex items-center gap-1.5"><span className="size-3 rounded-[3px] bg-[#F6F7F9]" />Ingen</span>
          </span>
          <span className={'text-base font-semibold tabular-nums ' + (total < 0 ? 'text-[#B83A3A]' : 'text-[#191923]')}>{fmt(total)}</span>
        </span>
      </div>
    </Card>
  );
}
