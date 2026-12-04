import { memo, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Zap, LayoutGrid, ArrowUpDown, PieChart, CalendarDays, Target, ListChecks, User } from 'lucide-react';

const items = [
  { id: 'kom-i-gang', label: 'Kom i gang', Icon: Zap },
  { id: 'hjem', label: 'Hjem', Icon: LayoutGrid },
  { id: 'aktivitet', label: 'Aktivitet', Icon: ArrowUpDown },
  { id: 'budsjett', label: 'Budsjett', Icon: PieChart },
  { id: 'faste-utgifter', label: 'Faste utgifter', Icon: CalendarDays },
  { id: 'sparemal', label: 'Sparemål', Icon: Target },
  { id: 'ukeplan', label: 'Ukeplan', Icon: ListChecks },
  { id: 'profil', label: 'Profil', Icon: User },
];

// No hover pill (Kasper). Hover only makes the text white (CSS, no re-render).
// The selected pill glides: 280 ms ease-out, transform only, no spring wobble.
const glide = { type: 'tween', duration: 0.28, ease: [0.22, 1, 0.36, 1] } as const;

// Scroll smoothly to the section (no instant jump while the pill moves). No global CSS needed.
function go(e: MouseEvent<HTMLAnchorElement>, id: string, onSelect: (id: string) => void) {
  onSelect(id);
  const target = document.getElementById(id);
  if (target) {
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export const Sidebar = memo(function Sidebar({ active, onSelect }: { active: string; onSelect: (id: string) => void }) {

  return (
    <nav
      aria-label="Hovedmeny"
      className="flex w-full flex-col gap-3 bg-[#1C1D21] px-4 py-3.5 text-white lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:h-dvh lg:w-[264px] lg:overflow-y-auto lg:gap-7 lg:px-[18px] lg:py-6"
    >
      <a
        href="#hjem"
        onClick={(e) => { onSelect('hjem'); e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        className="flex items-center gap-3 text-white no-underline lg:border-b lg:border-[#2E3036] lg:px-1.5 lg:pb-5"
      >
        <div
          className="flex size-10 items-center justify-center rounded-[11px] bg-[#2D4FEB] text-[21px] font-extrabold"
        >
          S
        </div>
        <span className="text-[22px] font-bold tracking-tight">Saldo.</span>
      </a>

      <ul className="m-0 flex list-none gap-1 overflow-x-auto p-0 [scrollbar-width:none] lg:flex-col lg:overflow-visible">
        {items.map(({ id, label, Icon }) => {
          const isActive = id === active;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => go(e, id, onSelect)}
                aria-current={isActive ? 'page' : undefined}
                className={
                  'relative flex items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-[15px] font-medium no-underline ' +
                  (isActive ? 'text-white' : 'text-[#B9BCC6] hover:text-white')
                }
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-xl bg-[#2D4FEB]"
                    transition={glide}
                    style={{ willChange: 'transform' }}
                  />
                )}
                <span className="relative flex">
                  <Icon size={20} strokeWidth={1.8} aria-hidden />
                </span>
                <span className="relative">{label}</span>
              </a>
            </li>
          );
        })}
      </ul>

    </nav>
  );
});
