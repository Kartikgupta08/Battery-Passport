import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const linkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition ${
    isActive ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
  }`;

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[#f6fbf7] text-slate-900">
      <header className="sticky top-0 z-40 border-b border-emerald-100 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-lime-300 font-black text-white shadow-glow">
              BP
            </div>
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-700">
                Battery Passport
              </div>
              <div className="text-xs text-slate-500">QR linked battery identity</div>
            </div>
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            <NavLink to="/customer" className={linkClass}>
              Customer View
            </NavLink>
            <NavLink to="/admin" className={linkClass}>
              Admin View
            </NavLink>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <motion.footer initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-t border-emerald-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 text-xs text-slate-500 sm:px-6 lg:px-8">
          Demo frontend for plant traceability and customer battery passport workflows.
        </div>
      </motion.footer>
    </div>
  );
}
