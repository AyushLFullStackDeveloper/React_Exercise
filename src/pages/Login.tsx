import React, { useState, KeyboardEvent, CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import { users } from "../data/dummyData";
import { handleUserFlow } from "../utils/auth";
import logoBlack from "../assets/images/logo_black.png";
import logoWhite from "../assets/images/logo_white.png";
import ThemeToggle from "../components/ThemeToggle";
import Text from "../components/Text";

const Login: React.FC = () => {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const validateEmail = (email: string): boolean => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    const handleLogin = (): void => {
        if (!email || !password) {
            setError("Please enter both email and password");
            return;
        }

        if (!validateEmail(email)) {
            setError("Please enter a valid email address");
            return;
        }

        if (password.length < 3) {
            setError("Password must be at least 3 characters");
            return;
        }

        setIsLoading(true);
        setError(""); // Clear previous errors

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
                if (result.route) {
                    navigate(result.route);
                }
            }
        }, 600);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
        if (e.key === "Enter") {
            handleLogin();
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.themeToggleWrapper}>
                <ThemeToggle />
            </div>

            <div style={styles.card}>
                {/* LOGO & TITLE */}
                <div style={styles.logo}>
                    <img src={logoBlack} alt="logo" className="logo-light" style={{ width: "80px", display: "block" }} />
                    <img src={logoWhite} alt="logo" className="logo-dark" style={{ width: "80px", display: "block" }} />
                </div>
                <Text variant="h1" style={styles.title}>SchoolCoreOS</Text>

                {/* INPUTS */}
                <div style={styles.inputsContainer}>
                    <input
                        id="emailInput"
                        type="text"
                        placeholder="Username"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onKeyDown={handleKeyDown}
                        style={styles.input}
                    />

                    <div style={styles.passwordWrapper}>
                        <input
                            id="passwordInput"
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onKeyDown={handleKeyDown}
                            style={styles.input}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            style={styles.showHideBtn}
                        >
                            {showPassword ? (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                                    <line x1="1" y1="1" x2="23" y2="23"></line>
                                </svg>
                            ) : (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                    <circle cx="12" cy="12" r="3"></circle>
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {error && <Text variant="error" style={styles.error}>{error}</Text>}

                {/* BUTTON */}
                <button style={styles.button} onClick={handleLogin} disabled={isLoading}>
                    {isLoading ? "..." : "Continue"}
                </button>
            </div>

            {/* FOOTER */}
            <div style={styles.footer}>
                <Text variant="small" style={{ display: "inline" }}>
                    By continuing, you agree to our <span style={styles.link}>Terms & Privacy Policy</span>
                </Text>
            </div>
        </div>
    );
}

const styles: Record<string, CSSProperties> = {
    container: {
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "var(--bg-color)",
        position: "relative",
        fontFamily: '"Inter", sans-serif',
    },

    themeToggleWrapper: {
        position: "absolute",
        top: "24px",
        right: "24px",
    },

    card: {
        width: "100%",
        maxWidth: "600px",
        boxSizing: "border-box",
        padding: "40px 48px 48px 48px",
        borderRadius: "12px",
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        background: "var(--bg-card)",
        border: "0.5px solid var(--border-color)",
        boxShadow: "var(--shadow-md)",
    },

    logo: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: "12px",
    },

    title: {
        margin: "0 0 32px 0",
        textAlign: "center",
    },

    inputsContainer: {
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        marginBottom: "24px",
    },

    passwordWrapper: {
        position: "relative",
        display: "flex",
        alignItems: "center",
    },

    showHideBtn: {
        position: "absolute",
        right: "12px",
        background: "transparent",
        border: "none",
        color: "var(--text-secondary)",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0",
    },

    input: {
        width: "100%",
        padding: "12px 16px",
        borderRadius: "6px",
        border: "1px solid var(--border-color)",
        fontSize: "14px",
        fontFamily: '"Inter", sans-serif',
        outline: "none",
        background: "var(--bg-card)",
        color: "var(--text-primary)",
        boxSizing: "border-box",
        transition: "border-color 0.2s, background-color 0.2s, color 0.2s",
    },

    button: {
        width: "100%",
        padding: "13px",
        borderRadius: "6px",
        border: "none",
        background: "var(--btn-bg)",
        color: "var(--btn-text)",
        fontSize: "15px",
        fontFamily: '"Inter", sans-serif',
        fontWeight: "600",
        cursor: "pointer",
        transition: "background 0.2s",
    },

    error: {
        marginTop: "-12px",
        marginBottom: "16px",
    },

    footer: {
        position: "absolute",
        bottom: "32px",
        textAlign: "center",
        width: "100%",
    },

    link: {
        color: "#3b82f6",
        cursor: "pointer",
        fontWeight: "500",
    }
};

export default Login;