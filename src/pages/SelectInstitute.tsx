import React, { useState, CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import logoBlack from "../assets/images/logo_black.png";
import logoWhite from "../assets/images/logo_white.png";
import { User, Institute } from "../utils/auth";

// Inline SVG components to replace react-icons
interface IconProps {
    size: number;
    color?: string;
}

const SchoolIcon: React.FC<IconProps> = ({ size, color }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 3L1 9L12 15L21 10.09V17H23V9L12 3ZM5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" />
    </svg>
);

const ChevronRightIcon: React.FC<IconProps> = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
);

const SelectInstitute: React.FC = () => {
    const navigate = useNavigate();

    const storedUser = localStorage.getItem("user");
    const user: User = storedUser ? JSON.parse(storedUser) : { institutes: [], name: "Alex", email: "", id: 0 };
    
    const [search, setSearch] = useState<string>("");
    const [hoverIndex, setHoverIndex] = useState<number | null>(null);
    
    const firstName = user.name ? user.name.split(" ")[0] : "User";
    const initials = user.name ? user.name.substring(0, 2).toUpperCase() : "US";

    // Filter institutes
    const filteredInstitutes = user.institutes.filter((inst) =>
        inst.name.toLowerCase().includes(search.toLowerCase())
    );

    // Click logic
    const handleInstituteClick = (inst: Institute) => {
        localStorage.setItem("selectedInstitute", JSON.stringify(inst));

        if (inst.roles.length === 1) {
            localStorage.setItem("selectedRole", inst.roles[0]);
            navigate("/dashboard");
        } else {
            navigate("/select-role");
        }
    };

    return (
        <div style={styles.container}>

            {/* HEADER */}
            <div style={styles.header}>
                <div style={styles.logoBox}>
                    <img src={logoBlack} alt="logo" className="logo-light" style={{ width: "28px" }} />
                    <img src={logoWhite} alt="logo" className="logo-dark" style={{ width: "28px" }} />
                    <span style={styles.logoText}>SchoolCoreOS</span>
                </div>
                <div style={{display: "flex", gap: "15px", alignItems: "center"}}>
                    <div style={styles.profile}>{initials}</div>
                </div>
            </div>

            {/* CONTENT */}
            <div style={styles.content}>
                <h1 style={styles.title}>Hi, {firstName} 👋</h1>
                <p style={styles.subtitle}>
                    Select your institute to access your dashboard
                </p>

                {/* SEARCH */}
                {user.institutes.length > 3 && (
                    <input
                        type="text"
                        placeholder="Search your institute..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={styles.search}
                    />
                )}

                {/* LIST */}
                <div style={styles.list}>
                    {filteredInstitutes.map((inst, i) => (
                        <div
                            key={i}
                            onMouseEnter={() => setHoverIndex(i)}
                            onMouseLeave={() => setHoverIndex(null)}
                            onClick={() => handleInstituteClick(inst)}
                            style={{
                                ...(styles.card as CSSProperties),
                                ...(hoverIndex === i ? (styles.hoverCard as CSSProperties) : {})
                            }}
                        >
                            <div style={styles.left}>
                                <div style={styles.logoCircle}>
                                    <SchoolIcon size={18} color="#4f46e5" />
                                </div>

                                <div style={{ textAlign: "left" }}>
                                    <h3 style={styles.instName}>{inst.name}</h3>
                                    <p style={styles.location}>Mumbai, Maharashtra</p>
                                </div>
                            </div>

                            <div style={styles.right}>
                                <span style={styles.type}>School</span>
                                <span style={styles.arrow}>
                                    <ChevronRightIcon size={16} />
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* EMPTY STATE */}
                {filteredInstitutes.length === 0 && (
                    <p style={styles.empty}>No institute found</p>
                )}

                {/* FOOTER */}
                <p style={styles.footer}>
                    Can't find your institute? Contact your institute administrator or email
                    us at <a href="mailto:support@schoolcoreos.com" style={{...styles.link, textDecoration: "none"}}>support@schoolcoreos.com</a>
                </p>
            </div>
        </div>
    );
}

const styles: Record<string, CSSProperties> = {
    container: {
        minHeight: "100vh",
        background: "var(--bg-color)",
        padding: "20px",
        fontFamily: "'Inter', Arial, sans-serif",
    },
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "30px",
    },
    logoBox: { display: "flex", alignItems: "center", gap: "10px", fontWeight: "600" },
    logoText: { fontSize: "16px", color: "var(--text-primary)" },
    profile: {
        width: "36px", height: "36px", borderRadius: "50%", background: "var(--profile-bg)",
        display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-primary)", fontWeight: "600"
    },
    content: { maxWidth: "520px", margin: "0 auto", textAlign: "center" },
    title: { fontSize: "28px", fontWeight: "700", marginBottom: "8px", color: "var(--text-primary)" },
    subtitle: { color: "var(--text-secondary)", marginBottom: "20px" },
    search: {
        width: "100%", padding: "14px", borderRadius: "12px", border: "1px solid var(--search-border)",
        background: "var(--bg-card)", color: "var(--text-primary)", marginBottom: "20px",
        boxSizing: "border-box", outline: "none",
    },
    list: { display: "flex", flexDirection: "column", gap: "14px" },
    card: {
        width: "100%", boxSizing: "border-box", padding: "16px 18px", borderRadius: "14px",
        display: "flex", justifyContent: "space-between", alignItems: "center", color: "var(--text-primary)",
        cursor: "pointer", transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)", border: "1px solid var(--border-color)", background: "var(--bg-card)",
    },
    hoverCard: { boxShadow: "var(--shadow-md)", transform: "translateY(-2px)", borderColor: "var(--text-secondary)" },
    left: { display: "flex", alignItems: "center", gap: "14px" },
    logoCircle: {
        width: "44px", height: "44px", borderRadius: "50%", background: "var(--icon-bg)",
        display: "flex", alignItems: "center", justifyContent: "center",
    },
    instName: { margin: 0, fontSize: "16px", fontWeight: "600", color: "var(--text-primary)" },
    location: { margin: 0, fontSize: "13px", color: "var(--text-secondary)" },
    right: { display: "flex", alignItems: "center", gap: "12px" },
    type: { fontSize: "13px", color: "var(--text-secondary)" },
    arrow: {
        background: "var(--icon-bg)", padding: "6px 10px", borderRadius: "8px",
        display: "flex", alignItems: "center", justifyContent: "center"
    },
    empty: { marginTop: "10px", color: "var(--text-secondary)" },
    footer: { marginTop: "25px", fontSize: "12px", color: "var(--text-secondary)" },
    link: { color: "#3b82f6" },
};

export default SelectInstitute;