import { useState } from 'react';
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

// Same spring as the Rare UI AnimatedTabs pill
// Hover pill: fast. Selected pill: the slower, smooth Rare UI spring when you click.
const spring = { type: 'spring', stiffness: 900, damping: 50, mass: 0.5 } as const;
const selectSpring = { type: 'spring', stiffness: 320, damping: 32, mass: 0.9 } as const;

export function Sidebar({ active, onSelect }: { active: string; onSelect: (id: string) => void }) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <nav
      aria-label="Hovedmeny"
      className="flex w-full flex-col gap-3 bg-[#1C1D21] px-4 py-3.5 text-white lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:h-dvh lg:w-[264px] lg:overflow-y-auto lg:gap-7 lg:px-[18px] lg:py-6"
    >
      <motion.a
        href="#hjem"
        onClick={() => onSelect('hjem')}
        className="flex items-center gap-3 text-white no-underline lg:border-b lg:border-[#2E3036] lg:px-1.5 lg:pb-5"
        whileHover="hover"
      >
        <motion.div
          className="flex size-10 items-center justify-center rounded-[11px] bg-[#2D4FEB] text-[21px] font-extrabold"
          variants={{ hover: { rotate: -8, scale: 1.08 } }}
          transition={{ type: 'spring', stiffness: 900, damping: 45, mass: 0.5 }}
        >
          S
        </motion.div>
        <span className="text-[22px] font-bold tracking-tight">Saldo.</span>
      </motion.a>

      <ul className="m-0 flex list-none gap-1 overflow-x-auto p-0 [scrollbar-width:none] lg:flex-col lg:overflow-visible" onMouseLeave={() => setHovered(null)}>
        {items.map(({ id, label, Icon }) => {
          const isActive = id === active;
          return (
            <li key={id}>
              <motion.a
                href={`#${id}`}
                onClick={() => onSelect(id)}
                onMouseEnter={() => setHovered(id)}
                aria-current={isActive ? 'page' : undefined}
                whileTap={{ scale: 0.96 }}
                whileHover="hover"
                className={
                  'relative flex items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-[15px] font-medium no-underline transition-colors duration-100 ' +
                  (isActive || hovered === id ? 'text-white' : 'text-[#B9BCC6]')
                }
              >
                {hovered === id && !isActive && (
                  <motion.span layoutId="nav-hover" className="absolute inset-0 rounded-xl bg-[#2A2B31]" transition={spring} />
                )}
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-xl bg-[#2D4FEB]"
                    transition={selectSpring}
                  />
                )}
                <motion.span className="relative flex" variants={{ hover: { scale: 1.15, rotate: -6 } }} transition={{ type: 'spring', stiffness: 900, damping: 45, mass: 0.5 }}>
                  <Icon size={20} strokeWidth={1.8} aria-hidden />
                </motion.span>
                <motion.span className="relative" variants={{ hover: { x: 2 } }}>{label}</motion.span>
              </motion.a>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto hidden flex-col gap-1 rounded-2xl border border-[#33353C] bg-[#26272D] p-[18px] lg:flex">
        <div className="mb-2 text-base font-bold">Kommer snart</div>
        {['Bankimport', 'Endring fra forrige uke'].map((t) => (
          <motion.div
            key={t}
            whileHover="hover"
            className="-mx-2 flex cursor-default items-center justify-between rounded-lg px-2 py-1.5 text-sm text-[#B9BCC6] transition-colors hover:bg-[#2E3036] hover:text-white"
          >
            {t}
            <motion.span variants={{ hover: { x: 4 } }} transition={{ type: 'spring', stiffness: 900, damping: 45, mass: 0.5 }} className="flex">
              <ArrowRight size={16} aria-hidden />
            </motion.span>
          </motion.div>
        ))}
      </div>
    </nav>
  );
}
