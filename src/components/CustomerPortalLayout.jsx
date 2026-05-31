import { NavLink, Outlet } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { defaultBatteryId } from '../data/mockBatteries';

const navItems = [
  { to: '/customer', label: 'Dashboard', icon: '⌂' },
  { to: '/customer/passport', label: 'Battery passports', icon: '◫' },
  { to: '/customer/warranty', label: 'Warranty card', icon: '⌧' },
  { to: '/customer/health', label: 'Battery health', icon: '▣' },
  { to: '/customer/history', label: 'Service history', icon: '◷' },
  { to: '/customer/service', label: 'Service request', icon: '✎' },
  { to: '/customer/usage', label: 'Usage insights', icon: '▤' },
  { to: '/customer/verification', label: 'Authenticity', icon: '✔' },
  { to: '/customer/sustainability', label: 'Sustainability', icon: '♻' },
  { to: '/customer/ownership', label: 'Ownership', icon: '◔' },
  { to: '/customer/support', label: 'Support', icon: '◉' },
  { to: '/customer/settings', label: 'Settings', icon: '⚙' },
];

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition ${
    isActive ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
  }`;

export default function CustomerPortalLayout() {
  const [query, setQuery] = useState('');
  const batteryId = useMemo(() => query.trim() || defaultBatteryId, [query]);

  return (
    <div className="mx-auto grid min-h-[calc(100vh-128px)] max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[290px_1fr] lg:px-8">
      <aside className="glass sticky top-24 h-fit rounded-[1.75rem] p-4 shadow-glow">
        <div className="mb-4 text-2xl font-semibold tracking-tight text-slate-900">
          BATTERY PASSPORT
        </div>
        <label className="flex items-center gap-2 rounded-2xl border border-emerald-100 bg-white px-3 py-2.5 text-slate-500">
          <span aria-hidden="true">⌕</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full bg-transparent outline-none placeholder:text-slate-400"
            placeholder="Search battery id"
          />
        </label>

        <div className="mt-5 space-y-1">
          {navItems.map(({ to, label, icon }) => (
            <NavLink key={to} to={to} className={linkClass} end={to === '/customer'}>
              <span className="w-5 text-center text-sm font-semibold text-emerald-600" aria-hidden="true">{icon}</span>
              <span>{label}</span>
            </NavLink>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-slate-600">
          Active battery: <span className="font-semibold text-slate-900">{batteryId}</span>
        </div>

        <div className="mt-6 rounded-2xl border border-emerald-100 bg-white p-4">
          <div className="text-sm font-semibold text-slate-900">Support</div>
          <div className="mt-1 text-xs text-slate-500">help@openbatterypassport.com</div>
        </div>
      </aside>

      <section className="min-w-0">
        <Outlet context={{ batteryId }} />
      </section>
    </div>
  );
}
