import { memo, useEffect, useState } from 'react';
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
import { FixedCosts, GetStarted, Profile } from './components/saldo/MorePages';

const ROUTES = ['kom-i-gang', 'hjem', 'aktivitet', 'budsjett', 'faste-utgifter', 'sparemal', 'ukeplan', 'profil'];
const fromHash = () => {
  const h = window.location.hash.slice(1);
  return ROUTES.includes(h) ? h : 'hjem';
};

// One page per menu item. Hjem fits on one screen (no scroll on a laptop).
// memo: a page only renders again when you change page.
const Page = memo(function Page({ id }: { id: string }) {
  switch (id) {
    case 'kom-i-gang':
      return <GetStarted />;
    case 'aktivitet':
      return <MoneyLog />;
    case 'budsjett':
      return <BalanceChart />;
    case 'faste-utgifter':
      return <FixedCosts />;
    case 'sparemal':
      return <SavingsGoal />;
    case 'ukeplan':
      return <WeekPlan />;
    case 'profil':
      return <Profile />;
    default:
      return (
        <>
          <Banner />
          <Overview />
          <Heatmap />
        </>
      );
  }
});

export default function App() {
  const [active, setActive] = useState(fromHash);

  // The address bar keeps the page (#aktivitet etc.), so back/forward and reload work.
  useEffect(() => {
    const onHash = () => {
      setActive(fromHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const [openActivity] = useState(() => () => {
    window.location.hash = 'aktivitet';
  });

  return (
    <MotionConfig reducedMotion="user" transition={{ type: 'spring', stiffness: 900, damping: 45, mass: 0.5 }}>
    <div className="flex min-h-screen flex-col bg-white text-[#191923] lg:flex-row" style={{ fontFamily: "'Mona Sans', Inter, system-ui, sans-serif" }}>
      <Sidebar active={active} />
      <main className="flex min-w-0 flex-1 flex-col lg:ml-[264px]">
        <TopBar onAdd={openActivity} />
        <div className="box-border flex w-full max-w-[1240px] flex-col gap-4 px-4 pt-4 pb-8 lg:gap-6 lg:px-9 lg:pt-7 lg:pb-12">
          <Page id={active} />
        </div>
      </main>
    </div>
    </MotionConfig>
  );
}
