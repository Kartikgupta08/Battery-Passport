import { useOutletContext } from 'react-router-dom';
import { getBatteryFromContext } from '../utils/getBattery';

export default function CustomerPageShell({ children, title, subtitle }) {
  const { batteryId } = useOutletContext();
  const battery = getBatteryFromContext(batteryId);

  return (
    <div className="space-y-6">
      <div className="glass rounded-[1.75rem] p-6 shadow-glow">
        <div className="text-sm uppercase tracking-[0.28em] text-emerald-700">BATTERY PASSPORT</div>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">{title}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-500">{subtitle}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">{battery.batteryId}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">{battery.passportId}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">{battery.vehicleModel}</span>
        </div>
      </div>
      <div>{children(battery)}</div>
    </div>
  );
}
