import { motion } from 'motion/react';
import { ChevronRight, Clock, Receipt, TrendingUp, Wallet } from 'lucide-react';
import { Card, CardTitle } from './Card';

const stats = [
  { href: '#saldo', value: '300 kr', label: 'Saldo nå', Icon: Wallet, bg: 'bg-[#2D4FEB]', fg: 'text-white' },
  { href: '#sparemal', value: '467 kr', label: 'Spart i desember', Icon: TrendingUp, bg: 'bg-[#97D24A]', fg: 'text-[#1C1D21]' },
  { href: '#faste-utgifter', value: '1 249 kr', label: 'Faste utgifter / mnd', Icon: Receipt, bg: 'bg-[#1C1D21]', fg: 'text-white' },
  { href: '#lonn', value: '12 dager', label: 'Til lønning', Icon: Clock, bg: 'bg-[#D6E1FC]', fg: 'text-[#2D4FEB]' },
];

export function Overview() {
  return (
    <Card>
      <CardTitle>Oversikt</CardTitle>
      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
        {stats.map(({ href, value, label, Icon, bg, fg }, i) => (
          <motion.a
            key={label}
            href={href}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.07, type: 'spring', stiffness: 160, damping: 18 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-3.5 rounded-[14px] bg-[#F6F8FB] px-3.5 py-3 text-inherit no-underline transition-colors hover:bg-[#EEF1F4]">
            <span className={`flex size-[42px] shrink-0 items-center justify-center rounded-full ${bg} ${fg}`}>
              <Icon size={20} aria-hidden />
            </span>
            <span className="flex-1">
              <span className="block text-[21px] font-bold">{value}</span>
              <span className="text-[13px] text-[#5A6752]">{label}</span>
            </span>
            <ChevronRight size={18} aria-hidden />
          </motion.a>
        ))}
      </div>
    </Card>
  );
}
