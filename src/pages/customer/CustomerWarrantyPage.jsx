import CustomerPageShell from '../../components/CustomerPageShell';

export default function CustomerWarrantyPage() {
  return (
    <CustomerPageShell title="Warranty Card" subtitle="Warranty status, coverage, and claim eligibility.">
      {(battery) => (
        <div className="glass rounded-[1.5rem] p-6 shadow-glow">
          <div className="grid gap-4 md:grid-cols-2">
            <Info label="Warranty Start Date" value={battery.warrantyStart} />
            <Info label="Warranty End Date" value={battery.warrantyEnd} />
            <Info label="Warranty Coverage Type" value={battery.warrantyCoverageType} />
            <Info label="Claim Eligibility Status" value={battery.claimEligibilityStatus} />
            <Info label="Dealer / Distributor Name" value={battery.dealerName} />
            <Info label="Extended Warranty Status" value={battery.extendedWarrantyStatus} />
          </div>
          <div className="mt-4 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-slate-700">
            {battery.warrantyTerms}
          </div>
        </div>
      )}
    </CustomerPageShell>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-2xl border border-emerald-100 bg-white p-4">
      <div className="text-xs uppercase tracking-[0.14em] text-emerald-700">{label}</div>
      <div className="mt-2 text-sm font-semibold text-slate-900">{value}</div>
    </div>
  );
}
