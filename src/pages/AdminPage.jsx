import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { getBatteries } from '../services/api';
import StatCard from '../components/StatCard';
import ChartPanel from '../components/ChartPanel';

export default function AdminPage() {
  const [batteries, setBatteries] = useState([]);

  useEffect(() => {
    getBatteries().then(setBatteries);
  }, []);

  const summary = useMemo(() => {
    const count = batteries.length || 1;
    const avgSoh = Math.round(batteries.reduce((sum, item) => sum + item.stateOfHealth, 0) / count);
    const avgTemp = (batteries.reduce((sum, item) => sum + item.temperatureAvg, 0) / count).toFixed(1);
    const totalCells = batteries.reduce((sum, item) => sum + item.cells.length, 0);
    const resolved = batteries.filter((item) => item.lastService.status === 'Resolved').length;
    return { avgSoh, avgTemp, totalCells, resolved };
  }, [batteries]);

  const chemistryLabels = batteries.map((battery) => battery.batteryId);
  const chemistryValues = batteries.map((battery) => battery.stateOfHealth);
  const cellCounts = batteries.map((battery) => battery.cells.length);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-[2rem] p-6 shadow-glow">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-sm uppercase tracking-[0.28em] text-emerald-700">Admin Console</div>
            <h2 className="mt-2 text-3xl font-semibold text-white">Confidential battery traceability</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
              This view exposes plant data, cell genealogy, firmware, service risk signals, and audit-ready metrics. Keep it behind auth in production.
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            Confidential access only
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Fleet batteries" value={batteries.length} hint="Loaded from traceability data" />
          <StatCard label="Avg SOH" value={`${summary.avgSoh}%`} hint="Fleet health snapshot" />
          <StatCard label="Avg temp" value={`${summary.avgTemp}°C`} hint="Thermal average" />
          <StatCard label="Cells tracked" value={summary.totalCells} hint="Cell-level genealogy" />
        </div>
      </motion.div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <ChartPanel title="Battery health by unit" subtitle="State of health across the passport fleet" labels={chemistryLabels} values={chemistryValues} color="#16a34a" />
        <ChartPanel title="Cell inventory by battery" subtitle="Traceability depth at cell level" labels={chemistryLabels} values={cellCounts} color="#22c55e" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {batteries.map((battery) => (
          <div key={battery.batteryId} className="glass rounded-[2rem] p-6 shadow-glow">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-lg font-semibold text-slate-900">{battery.batteryId}</div>
                <div className="text-sm text-slate-500">{battery.vehicleModel} · {battery.batteryType}</div>
              </div>
              <div className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">{battery.batteryStatus}</div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-slate-600">
                <div className="font-medium text-slate-900">Plant details</div>
                <div className="mt-2 space-y-1">
                  <div>Plant: {battery.plantName}</div>
                  <div>Line: {battery.productionLine}</div>
                  <div>Batch: {battery.batchNo}</div>
                  <div>Firmware: {battery.firmwareVersion}</div>
                  <div>Insulation: {battery.insulationResistance}</div>
                </div>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-slate-600">
                <div className="font-medium text-slate-900">Risk flags</div>
                <div className="mt-2 space-y-1">
                  {battery.alerts.map((alert) => (
                    <div key={alert}>• {alert}</div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-emerald-100">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-emerald-50 text-slate-600">
                  <tr>
                    <th className="px-4 py-3">Cell</th>
                    <th className="px-4 py-3">Module</th>
                    <th className="px-4 py-3">Voltage</th>
                    <th className="px-4 py-3">Temp</th>
                    <th className="px-4 py-3">IR</th>
                    <th className="px-4 py-3">Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {battery.cells.map((cell) => (
                    <tr key={cell.cellId} className="border-t border-emerald-100 text-slate-700">
                      <td className="px-4 py-3">{cell.cellId}</td>
                      <td className="px-4 py-3">{cell.module}</td>
                      <td className="px-4 py-3">{cell.voltage.toFixed(2)} V</td>
                      <td className="px-4 py-3">{cell.temperature.toFixed(1)} C</td>
                      <td className="px-4 py-3">{cell.internalResistance.toFixed(1)} mOhm</td>
                      <td className="px-4 py-3">{cell.grading}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-slate-600">
              <div className="font-medium text-slate-900">Service intelligence</div>
              <div className="mt-2 grid gap-2 md:grid-cols-2">
                <div>Last service: {battery.lastService.date}</div>
                <div>Center: {battery.lastService.center}</div>
                <div>Technician: {battery.lastService.technician}</div>
                <div>Next due: {battery.lastService.nextDue}</div>
                <div>SOH: {battery.stateOfHealth}%</div>
                <div>Fast charges: {battery.fastCharges}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
