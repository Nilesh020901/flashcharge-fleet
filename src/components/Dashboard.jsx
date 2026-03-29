import { useEffect, useState } from "react";
import { collection, onSnapshot, doc, updateDoc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { db, auth } from "../firebase";
import StationCard from "./StationCard";
import { getTotalPower, calculateThrottle } from "./GridOptimizer";
import styles from "./Dashboard.module.css";

export default function Dashboard() {
    const [stations, setStations] = useState([]);
    const [optimizing, setOptimizing] = useState(false);
    const [lastAction, setLastAction] = useState(null);

    useEffect(() => {
        const unsub = onSnapshot(collection(db, "stations"), snap => {
            setStations(snap.docs.map(d => ({ id: d.id, ...d.data() })));
        });
        return unsub;
    }, []);

    const totalPower = getTotalPower(stations);
    const isOverLimit = totalPower > 100;

    const handleOptimize = async () => {
        setOptimizing(true);
        const result = calculateThrottle(stations);

        if (!result) {
            setLastAction("✅ Fleet is already under 100kW. No action needed.");
            setOptimizing(false);
            return;
        }

        await updateDoc(doc(db, "stations", result.stationId), {
            currentPowerKW: result.newPowerKW,
            lastUpdated: new Date().toISOString()
        });

        setLastAction(`⚡ Throttled "${result.locationName}" from ${result.oldPowerKW}kW → ${result.newPowerKW}kW (reduced by ${result.throttledBy}kW)`);
        setOptimizing(false);
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>⚡ FlashCharge Fleet Monitor</h1>
                <button className={styles.logout} onClick={() => signOut(auth)}>Logout</button>
            </div>

            {/* Total Power Banner */}
            <div
                className={`${styles.banner} ${isOverLimit ? styles.bannerAlert : styles.bannerSafe}`}
            >
                <span>Total Fleet Power: <strong>{totalPower.toFixed(1)} kW</strong></span>
                <span>{isOverLimit ? "⚠️ OVER LIMIT" : "✅ NORMAL"}</span>
            </div>

            {/* Station Cards */}
            <div className={styles.grid}>
                {stations.map(s => <StationCard key={s.id} station={s} />)}
            </div>

            {/* AI Optimize Button */}
            <div className={styles.actionArea}>
                <button
                    className={`${styles.optimizeBtn} ${optimizing ? styles.btnLoading : styles.btnActive}`}
                    onClick={handleOptimize}
                    disabled={optimizing}
                >
                    {optimizing ? "Optimizing..." : "🤖 AI Optimize Grid"}
                </button>
                {lastAction && <p className={styles.actionLog}>{lastAction}</p>}
            </div>
        </div>
    );
}