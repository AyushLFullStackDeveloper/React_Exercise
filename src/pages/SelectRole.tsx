import React, { useState, CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import logoBlack from "../assets/images/logo_black.png";
import logoWhite from "../assets/images/logo_white.png";
import { User, Institute } from "../utils/auth";

// SVGs
const ShieldIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        <circle cx="12" cy="11" r="3"></circle>
    </svg>
);

const AwardIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="7"></circle>
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
        <circle cx="12" cy="8" r="3" fill="#7c3aed" stroke="#7c3aed"></circle>
        <path d="M12 5v2" stroke="white" strokeWidth="2"></path>
    </svg>
);

const CapIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 11.5V17c0 1.5 3 3 8 3s8-1.5 8-3v-5.5"></path>
        <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
    </svg>
);

const PeopleIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
);

const ChevronRightIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
);

const ArrowLeftIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
);

const LocationIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
        <circle cx="12" cy="10" r="3"></circle>
    </svg>
);

const CheckBadgeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#3b82f6" stroke="none">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01" stroke="white" strokeWidth="2" fill="none"></polyline>
    </svg>
);

const InstituteLogoSVG = () => (
    <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="48" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2"/>
        <path d="M50 20L80 80H20L50 20Z" fill="#0f172a"/>
        <circle cx="50" cy="65" r="10" fill="#fcd34d"/>
    </svg>
);

interface RoleData {
    desc: string;
    icon: React.ReactNode;
}

const roleMapping: Record<string, RoleData> = {
    "Administrator": { desc: "Full system access", icon: <ShieldIcon /> },
    "Admin": { desc: "Full system access", icon: <ShieldIcon /> },
    "Principal": { desc: "Institute oversight", icon: <AwardIcon /> },
    "Teacher": { desc: "Class & grading", icon: <CapIcon /> },
    "Parent": { desc: "Child progress", icon: <PeopleIcon /> },
    "Driver": { desc: "Transportation access", icon: <ShieldIcon /> },
    "Student": { desc: "Learning resources", icon: <CapIcon /> }
};

