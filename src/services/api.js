import axios from 'axios';
import { batteryPassportData } from '../data/mockBatteries';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 8000,
});

const isLiveApi = Boolean(import.meta.env.VITE_API_BASE_URL);

const wait = (value) => new Promise((resolve) => setTimeout(() => resolve(value), 350));

export async function getBatteries() {
  if (!isLiveApi) return wait(batteryPassportData);
  const { data } = await api.get('/batteries');
  return data;
}

export async function getBatteryById(batteryId) {
  if (!isLiveApi) {
    return wait(batteryPassportData.find((battery) => battery.batteryId === batteryId) || null);
  }
  const { data } = await api.get(`/batteries/${batteryId}`);
  return data;
}

export async function submitServiceRequest(payload) {
  if (!isLiveApi) {
    const existing = JSON.parse(localStorage.getItem('battery-service-requests') || '[]');
    const next = {
      id: `REQ-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'Received',
      ...payload,
    };
    existing.unshift(next);
    localStorage.setItem('battery-service-requests', JSON.stringify(existing.slice(0, 20)));
    return wait(next);
  }
  const { data } = await api.post('/service-requests', payload);
  return data;
}
