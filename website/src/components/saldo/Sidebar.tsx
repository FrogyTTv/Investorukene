import { motion } from 'motion/react';
import { Zap, LayoutGrid, ArrowUpDown, PieChart, CalendarDays, Target, ListChecks, User, ArrowRight } from 'lucide-react';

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

export function Sidebar({ active, onSelect }: { active: string; onSelect: (id: string) => void }) {
  return (
    <nav
      aria-label="Hovedmeny"
      className="flex w-full flex-col gap-3 bg-[#1C1D21] px-4 py-3.5 text-white lg:sticky lg:top-0 lg:h-screen lg:w-[264px] lg:shrink-0 lg:gap-7 lg:px-[18px] lg:py-6"
    >
      <div className="flex items-center gap-3 lg:border-b lg:border-[#2E3036] lg:px-1.5 lg:pb-5">
        <div className="flex size-10 items-center justify-center rounded-[11px] bg-[#2D4FEB] text-[21px] font-extrabold">S</div>
        <span className="text-[22px] font-bold tracking-tight">Saldo.</span>
      </div>

      <ul className="m-0 flex list-none gap-1 overflow-x-auto p-0 [scrollbar-width:none] lg:flex-col lg:overflow-visible">
        {items.map(({ id, label, Icon }) => {
          const isActive = id === active;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => onSelect(id)}
                aria-current={isActive ? 'page' : undefined}
                className={
                  'relative flex items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-[15px] font-medium no-underline transition-colors ' +
                  (isActive ? 'text-white' : 'text-[#B9BCC6] hover:bg-[#2A2B31] hover:text-white')
                }
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-0 rounded-xl bg-[#2D4FEB]"
                    transition={{ type: 'spring', stiffness: 320, damping: 32, mass: 0.9 }}
                  />
                )}
                <Icon size={20} strokeWidth={1.8} aria-hidden className="relative" />
                <span className="relative">{label}</span>
              </a>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto hidden flex-col gap-3 rounded-2xl border border-[#33353C] bg-[#26272D] p-[18px] lg:flex">
        <div className="text-base font-bold">Kommer snart</div>
        {['Bankimport', 'Endring fra forrige uke'].map((t) => (
          <div key={t} className="flex items-center justify-between text-sm text-[#B9BCC6]">
            {t}
            <ArrowRight size={16} aria-hidden />
          </div>
        ))}
      </div>
    </nav>
  );
}
