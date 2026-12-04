import { memo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Sidebar } from './components/saldo/Sidebar';
import { TopBar } from './components/saldo/TopBar';
import { Banner } from './components/saldo/Banner';
import { Overview } from './components/saldo/Overview';
import { Heatmap } from './components/saldo/Heatmap';
import { SavingsGoal } from './components/saldo/SavingsGoal';
import { WeekPlan } from './components/saldo/WeekPlan';
import { BalanceChart } from './components/saldo/BalanceChart';
import { MoneyLog } from './components/saldo/MoneyLog';

// The page content does not depend on the menu, so a menu click does not re-render it.
const Content = memo(function Content() {
  return (
    <>
      <Banner />
      <Overview />
      <Heatmap />
      <SavingsGoal />
      <div className="flex flex-wrap gap-4 lg:gap-6">
        <WeekPlan />
        <BalanceChart />
      </div>
      <MoneyLog />
    </>
  );
});

export default function App() {
  const [active, setActive] = useState('hjem');
  const [openActivity] = useState(() => () => setActive('aktivitet'));

  return (
    <MotionConfig reducedMotion="user" transition={{ type: 'spring', stiffness: 900, damping: 45, mass: 0.5 }}>
    <div className="flex min-h-screen flex-col bg-white text-[#191923] lg:flex-row" style={{ fontFamily: "'Mona Sans', Inter, system-ui, sans-serif" }}>
      <Sidebar active={active} onSelect={setActive} />
      <main className="flex min-w-0 flex-1 flex-col lg:ml-[264px]">
        <TopBar onAdd={openActivity} />
        <div className="box-border flex w-full max-w-[1240px] flex-col gap-4 px-4 pt-4 pb-8 lg:gap-6 lg:px-9 lg:pt-7 lg:pb-12">
          <Content />
        </div>
      </main>
    </div>
    </MotionConfig>
  );
}
