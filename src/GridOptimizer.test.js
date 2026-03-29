import { describe, test, expect } from 'vitest';
import { getTotalPower, getHighestLoadStation, calculateThrottle, POWER_LIMIT_KW } from "./components/GridOptimizer";

const mockStations = [
    { id: "charger_001", locationName: "Viviana Mall", currentPowerKW: 45.0 },
    { id: "charger_002", locationName: "Hiranandani Estate", currentPowerKW: 12.5 },
    { id: "charger_003", locationName: "Thane Hub", currentPowerKW: 38.0 },
    { id: "charger_004", locationName: "Jupiter Parking", currentPowerKW: 22.5 },
];

describe("getTotalPower", () => {
    test("correctly sums all station powers", () => {
        expect(getTotalPower(mockStations)).toBe(118);
    })
    test("returns 0 for empty array", () => {
        expect(getTotalPower([])).toBe(0);
    });
})

describe("getHighestLoadStation", () => {
    test("identifies Viviana Mall as highest load (45kW)", () => {
        const highest = getHighestLoadStation(mockStations);
        expect(highest.id).toBe("charger_001");
        expect(highest.currentPowerKW).toBe(45.0);
    });
    test("returns null for empty array", () => {
    expect(getHighestLoadStation([])).toBeNull();
  });
})

describe("calculateThrottle", () => {
  test("throttles highest charger when total > 100kW", () => {
    const result = calculateThrottle(mockStations);
    expect(result).not.toBeNull();
    expect(result.stationId).toBe("charger_001"); // Viviana Mall
    expect(result.newPowerKW).toBe(27.0);          // 45 - 18 (excess) = 27
    expect(result.throttledBy).toBe(18);
  });

  test("returns null when total power is already under limit", () => {
    const lowStations = mockStations.map(s => ({ ...s, currentPowerKW: s.currentPowerKW * 0.5 }));
    expect(calculateThrottle(lowStations)).toBeNull();
  });

  test("returns null when total equals exactly 100kW", () => {
    const exactStations = [{ id: "x", currentPowerKW: 100 }];
    expect(calculateThrottle(exactStations)).toBeNull();
  });

  test("power limit constant is 100", () => {
    expect(POWER_LIMIT_KW).toBe(100);
  });
});