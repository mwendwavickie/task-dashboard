import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { 
    FiHome, 
    FiFolder, 
    FiCheckSquare, 
    FiSettings,
    FiChevronLeft,
    FiChevronRight,
    FiUsers,
    FiCalendar,
    FiHelpCircle,
    FiLogOut
} from "react-icons/fi";
import styles from "./Sidebar.module.css";

const Sidebar: React.FC = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const location = useLocation();

    const navItems = [
    {
        path: "/dashboard",
        label: "Dashboard",
        icon: <FiHome size={20} />,
        exact: true
    },
    {
        path: "/projects",
        label: "Projects",
        icon: <FiFolder size={20} />,
        exact: false
    },
    {
        path: "/tasks",
        label: "Tasks",
        icon: <FiCheckSquare size={20} />,
        exact: false
    },
    
    {
        path: "/team",
        label: "Team",
        icon: <FiUsers size={20} />,
        exact: false
    },
    {
        path: "/calendar",
        label: "Calendar",
        icon: <FiCalendar size={20} />,
        exact: false
    },
    
    ];

    const bottomItems = [
    {
        path: "/help",
        label: "Help & Support",
        icon: <FiHelpCircle size={20} />,
        exact: false
    },
    {
        path: "/settings",
        label: "Settings",
        icon: <FiSettings size={20} />,
        exact: false
    },
    ];

    const isActive = (path: string, exact: boolean) => {
    return exact 
        ? location.pathname === path
        : location.pathname.startsWith(path);
    };

    const handleLogout = () => {
    // Add your logout logic here
    console.log("Logging out...");
    };

    return (
    <aside className={`${styles.sidebar} ${isCollapsed ? styles.collapsed : ''}`}>
      {/* Header with Logo and Collapse Button */}
        <div className={styles.sidebarHeader}>
        {!isCollapsed && (
            <div className={styles.logo}>
                <div className={styles.logoIcon}>✓</div>
                <span className={styles.logoText}>Taskify</span>
            </div>
        )}
        {isCollapsed && (
            <div className={styles.logoCollapsed}>
                <div className={styles.logoIcon}>✓</div>
            </div>
        )}
        <button 
            className={styles.collapseButton}
            onClick={() => setIsCollapsed(!isCollapsed)}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
            {isCollapsed ? <FiChevronRight size={18} /> : <FiChevronLeft size={18} />}
        </button>
        </div>

      {/* Main Navigation */}
        <div className={styles.navScrollContainer}>
        <nav className={styles.nav}>
            <ul className={styles.navList}>
            {navItems.map((item) => (
                <li key={item.path} className={styles.navItem}>
                <NavLink
                    to={item.path}
                    className={`${styles.navLink} ${isActive(item.path, item.exact) ? styles.active : ''}`}
                    title={isCollapsed ? item.label : ''}
                >
                    <span className={styles.navIcon}>
                        {item.icon}
                        {item && !isCollapsed && (
                        <span className={styles.navBadge}></span>
                    )}
                    </span>
                    {!isCollapsed && (
                    <span className={styles.navLabel}>{item.label}</span>
                    )}
                    
                </NavLink>
                </li>
            ))}
            </ul>
        </nav>
        </div>

      {/* Bottom Navigation */}
        <div className={styles.sidebarFooter}>
        <nav className={styles.nav}>
            <ul className={styles.navList}>
            {bottomItems.map((item) => (
                <li key={item.path} className={styles.navItem}>
                <NavLink
                    to={item.path}
                    className={`${styles.navLink} ${isActive(item.path, item.exact) ? styles.active : ''}`}
                    title={isCollapsed ? item.label : ''}
                >
                    <span className={styles.navIcon}>{item.icon}</span>
                    {!isCollapsed && (
                    <span className={styles.navLabel}>{item.label}</span>
                    )}
                </NavLink>
                </li>
            ))}
            
            {/* Logout Button */}
            <li className={styles.navItem}>
                <button 
                className={`${styles.navLink} ${styles.logoutButton}`}
                onClick={handleLogout}
                title={isCollapsed ? "Logout" : ""}
                >
                <span className={styles.navIcon}>
                    <FiLogOut size={20} />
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