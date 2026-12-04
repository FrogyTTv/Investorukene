import { ArrowRight, CalendarDays } from 'lucide-react';

export function Banner() {
  return (
    <div className="flex flex-wrap items-center gap-[18px] rounded-[18px] bg-[#D6E1FC] px-[22px] py-4">
      <div className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-[#2D4FEB] text-white">
        <CalendarDays size={24} aria-hidden />
      </div>
      <p className="m-0 min-w-[220px] flex-1 text-base font-medium sm:text-lg">
        Lønn kommer om <b>12 dager</b>. Du ligger 467 kr foran planen denne måneden.
      </p>
      <a
        href="#ukeplan"
        className="group flex items-center gap-2 rounded-full bg-[#1C1D21] px-[18px] py-2.5 text-sm font-semibold text-white no-underline transition duration-150 ease-out hover:scale-105 hover:bg-[#2D4FEB] active:scale-[0.97]"
      >
        Se ukeplanen
        <ArrowRight size={16} aria-hidden className="transition-transform duration-100 group-hover:translate-x-0.5" />
      </a>
    </div>
  );
}
