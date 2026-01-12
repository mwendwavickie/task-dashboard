import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
FiHome,
FiFolder,
FiCheckSquare,
FiUsers,
FiCalendar,
FiSettings,
FiHelpCircle,
FiLogOut,
FiChevronLeft,
FiChevronRight,
} from "react-icons/fi";
import styles from "./Sidebar.module.css";

/**
 * Sidebar navigation item type
 */
interface NavItem {
path: string;
label: string;
icon: React.ReactNode;
exact?: boolean;
}

const Sidebar: React.FC = () => {
const [isCollapsed, setIsCollapsed] = useState(false);
const location = useLocation();

/**
 * Main navigation items (top section)
 */
const mainNavItems: NavItem[] = [
    { path: "/dashboard", label: "Dashboard", icon: <FiHome />, exact: true },
    { path: "/projects", label: "Projects", icon: <FiFolder /> },
    { path: "/tasks", label: "Tasks", icon: <FiCheckSquare /> },
    { path: "/team", label: "Team", icon: <FiUsers /> },
    { path: "/calendar", label: "Calendar", icon: <FiCalendar /> },
];

/**
 * Bottom navigation items
 */
const bottomNavItems: NavItem[] = [
    { path: "/help", label: "Help & Support", icon: <FiHelpCircle /> },
    { path: "/settings", label: "Settings", icon: <FiSettings /> },
];

/**
 * Determine active state for links
 */
const isActiveRoute = (path: string, exact?: boolean) =>
    exact ? location.pathname === path : location.pathname.startsWith(path);

/**
 * Handle logout logic
 */
const handleLogout = () => {
    console.log("Logging out...");
    // TODO: integrate Firebase logout
};

/* Reusable navigation renderer
*/
const renderNavItems = (items: NavItem[]) =>
items.map(({ path, label, icon, exact }) => (
<li key={path} className={styles.navItem}>
    <NavLink
    to={path}
    className={() =>
        `${styles.navLink} ${
        isActiveRoute(path, exact) ? styles.active : ""
        }`
    }
    >
    {/* 🔹 Tooltip wrapper added HERE */}
    <span className={styles.iconWrapper}>
        <span className={styles.navIcon}>{icon}</span>

        {/* 🔹 Tooltip text (only visible when collapsed) */}
        {isCollapsed && (
        <span className={styles.tooltip}>{label}</span>
        )}
    </span>

    {!isCollapsed && (
        <span className={styles.navLabel}>{label}</span>
    )}
    </NavLink>
</li>
));

return (
    <aside
    className={`${styles.sidebar} ${
        isCollapsed ? styles.collapsed : ""
    }`}
    >
    {/* =================================
        Sidebar Header (Logo + Toggle)
    ================================= */}
    <div className={styles.sidebarHeader}>
        <div className={styles.logo}>
        <div className={styles.logoIcon}>✓</div>
        {!isCollapsed && <span className={styles.logoText}>Taskify</span>}
        </div>

        <button
        className={styles.collapseButton}
        onClick={() => setIsCollapsed((prev) => !prev)}
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
        {isCollapsed ? <FiChevronRight /> : <FiChevronLeft />}
        </button>
    </div>

    {/* =================================
        Main Navigation (Scrollable)
    ================================= */}
    <div className={styles.navScrollContainer}>
        <nav className={styles.nav}>
        <ul className={styles.navList}>
            {renderNavItems(mainNavItems)}
        </ul>
        </nav>
    </div>

    {/* =================================
        Bottom Navigation
    ================================= */}
    <div className={styles.sidebarFooter}>
        <nav className={styles.nav}>
        <ul className={styles.navList}>
            {renderNavItems(bottomNavItems)}

            {/* Logout Button */}
            <li className={styles.navItem}>
                <button
                    className={`${styles.navLink} ${styles.logoutButton}`}
                    onClick={handleLogout}
                >
                    {/* 🔹 Tooltip wrapper added HERE */}
                    <span className={styles.iconWrapper}>
                    <span className={styles.navIcon}>
                        <FiLogOut />
                    </span>

                    {isCollapsed && (
                        <span className={styles.tooltip}>Logout</span>
                    )}
                    </span>

                    {!isCollapsed && (
                    <span className={styles.navLabel}>Logout</span>
                    )}
                </button>
                </li>

        </ul>
        </nav>
    </div>
    </aside>
);
};

export default Sidebar;
