import CustomerPageShell from '../../components/CustomerPageShell';

export default function CustomerOwnershipPage() {
  return (
    <CustomerPageShell title="Ownership" subtitle="Non-sensitive registered owner details.">
      {(battery) => (
        <div className="glass rounded-[1.5rem] p-6 shadow-glow">
          <div className="grid gap-4 md:grid-cols-2">
            <Metric label="Registered Owner Name" value={battery.registeredOwnerName} />
            <Metric label="Registration Date" value={battery.registrationDate} />
            <Metric label="City" value={battery.city} />
            <Metric label="Vehicle Model" value={battery.vehicleModel} />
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
