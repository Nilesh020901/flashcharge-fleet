import styles from "./StationCard.module.css";

export default function StationCard({ station }) {
  const powerColor =
    station.currentPowerKW > 40
      ? "#ef4444"
      : station.currentPowerKW > 25
      ? "#f59e0b"
      : "#10b981";

      console.log("call-", station.batteryPercent);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span
          className={`${styles.dot} ${
            station.status === "active"
              ? styles.active
              : styles.inactive
          }`}
        />
        <span className={styles.status}>
          {station.status.toUpperCase()}
        </span>
      </div>

      <h3 className={styles.name}>{station.locationName}</h3>

      <div className={styles.row}>
        <span className={styles.label}>⚡ Power</span>
        <span className={styles.value} style={{ color: powerColor }}>
          {station.currentPowerKW} kW
        </span>
      </div>

      <div className={styles.row}>
        <span className={styles.label}>🔋 Battery</span>
        <span className={styles.value}>
          {station.batteryPercent}%
        </span>
      </div>

      <div className={styles.batteryBar}>
        <div
          className={`${styles.batteryFill} ${
            station.batteryPercent > 50
              ? styles.high
              : station.batteryPercent > 20
              ? styles.medium
              : styles.low
          }`}
          style={{ width: `${station.batteryPercent}%` }}
        />
      </div>
    </div>
  );
}