import CustomerPageShell from '../../components/CustomerPageShell';

export default function CustomerVerificationPage() {
  return (
    <CustomerPageShell title="Authenticity" subtitle="Factory validation and QR verification details.">
      {(battery) => (
        <div className="glass rounded-[1.5rem] p-6 shadow-glow">
          <div className="grid gap-4 md:grid-cols-3">
            <Metric label="Genuine Status" value="Verified" />
            <Metric label="QR Verification Timestamp" value={battery.qrVerifiedAt} />
            <Metric label="Factory Validation Status" value={battery.factoryValidationStatus} />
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
