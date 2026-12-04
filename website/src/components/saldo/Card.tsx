import type { ReactNode } from 'react';
import { motion } from 'motion/react';

export function Card({ id, className = '', children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <motion.section
      id={id}
      className={'box-border min-w-0 rounded-[20px] border border-[#E6E9EE] bg-white p-4 sm:p-6 ' + className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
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
