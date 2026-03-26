import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { users } from "../data/dummyData";
import { handleUserFlow } from "../utils/auth";
import logoBlack from "../assets/images/logo_black.png";
import logoWhite from "../assets/images/logo_white.png";
import ThemeToggle from "../components/ThemeToggle";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = () => {
        if (!email || !password) {
            setError("Please enter email and password");
            return;
        }

        setIsLoading(true);

        setTimeout(() => {
            const user = users[email];

            if (!user || user.password !== password) {
                setError("Incorrect credentials");
                setIsLoading(false);
                return;
            }

            localStorage.setItem("user", JSON.stringify(user));

            const result = handleUserFlow(user);

            if (result.error) {
                setError(result.error);
                setIsLoading(false);
            } else {
                navigate(result.route);
            }
        }, 600);
    };

    return (

        <div style={styles.container}>
            
            <div style={styles.themeToggleWrapper}>
                <ThemeToggle />
            </div>

            <div style={styles.card}>

                {/* LOGO */}
                <div style={styles.logo}>
                    <img src={logoBlack} alt="logo" className="logo-light" style={{ width: "90px" }} />
                    <img src={logoWhite} alt="logo" className="logo-dark" style={{ width: "90px" }} />
                </div>

                {/* TITLE */}
                <h1 style={styles.title}>SchoolCoreOS Login</h1>

                {/* INPUTS */}
                <div style={styles.inputGroup}>
                    <label htmlFor="emailInput" style={styles.label}>Email Address</label>
                    <input
                        id="emailInput"
                        type="email"
                        placeholder="abc@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={styles.input}
                        onFocus={(e) => e.target.style.borderColor = "var(--btn-bg)"}
                        onBlur={(e) => e.target.style.borderColor = "var(--border-color)"}
                    />
                </div>

                <div style={styles.inputGroup}>
                    <label htmlFor="passwordInput" style={styles.label}>Password</label>
                    <input
                        id="passwordInput"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={styles.input}
                        onFocus={(e) => e.target.style.borderColor = "var(--btn-bg)"}
                        onBlur={(e) => e.target.style.borderColor = "var(--border-color)"}
                    />
                </div>

                {error && <p style={styles.error}>{error}</p>}

                {/* BUTTON */}
                <button style={styles.button} onClick={handleLogin} disabled={isLoading}>
                    {isLoading ? "LOGGING IN..." : "LOGIN"}
                </button>

            </div>

        </div>
    );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "var(--bg-color)",
    position: "relative",
  },

  themeToggleWrapper: {
    position: "absolute",
    top: "20px",
    right: "20px",
  },

  card: {
    width: "100%",
    maxWidth: "400px",
    boxSizing: "border-box",
    padding: "40px 30px",
    borderRadius: "16px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "18px",
    background: "var(--bg-card)",
    border: "1px solid var(--border-color)",
    boxShadow: "var(--shadow-md)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
  },

  logo: {
    display: "flex",
    justifyContent: "center",
  },

  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "var(--text-primary)",
    marginBottom: "10px",
    textAlign: "center",
  },

  inputGroup: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  label: {
    fontSize: "14px",
    fontWeight: "500",
    color: "var(--text-primary)",
    alignSelf: "flex-start",
  },

  input: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid var(--border-color)",
    fontSize: "16px",
    outline: "none",
    boxShadow: "var(--shadow-sm)",
    background: "var(--bg-card)",
    color: "var(--text-primary)",
    boxSizing: "border-box",
    transition: "0.2s"
  },

  button: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    background: "var(--btn-bg)",
    color: "var(--btn-text)",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "10px",
    transition: "0.2s"
  },

  error: {
    color: "#ef4444",
    fontSize: "13px",
    textAlign: "center",
  },
};

export default Login;