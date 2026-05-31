import CustomerPageShell from '../../components/CustomerPageShell';

export default function CustomerHistoryPage() {
  return (
    <CustomerPageShell title="Service History" subtitle="Timeline of all completed service events.">
      {(battery) => (
        <div className="glass rounded-[1.5rem] p-6 shadow-glow">
          <div className="space-y-3">
            {battery.serviceHistory.map((entry) => (
              <div key={`${entry.date}-${entry.complaint}`} className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-semibold text-slate-900">{entry.date}</div>
                  <div className="text-sm text-emerald-700">{entry.status}</div>
                </div>
                <div className="mt-2 text-sm text-slate-600">{entry.center}</div>
                <div className="mt-1 text-sm text-slate-600">Complaint: {entry.complaint}</div>
                <div className="mt-1 text-sm text-slate-600">Action Taken: {entry.actionTaken}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </CustomerPageShell>
  );
}
