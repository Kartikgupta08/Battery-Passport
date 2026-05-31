import CustomerPageShell from '../../components/CustomerPageShell';

export default function CustomerHealthPage() {
  return (
    <CustomerPageShell title="Battery Health" subtitle="Health score and operating indicators.">
      {(battery) => (
        <div className="glass rounded-[1.5rem] p-6 shadow-glow">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-sm text-slate-500">Battery Health</div>
              <div className="text-4xl font-semibold text-slate-900">{battery.stateOfHealth}%</div>
            </div>
            <div className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">{battery.usageCategory}</div>
          </div>
          <div className="mt-5 h-4 rounded-full bg-slate-100">
            <div className="h-4 rounded-full bg-gradient-to-r from-emerald-600 to-lime-400" style={{ width: `${battery.stateOfHealth}%` }} />
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Metric label="Charge Cycle Count" value={battery.chargeCycleCount} />
            <Metric label="State of Health" value={`${battery.stateOfHealth}%`} />
            <Metric label="Efficiency" value={`${battery.efficiencyPercent}%`} />
            <Metric label="Temperature Health" value={battery.temperatureHealthIndicator} />
          </div>
        </div>
      )}
    </CustomerPageShell>
  );
}

function Metric({ label, value }) {
  return (
    <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
      <div className="text-xs uppercase tracking-[0.14em] text-emerald-700">{label}</div>
      <div className="mt-2 text-sm font-semibold text-slate-900">{value}</div>
    </div>
  );
}
