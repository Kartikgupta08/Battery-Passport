import CustomerPageShell from '../../components/CustomerPageShell';

export default function CustomerSustainabilityPage() {
  return (
    <CustomerPageShell title="Sustainability" subtitle="CO2 and circular economy impact.">
      {(battery) => (
        <div className="glass rounded-[1.5rem] p-6 shadow-glow">
          <div className="grid gap-4 md:grid-cols-3">
            <Metric label="CO2 Saved" value={`${battery.sustainability.co2SavedKg} kg`} />
            <Metric label="Fuel Equivalent Saved" value={`${battery.sustainability.fuelEquivalentSavedL} L`} />
            <Metric label="Green Energy Contribution" value={`${battery.sustainability.greenEnergyContributionKwh} kWh`} />
            <Metric label="Recyclability" value={`${battery.sustainability.recyclabilityPercent}%`} />
            <Metric label="Circular Economy" value={battery.sustainability.circularEconomyStatus} />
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
