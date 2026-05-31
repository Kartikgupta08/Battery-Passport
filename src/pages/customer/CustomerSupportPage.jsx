import CustomerPageShell from '../../components/CustomerPageShell';
import Chatbot from '../../components/Chatbot';

export default function CustomerSupportPage() {
  return (
    <CustomerPageShell title="Support" subtitle="Max Man and support contacts for service booking and doubts.">
      {(battery) => (
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1fr]">
          <div className="glass rounded-[1.5rem] p-6 shadow-glow">
            <div className="space-y-4 text-sm text-slate-600">
              <div><span className="font-semibold text-slate-900">Customer Care:</span> {battery.deliveryContact}</div>
              <div><span className="font-semibold text-slate-900">Emergency Support:</span> {battery.emergencySupport}</div>
            </div>
          </div>
          <Chatbot battery={battery} />
        </div>
      )}
    </CustomerPageShell>
  );
}
