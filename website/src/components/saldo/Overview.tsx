import { motion } from 'motion/react';
import { ChevronRight, Clock, Receipt, TrendingUp, Wallet } from 'lucide-react';
import { Card, CardTitle } from './Card';
import { CountUp } from './CountUp';

const stats = [
  { href: '#saldo', value: 300, suffix: ' kr', label: 'Saldo nå', Icon: Wallet, bg: 'bg-[#2D4FEB]', fg: 'text-white' },
  { href: '#sparemal', value: 467, suffix: ' kr', label: 'Spart i desember', Icon: TrendingUp, bg: 'bg-[#97D24A]', fg: 'text-[#1C1D21]' },
  { href: '#faste-utgifter', value: 1249, suffix: ' kr', label: 'Faste utgifter / mnd', Icon: Receipt, bg: 'bg-[#1C1D21]', fg: 'text-white' },
  { href: '#lonn', value: 12, suffix: ' dager', label: 'Til lønning', Icon: Clock, bg: 'bg-[#D6E1FC]', fg: 'text-[#2D4FEB]' },
];

export function Overview() {
  return (
    <Card>
      <CardTitle>Oversikt</CardTitle>
      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
        {stats.map(({ href, value, suffix, label, Icon, bg, fg }, i) => (
          <motion.a
            key={label}
            href={href}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.07, type: 'spring', stiffness: 160, damping: 18 }}
            whileHover="hover"
            whileTap={{ scale: 0.98 }}
            variants={{ hover: { y: -4 } }}
            className="flex items-center gap-3.5 rounded-[14px] border border-transparent bg-[#F6F8FB] px-3.5 py-3 text-inherit no-underline transition-[background-color,border-color,box-shadow] duration-200 hover:border-[#D6E1FC] hover:bg-white hover:shadow-[0_10px_24px_-12px_rgba(45,79,235,0.35)]"
          >
            <motion.span
              className={`flex size-[42px] shrink-0 items-center justify-center rounded-full ${bg} ${fg}`}
              variants={{ hover: { scale: 1.12, rotate: -8 } }}
              transition={{ type: 'spring', stiffness: 400, damping: 14 }}
            >
              <Icon size={20} aria-hidden />
            </motion.span>
            <span className="flex-1">
              <span className="block text-[21px] font-bold tabular-nums"><CountUp to={value} suffix={suffix} /></span>
              <span className="text-[13px] text-[#5A6752]">{label}</span>
            </span>
            <motion.span variants={{ hover: { x: 4 } }} transition={{ type: 'spring', stiffness: 400, damping: 18 }} className="flex">
              <ChevronRight size={18} aria-hidden />
            </motion.span>
          </motion.a>
        ))}
      </div>
    </Card>
  );
}
