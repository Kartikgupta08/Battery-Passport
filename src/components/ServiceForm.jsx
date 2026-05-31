import { useState } from 'react';

const defaultForm = {
  name: '',
  phone: '',
  batteryId: '',
  issueCategory: 'Performance issue',
  problemDescription: '',
  urgency: 'Medium',
  preferredDate: '',
  pickupAddress: '',
  attachmentLink: '',
};

export default function ServiceForm({ battery, onSubmit, busy }) {
  const [form, setForm] = useState({ ...defaultForm, batteryId: battery.batteryId, name: battery.customerName, phone: battery.customerPhone });

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={submit} className="glass rounded-3xl p-5 shadow-glow">
      <div className="mb-4">
        <div className="text-lg font-semibold text-slate-900">Service request</div>
        <div className="text-sm text-slate-500">Raise a complaint, schedule pickup, or request support.</div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <input className="field" value={form.name} onChange={update('name')} placeholder="Customer name" />
        <input className="field" value={form.phone} onChange={update('phone')} placeholder="Phone number" />
        <input className="field md:col-span-2" value={form.batteryId} onChange={update('batteryId')} placeholder="Battery ID" />
        <select className="field" value={form.issueCategory} onChange={update('issueCategory')}>
          <option>Performance issue</option>
          <option>Charging issue</option>
          <option>Warranty claim</option>
          <option>Pickup request</option>
          <option>General inspection</option>
        </select>
        <select className="field" value={form.urgency} onChange={update('urgency')}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Critical</option>
        </select>
        <textarea className="field md:col-span-2 min-h-[110px]" value={form.problemDescription} onChange={update('problemDescription')} placeholder="Problem description" />
        <input className="field" type="date" value={form.preferredDate} onChange={update('preferredDate')} />
        <textarea className="field md:col-span-2 min-h-[110px]" value={form.pickupAddress} onChange={update('pickupAddress')} placeholder="Pickup address" />
        <input className="field md:col-span-2" value={form.attachmentLink} onChange={update('attachmentLink')} placeholder="Attach photo/video link" />
      </div>
      <button
        type="submit"
        disabled={busy}
        className="mt-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-lime-400 px-5 py-3 font-semibold text-white transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {busy ? 'Submitting...' : 'Submit service request'}
      </button>
    </form>
  );
}