const SelectRole: React.FC = () => {
    const navigate = useNavigate();
    const [hoverIndex, setHoverIndex] = useState<number | null>(null);
    
    const storedUserData = localStorage.getItem("user");
    const user: User = storedUserData ? JSON.parse(storedUserData) : { institutes: [], name: "Alex", email: "", id: 0 };
    const initials = user.name ? user.name.substring(0, 2).toUpperCase() : "US";
    
    const storedInstituteData = localStorage.getItem("selectedInstitute");
    let selectedInstitute: Institute | null = storedInstituteData ? JSON.parse(storedInstituteData) : null;
    if (!selectedInstitute && user.institutes.length === 1) {
        selectedInstitute = user.institutes[0];
    }

    if (!selectedInstitute) {
        return <p style={{ textAlign: "center", marginTop: "50px", color: "var(--text-primary)" }}>No institute selected.</p>;
    }

    let roles: string[] = selectedInstitute.roles || [];

    // Fallback visually if dummy data lacks full roles list from screenshot
    if (roles.length === 0) {
        roles = ["Admin", "Principal", "Teacher", "Parent"];
    }

    const handleRoleClick = (role: string) => {
        localStorage.setItem("selectedRole", role);
        navigate("/dashboard");
    };

    return (
        <div style={styles.container}>
            {/* HEADER */}
            <div style={styles.header}>
                <div style={styles.logoBox}>
                    <img src={logoBlack} alt="logo" className="logo-light" style={{ width: "1.5rem" }} />
                    <img src={logoWhite} alt="logo" className="logo-dark" style={{ width: "1.5rem" }} />
                    <span style={styles.logoText}>SchoolCoreOS</span>
                </div>
                <div style={styles.profile}>{initials}</div>
            </div>

            {/* CONTENT */}
            <div style={styles.content}>
                
                {/* Change Institute Button */}
                <button style={styles.changeInstituteBtn} onClick={() => navigate("/select-institute")}>
                    <ArrowLeftIcon />
                    Change Institute
                </button>

                {/* Selected Institute Card */}
                <div style={{...(styles.card as CSSProperties), ...(styles.selectedInstCard as CSSProperties), marginBottom: "40px", cursor: "default"}}>
                    <div style={styles.left}>
                        <InstituteLogoSVG />
                        <div style={{textAlign: "left"}}>
                            <h3 style={styles.instName}>{selectedInstitute.name}</h3>
                            <p style={styles.location}>
                                <LocationIcon /> Mumbai, Maharashtra
                            </p>
                        </div>
                    </div>
                    <div>
                        <CheckBadgeIcon />
                    </div>
                </div>

                <h1 style={styles.title}>Choose Your Role</h1>
                <p style={styles.subtitle}>
                    Select how you'd like to access {selectedInstitute.name}
                </p>

                {/* LIST */}
                <div style={styles.list}>
                    {roles.map((roleName, i) => {
                        const rData = roleMapping[roleName] || { desc: "Access platform", icon: <ShieldIcon/> };
                        return (
                            <div
                                key={i}
                                onMouseEnter={() => setHoverIndex(i)}
                                onMouseLeave={() => setHoverIndex(null)}
                                onClick={() => handleRoleClick(roleName)}
                                style={{
                                    ...(styles.card as CSSProperties),
                                    transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                                    ...(hoverIndex === i ? (styles.roleCardHover as CSSProperties) : {}),
                                }}
                            >
                                <div style={styles.left}>
                                    <div style={styles.logoCircle}>
                                        {rData.icon}
                                    </div>
                                    <div style={{textAlign: "left"}}>
                                        <h3 style={styles.roleName}>{roleName}</h3>
                                        <p style={styles.roleDesc}>{rData.desc}</p>
                                    </div>
                                </div>
                                <div style={styles.right}>
                                    <span style={styles.arrow}>
                                        <ChevronRightIcon />
                                    </span>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* FOOTER */}
                <p style={styles.footer}>
                    Can't find your role ? Contact your institute administrator or email us at <a href="mailto:support@schoolcoreos.com" style={styles.link}>support@schoolcoreos.com</a>
                </p>
            </div>
        </div>
    );
}

const styles: Record<string, CSSProperties> = {

    container: {
        minHeight: "100vh",
        background: "var(--bg-color)",
        fontFamily: "'Inter', Arial, sans-serif",
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1.25rem 1.875rem",
    },

    logoBox: { 
        display: "flex",
        alignItems: "center", 
        gap: "0.625rem", 
        fontWeight: "700" 
    },

    logoText: { 
        fontSize: "1rem", 
        color: "var(--text-primary)" 
    },

    profile: {
        width: "2.25rem", 
        height: "2.25rem", 
        borderRadius: "50%", 
        background: "var(--profile-bg)",
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center", 
        fontWeight: "600",
        color: "var(--text-primary)", 
        boxShadow: "var(--shadow-sm)"
    },

    content: {
        maxWidth: "min(100%, 32.5rem)", 
        margin: "2.5rem auto", 
        textAlign: "center" as const, 
        padding: "0 1.25rem"
    },

    changeInstituteBtn: {
        display: "inline-flex", 
        alignItems: "center", 
        gap: "0.5rem",
        background: "var(--bg-card)", 
        color: "var(--text-primary)", 
        border: "1px solid var(--border-color)",
        padding: "0.625rem 1rem", 
        borderRadius: "1.25rem", 
        fontSize: "0.875rem", 
        fontWeight: "500",
        cursor: "pointer", 
        marginBottom: "1.875rem",
    },

    title: { 
        fontSize: "28px", 
        fontWeight: "700", 
        marginBottom: "0.625rem", 
        color: "var(--text-primary)" 
    },

    subtitle: { 
        color: "var(--text-secondary)", 
        marginBottom: "1.875rem", 
        fontSize: "0.9375rem" 
    },

    list: { 
        display: "flex", 
        flexDirection: "column", 
        gap: "0.875rem", 
        marginBottom: "3.125rem" 
    },

    card: {
        width: "100%", 
        boxSizing: "border-box", 
        background: "var(--bg-card)", 
        padding: "1rem 1.25rem",
        borderRadius: "0.75rem", 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center",
        border: "1px solid var(--border-color)", 
        transition: "all 0.2s ease", 
        cursor: "pointer",
        boxShadow: "var(--shadow-sm)",
    },

    roleCardHover: {
        borderColor: "#3b82f6",
        boxShadow: "0 8px 24px -4px rgba(59, 130, 246, 0.2)",
        transform: "translateY(-2px)",
    },

    selectedInstCard: {
        background: "var(--stat-bg-1)",
        borderColor: "var(--stat-desc-1)",
        padding: "1.25rem"
    },

    left: { 
        display: "flex", 
        alignItems: "center", 
        gap: "1rem" 
    },

    logoCircle: {
        width: "3rem", 
        height: "3rem", 
        borderRadius: "0.75rem", 
        background: "var(--icon-bg)",
        border: "1px solid var(--border-color)", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center",
    },

    instName: { 
        margin: "0 0 0.25rem 0", 
        fontSize: "1rem", 
        fontWeight: "600", 
        color: "var(--text-primary)" 
    },

    location: { 
        margin: 0, 
        fontSize: "0.8125rem", 
        color: "var(--text-secondary)", 
        display: "flex", 
        alignItems: "center", 
        gap: "0.25rem" 
    },

    roleName: { 
        margin: "0 0 0.25rem 0", 
        fontSize: "1rem", 
        fontWeight: "600", 
        color: "var(--text-primary)" 
    },
    roleDesc: { 
        margin: 0, 
        fontSize: "0.8125rem", 
        color: "var(--text-secondary)" 
    },
    
    right: { display: "flex", alignItems: "center", gap: "0.75rem" },
    arrow: {
        background: "var(--icon-bg)", padding: "0.375rem 0.5rem", borderRadius: "0.5rem",
        display: "flex", alignItems: "center", justifyContent: "center",
    },
    footer: { fontSize: "0.8125rem", color: "var(--text-secondary)" },
    link: { color: "#3b82f6", textDecoration: "none" },
};

export default SelectRole;
