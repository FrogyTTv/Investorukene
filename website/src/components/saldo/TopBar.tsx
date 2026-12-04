import { motion } from 'motion/react';
import { ChevronDown, Plus, Search } from 'lucide-react';
import LiquidButton from '../rareui/liquid-button';

export function TopBar({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E9EE] px-4 py-3.5 lg:px-9 lg:py-5">
      <motion.button
        type="button"
        whileHover="hover"
        whileTap={{ scale: 0.97 }}
        className="flex min-h-12 cursor-pointer items-center gap-3 rounded-full border border-[#E1E5EB] bg-white py-1.5 pr-[18px] pl-1.5 text-[15px] font-semibold text-[#191923] transition-[border-color,box-shadow] hover:border-[#2D4FEB] hover:shadow-[0_6px_18px_-8px_rgba(45,79,235,0.5)]"
      >
        <span className="relative flex size-9 items-center justify-center">
          <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden>
            <circle cx="18" cy="18" r="16" fill="none" stroke="#D6E1FC" strokeWidth="4" />
            <motion.circle cx="18" cy="18" r="16" fill="none" stroke="#2D4FEB" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 0.6 }} transition={{ delay: 0.3, duration: 1.2, ease: [0.16, 1, 0.3, 1] }} />
          </svg>
          <span className="relative text-[10px] font-bold text-[#2D4FEB]">60%</span>
        </span>
        Kom i gang – 3 av 5 steg
        <motion.span variants={{ hover: { y: 2 } }} className="flex"><ChevronDown size={16} aria-hidden /></motion.span>
      </motion.button>

      <div className="flex w-full items-center gap-3 sm:w-auto">
        <label className="flex min-h-[46px] flex-1 items-center gap-2 rounded-xl border border-[#E1E5EB] px-3.5 text-sm text-[#5A6752] transition-[border-color,box-shadow] focus-within:border-[#2D4FEB] focus-within:shadow-[0_0_0_4px_#D6E1FC] hover:border-[#C9D6FA] sm:flex-none">
          <Search size={18} aria-hidden />
          <span className="sr-only">Søk</span>
          <input type="search" placeholder="Søk i kjøp" className="w-full border-0 bg-transparent text-sm text-[#191923] outline-none sm:w-40" />
        </label>
        <LiquidButton className="p-0" backgroundColor="bg-[#1C1D21]" textColor="text-white" onClick={onAdd}>
          <Plus size={18} strokeWidth={2.2} aria-hidden />
          Registrer kjøp
        </LiquidButton>
      </div>
    </div>
  );
}
