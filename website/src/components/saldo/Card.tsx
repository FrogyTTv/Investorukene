import type { ReactNode } from 'react';

// Shows at once (no entrance animation). Hover: fast border color change only.
export function Card({ id, className = '', children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section
      id={id}
      className={'box-border min-w-0 rounded-[20px] border border-[#E6E9EE] bg-white p-4 transition-colors duration-100 hover:border-[#D6E1FC] sm:p-6 ' + className}
    >
      {children}
    </section>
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
