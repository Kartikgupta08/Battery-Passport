import CustomerPageShell from '../../components/CustomerPageShell';

export default function CustomerSettingsPage() {
  return (
    <CustomerPageShell title="Settings" subtitle="Portal preferences and account configuration.">
      {() => (
        <div className="glass rounded-[1.5rem] p-6 shadow-glow">
          <div className="text-sm text-slate-600">Settings are reserved for future customer preferences and notification controls.</div>
        </div>
      )}
    </CustomerPageShell>
  );
}
