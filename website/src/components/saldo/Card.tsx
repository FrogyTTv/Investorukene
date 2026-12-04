import type { ReactNode } from 'react';
import { motion } from 'motion/react';

export function Card({ id, className = '', children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <motion.section
      id={id}
      className={
        'box-border min-w-0 rounded-[20px] border border-[#E6E9EE] bg-white p-4 transition-[border-color,box-shadow] duration-300 hover:border-[#D6E1FC] hover:shadow-[0_12px_32px_-16px_rgba(28,29,33,0.18)] sm:p-6 ' +
        className
      }
      initial={{ opacity: 0, y: 28, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: 'spring', stiffness: 110, damping: 20 }}
    >
      {children}
    </motion.section>
  );
}

export function CardTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="m-0 text-lg font-bold">{children}</h2>
      {right}
    </div>
  );
}
