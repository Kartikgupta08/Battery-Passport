import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

export default function ChartPanel({ title, subtitle, labels, values, color = '#38bdf8', type = 'bar' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const chart = new Chart(canvasRef.current, {
      type,
      data: {
        labels,
        datasets: [
          {
            label: title,
            data: values,
            borderRadius: 12,
            backgroundColor: color,
            borderColor: color,
            borderWidth: type === 'doughnut' ? 0 : 1,
            cutout: type === 'doughnut' ? '68%' : undefined,
            maxBarThickness: 42,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: type === 'doughnut', position: 'bottom', labels: { color: '#334155' } },
        },
        scales:
          type === 'doughnut'
            ? {}
            : {
                x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(148,163,184,0.12)' } },
                y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(148,163,184,0.12)' } },
              },
      },
    });

    return () => chart.destroy();
  }, [labels, values, title, color]);

  return (
    <div className="glass rounded-3xl p-5 shadow-glow">
      <div className="mb-5">
        <div className="text-lg font-semibold text-slate-900">{title}</div>
        <div className="text-sm text-slate-500">{subtitle}</div>
      </div>
      <div className="h-72">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
