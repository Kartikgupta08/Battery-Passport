import CustomerPageShell from '../../components/CustomerPageShell';

export default function CustomerIdentityPage() {
  return (
    <CustomerPageShell title="Battery Passport" subtitle="Core identity and product data." >
      {(battery) => (
        <div className="glass rounded-[1.5rem] p-6 shadow-glow">
          <div className="grid gap-4 md:grid-cols-3">
            <Info label="Battery Passport ID" value={battery.passportId} />
            <Info label="Battery Serial Number" value={battery.serialNumber} />
            <Info label="Battery Model / Variant" value={`${battery.vehicleModel} / ${battery.batteryVariant}`} />
            <Info label="Battery Type" value={battery.batteryType} />
            <Info label="Battery Capacity" value={`${battery.capacityKwh} kWh`} />
            <Info label="Voltage" value={`${battery.nominalVoltage} V`} />
            <Info label="Manufacturing Date" value={battery.manufactureDate} />
            <Info label="Activation Date" value={battery.activationDate} />
            <Info label="Vehicle Compatibility" value={battery.vehicleCompatibility} />
          </div>
        </div>
      )}
    </CustomerPageShell>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
      <div className="text-xs uppercase tracking-[0.14em] text-emerald-700">{label}</div>
      <div className="mt-2 text-sm font-semibold text-slate-900">{value}</div>
    </div>
  );
}
