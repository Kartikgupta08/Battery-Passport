import CustomerPageShell from '../../components/CustomerPageShell';
import ChartPanel from '../../components/ChartPanel';

export default function CustomerDashboardPage() {
  return (
    <CustomerPageShell
      title="Dashboard"
      subtitle="Quick view of identity, warranty, health, service, and trust signals."
    >
      {(battery) => (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <KpiCard
              title="Digital Warranty Card"
              items={[
                ['Battery ID', battery.batteryId],
                ['Battery Type', battery.batteryType],
                ['SOH', `${battery.stateOfHealth}%`],
                ['Warranty', battery.warrantyStatus],
              ]}
            />
            <KpiCard
              title="Health Snapshot"
              items={[
                ['Battery ID', battery.batteryId],
                ['Battery Type', battery.batteryType],
                ['SOH', `${battery.stateOfHealth}%`],
                ['Warranty', battery.warrantyStatus],
              ]}
            />
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <ChartPanel
              title="Battery Health Split"
              subtitle="Healthy versus remaining buffer"
              type="doughnut"
              labels={['Healthy', 'Buffer']}
              values={[battery.stateOfHealth, 100 - battery.stateOfHealth]}
              color={['#16a34a', '#d1fae5']}
            />
            <ChartPanel
              title="Charging Mix"
              subtitle="How the battery is being used"
              type="doughnut"
              labels={['Fast charge', 'Normal charge', 'Deep discharge']}
              values={[
                battery.fastCharges,
                battery.normalChargeCount,
                battery.deepDischargeEvents,
              ]}
              color={['#22c55e', '#86efac', '#bbf7d0']}
            />
          </div>
        </div>
      )}
    </CustomerPageShell>
  );
}

function KpiCard({ title, items }) {
  return (
    <div className="glass rounded-[1.5rem] p-5 shadow-glow">
      <div className="text-sm uppercase tracking-[0.24em] text-emerald-700">{title}</div>
      <div className="mt-3 grid gap-2 text-sm text-slate-600">
        {items.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-3">
            <span className="font-semibold text-slate-900">{label}</span>
            <span className="text-right text-slate-700">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
