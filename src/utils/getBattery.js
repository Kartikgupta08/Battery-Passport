import { batteryPassportData } from '../data/mockBatteries';

export function getBatteryFromContext(batteryId) {
  return batteryPassportData.find((battery) => battery.batteryId === batteryId) || batteryPassportData[0];
}
