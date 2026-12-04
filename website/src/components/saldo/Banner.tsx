import { motion } from 'motion/react';
import { ArrowRight, CalendarDays } from 'lucide-react';

export function Banner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 140, damping: 18 }}
      className="flex flex-wrap items-center gap-[18px] rounded-[18px] bg-[#D6E1FC] px-[22px] py-4"
    >
      <motion.div
        className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-[#2D4FEB] text-white"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <CalendarDays size={24} aria-hidden />
      </motion.div>
      <p className="m-0 min-w-[220px] flex-1 text-base font-medium sm:text-lg">
        Lønn kommer om <b>12 dager</b>. Du ligger 467 kr foran planen denne måneden.
      </p>
      <motion.a
        href="#ukeplan"
        whileHover="hover"
        whileTap={{ scale: 0.96 }}
        className="flex items-center gap-2 rounded-full bg-[#1C1D21] px-[18px] py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#2D4FEB]"
      >
        Se ukeplanen
        <motion.span variants={{ hover: { x: 3 } }} className="flex"><ArrowRight size={16} aria-hidden /></motion.span>
      </motion.a>
    </motion.div>
  );
}
