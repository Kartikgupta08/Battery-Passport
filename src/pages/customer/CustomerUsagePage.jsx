import CustomerPageShell from '../../components/CustomerPageShell';

export default function CustomerUsagePage() {
  return (
    <CustomerPageShell title="Usage Insights" subtitle="Daily use, charging, and performance trend.">
      {(battery) => (
        <div className="glass rounded-[1.5rem] p-6 shadow-glow">
          <div className="grid gap-4 md:grid-cols-3">
            <Metric label="Average Daily Usage" value={`${battery.usageInsights.avgDailyUsageKm} km`} />
            <Metric label="Total Distance Powered" value={`${battery.usageInsights.totalDistancePoweredKm} km`} />
            <Metric label="Average Charging Time" value={`${battery.usageInsights.avgChargingTimeMin} min`} />
            <Metric label="Fast Charge Count" value={battery.usageInsights.fastChargeCount} />
            <Metric label="Normal Charge Count" value={battery.usageInsights.normalChargeCount} />
            <Metric label="Deep Discharge Events" value={battery.usageInsights.deepDischargeEvents} />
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
