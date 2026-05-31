import { useMemo, useState } from 'react';

const cannedResponses = [
  {
    match: /warranty|coverage/i,
    reply: 'Warranty is active until the end date on the passport. I can also show the last service record if you ask.',
  },
  {
    match: /pickup|delivery|book/i,
    reply: 'I can help book a pickup. Share your preferred date, time slot, and address in the service form.',
  },
  {
    match: /range|soh|health/i,
    reply: 'Your battery health score is shown in the passport. If it drops, I can suggest a service booking.',
  },
];

export default function Chatbot({ battery }) {
  const [messages, setMessages] = useState([{ role: 'assistant', text: battery.maxMan.opening }]);
  const [input, setInput] = useState('');

  const quickPrompts = useMemo(() => ['Book service pickup', 'Check warranty', 'Show last service', 'Battery health'], []);

  const handleSend = (text) => {
    const next = text.trim();
    if (!next) return;
    const response =
      cannedResponses.find(({ match }) => match.test(next))?.reply ||
      'I can help with booking and battery passport questions. Try asking about warranty, last service, or pickup.';
    setMessages((current) => [...current, { role: 'user', text: next }, { role: 'assistant', text: response }]);
    setInput('');
  };

  return (
    <div className="glass rounded-3xl p-5 shadow-glow">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-lg font-semibold text-slate-900">{battery.maxMan.name}</div>
          <div className="text-sm text-slate-400">Service booking and doubt clearance</div>
        </div>
        <div className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">Online</div>
      </div>

      <div className="max-h-72 space-y-3 overflow-auto rounded-2xl border border-emerald-100 bg-emerald-50 p-3">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm ${
              message.role === 'user' ? 'ml-auto bg-emerald-600 text-white' : 'bg-white text-slate-700'
            }`}
          >
            {message.text}
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => handleSend(prompt)}
            className="rounded-full border border-emerald-100 bg-white px-3 py-2 text-xs text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-700"
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && handleSend(input)}
          className="field"
          placeholder="Ask Max Man about service or warranty"
        />
        <button
          type="button"
          onClick={() => handleSend(input)}
          className="rounded-2xl bg-emerald-600 px-4 py-3 font-semibold text-white transition hover:bg-emerald-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}
