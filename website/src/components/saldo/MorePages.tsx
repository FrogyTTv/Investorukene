import { Check } from 'lucide-react';
import { Card, CardTitle } from './Card';
import { kr } from '../../data';

// Small pages for menu items that had no section on the old one-page layout.

const bills = [
  { name: 'Strøm', day: 'Den 15.', amount: 499 },
  { name: 'Mobil', day: 'Den 20.', amount: 350 },
  { name: 'Treningssenter', day: 'Den 1.', amount: 271 },
  { name: 'Spotify', day: 'Den 5.', amount: 129 },
];

export function FixedCosts() {
  const total = bills.reduce((s, b) => s + b.amount, 0);
  return (
    <Card>
      <CardTitle right={<span className="text-[15px] font-semibold">{total.toLocaleString('nb-NO')} kr / mnd</span>}>Faste utgifter</CardTitle>
      <ul className="m-0 mt-4 flex list-none flex-col p-0">
        {bills.map((b) => (
          <li key={b.name} className="flex items-center justify-between gap-3 border-t border-[#EEF1F4] py-3.5 text-[15px] first:border-t-0">
            <span>
              <span className="block font-semibold">{b.name}</span>
              <span className="text-[13px] text-[#5A6752]">Hver måned · {b.day}</span>
            </span>
            <span className="font-bold tabular-nums">{kr(-b.amount)}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

const steps = [
  { label: 'Legg inn lønn', done: true },
  { label: 'Legg inn saldo', done: true },
  { label: 'Legg inn faste utgifter', done: true },
  { label: 'Lag et sparemål', done: false },
  { label: 'Registrer første kjøp', done: false },
];

export function GetStarted() {
  return (
    <Card>
      <CardTitle right={<span className="text-[15px] font-semibold">3 av 5 steg</span>}>Kom i gang</CardTitle>
      <ol className="m-0 mt-4 flex list-none flex-col gap-2 p-0">
        {steps.map((s, i) => (
          <li key={s.label} className="flex items-center gap-3 rounded-xl bg-[#F6F8FB] px-3.5 py-3 text-[15px] font-semibold">
            <span className={'flex size-8 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ' + (s.done ? 'bg-[#97D24A] text-[#1C1D21]' : 'border-[1.5px] border-[#D7DBE5] text-[#5A6752]')}>
              {s.done ? <Check size={16} aria-hidden /> : i + 1}
            </span>
            <span className={s.done ? 'text-[#5A6752] line-through' : ''}>{s.label}</span>
          </li>
        ))}
      </ol>
    </Card>
  );
}

const profile = [
  ['Navn', 'Kasper'],
  ['Lønningsdag', 'Den 16. hver måned'],
  ['Netto lønn', '32 400 kr / mnd'],
  ['Dagsbudsjett', '200 kr'],
];

export function Profile() {
  return (
    <Card>
      <CardTitle>Profil</CardTitle>
      <dl className="m-0 mt-4 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
        {profile.map(([k, v]) => (
          <div key={k} className="rounded-xl bg-[#F6F8FB] px-3.5 py-3">
            <dt className="text-[13px] text-[#5A6752]">{k}</dt>
            <dd className="m-0 text-[17px] font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
