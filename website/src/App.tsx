import { useState } from 'react';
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

export default function App() {
  const [active, setActive] = useState('hjem');

  return (
    <MotionConfig reducedMotion="user" transition={{ type: 'spring', stiffness: 700, damping: 30, mass: 0.6 }}>
    <div className="flex min-h-screen flex-col bg-white text-[#191923] lg:flex-row" style={{ fontFamily: "'Mona Sans', Inter, system-ui, sans-serif" }}>
      <Sidebar active={active} onSelect={setActive} />
      <main className="flex min-w-0 flex-1 flex-col lg:ml-[264px]">
        <TopBar onAdd={() => setActive('aktivitet')} />
        <div className="box-border flex w-full max-w-[1240px] flex-col gap-4 px-4 pt-4 pb-8 lg:gap-6 lg:px-9 lg:pt-7 lg:pb-12">
          <Banner />
          <Overview />
          <Heatmap />
          <SavingsGoal />
          <div className="flex flex-wrap gap-4 lg:gap-6">
            <WeekPlan />
            <BalanceChart />
          </div>
          <MoneyLog />
        </div>
      </main>
    </div>
    </MotionConfig>
  );
}
