export const POWER_LIMIT_KW = 100;

/**
 * Calculates total power of all stations
 */
export function getTotalPower(stations) {
  return stations.reduce((sum, s) => sum + s.currentPowerKW, 0);
}

/**
 * Finds the station with highest power load
 */
export function getHighestLoadStation(stations) {
  if (!stations || stations.length === 0) return null;
  return stations.reduce((max, s) => s.currentPowerKW > max.currentPowerKW ? s : max);
}

/**
 * MAIN LOGIC: Throttle highest-load charger to bring total under 100kW
 * Returns: { stationId, newPowerKW, throttledBy } or null if no action needed
 */
export function calculateThrottle(stations) {
  if (!stations || stations.length === 0) return null;

  const total = getTotalPower(stations);

  if (total <= POWER_LIMIT_KW) {
    return null;
  }

  const highest = getHighestLoadStation(stations);
  if (!highest) return null;

  const excess = total - POWER_LIMIT_KW;
  const newPowerKW = Math.max(0, highest.currentPowerKW - excess);

  return {
    stationId: highest.id,
    locationName: highest.locationName,
    oldPowerKW: highest.currentPowerKW,
    newPowerKW: Number(newPowerKW.toFixed(1)),
    throttledBy: Number(excess.toFixed(1))
  };
}