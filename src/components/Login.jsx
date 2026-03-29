import { useState } from "react";
import styles from "./Login.module.css";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";


export default function Login({ onLogin, onSwitch }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async () => {
        try {
            await signInWithEmailAndPassword(auth, email, password);
            onLogin();
        } catch (error) {
            setError("Invalid credentials");
        }
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>⚡ FlashCharge</h1>
                <p className={styles.subtitle}>Fleet Manager Login</p>
                <input
                    type="email"
                    className={styles.input}
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
                <input
                    className={styles.input}
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />
                {error && <p className={styles.error}>{error}</p>}
                <button className={styles.button} onClick={handleLogin}>Login</button>
                <p
                    style={{ marginTop: "1rem", cursor: "pointer", color: "#6b7280" }}
                    onClick={onSwitch}
                >
                    Don't have an account? Register
                </p>
            </div>
        </div>
    )
}