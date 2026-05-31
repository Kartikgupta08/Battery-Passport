import CustomerPageShell from '../../components/CustomerPageShell';
import ServiceForm from '../../components/ServiceForm';

export default function CustomerServicePage() {
  return (
    <CustomerPageShell title="Service Request" subtitle="Raise a complaint or book pickup and keep the status visible.">
      {(battery) => (
        <div className="grid gap-6 lg:grid-cols-[1fr_0.75fr]">
          <ServiceForm battery={battery} onSubmit={() => {}} busy={false} />
          <div className="space-y-4">
            <StatusCard battery={battery} />
          </div>
        </div>
      )}
    </CustomerPageShell>
  );
}

function StatusCard({ battery }) {
  const steps = ['Submitted', 'Accepted', 'Technician Assigned', 'Pickup Scheduled', 'In Repair', 'Completed'];
  return (
    <div className="glass rounded-[1.5rem] p-6 shadow-glow">
      <div className="text-sm uppercase tracking-[0.24em] text-emerald-700">Request status</div>
      <div className="mt-4 space-y-3">
        {steps.map((step, index) => (
          <div key={step} className={`rounded-2xl border p-4 text-sm ${index === 0 ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-white text-slate-600'}`}>
            {step}
          </div>
        ))}
      </div>
      <div className="mt-4 text-sm text-slate-500">Call Support: {battery.deliveryContact}</div>
    </div>
  );
}
