import React, { useContext, useState } from "react";
import { FiSearch, FiSun, FiMoon, FiBell, FiX } from "react-icons/fi";
import { ThemeContext } from "../../context/ThemeContext";
import styles from "./Header.module.css";

/**
 * Header Component
 * - Displays greeting & user name
 * - Search bar with clear button
 * - Theme toggle
 * - Notifications dropdown
 * - User profile dropdown
 */
const Header: React.FC = () => {
    const { theme, toggleTheme, isSidebarCollapsed } =
        useContext(ThemeContext);

    /*  State  */
    const [searchQuery, setSearchQuery] = useState("");
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);

    /* -------------------- Mock User (Replace with Firebase Auth later) -------------------- */
    const user = {
        displayName: "John Doe",
        email: "johndoe@taskify.com",
        role: "Admin",
        avatarInitials: "JD",
        isOnline: true,
    };

    /* -------------------- Notifications -------------------- */
    const notifications = [
        { id: 1, title: "New task assigned", time: "2 min ago", read: false },
        { id: 2, title: "Project deadline approaching", time: "1 hour ago", read: false },
        { id: 3, title: "Team meeting in 30 minutes", time: "2 hours ago", read: true },
    ];

    const unreadCount = notifications.filter(n => !n.read).length;

    /* -------------------- Helpers -------------------- */
    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return "Good Morning";
        if (hour < 18) return "Good Afternoon";
        return "Good Evening";
    };

    /* -------------------- Handlers -------------------- */
    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;
        console.log("Searching for:", searchQuery);
    };

    const clearSearch = () => setSearchQuery("");

    const toggleNotifications = () => {
        setShowNotifications(prev => !prev);
        setShowProfileMenu(false);
    };

    const toggleProfileMenu = () => {
        setShowProfileMenu(prev => !prev);
        setShowNotifications(false);
    };

    const closeOverlays = () => {
        setShowNotifications(false);
        setShowProfileMenu(false);
    };

    const handleLogout = () => {
        console.log("Logging out...");
        setShowProfileMenu(false);
    };

    /* -------------------- JSX -------------------- */
    return (
        <header
            className={`${styles.header} ${
                isSidebarCollapsed ? styles.sidebarCollapsed : ""
            }`}
        >
            {/* ================= LEFT ================= */}
            <div className={styles.leftSection}>
                {/* Greeting */}
                <div className={styles.welcomeSection}>
                    <h2 className={styles.greeting}>
                        {getGreeting()},
                        <span className={styles.userName}>
                            {" "}{user.displayName}
                        </span>
                    </h2>
                </div>

                {/* Search */}
                <form
                    className={styles.searchContainer}
                    onSubmit={handleSearchSubmit}
                >
                    <FiSearch className={styles.searchIcon} />

                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search tasks, projects..."
                        className={styles.searchInput}
                        aria-label="Search"
                    />

                    {searchQuery && (
                        <button
                            type="button"
                            className={styles.clearSearch}
                            onClick={clearSearch}
                            aria-label="Clear search"
                        >
                            <FiX size={20}/>
                        </button>
                    )}
                </form>
            </div>

            {/* ================= RIGHT ================= */}
            <div className={styles.rightSection}>
                {/* Theme Toggle */}
                <button
                    className={styles.iconButton}
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                >
                    <span className={styles.headerIcon}>
                    {theme === "dark" ? <FiSun size={20} /> : <FiMoon  size={20}/>}
                    </span>
                </button>

                {/* Notifications */}
                <div className={styles.notificationWrapper}>
                    <button
                        className={`${styles.iconButton} ${
                            showNotifications ? styles.active : ""
                        }`}
                        onClick={toggleNotifications}
                        aria-label="Notifications"
                    >
                        <span className={styles.headerIcon}>
                        <FiBell />
                        </span>
                        {unreadCount > 0 && (
                            <span className={styles.notificationBadge}>
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    {showNotifications && (
                        <div className={styles.notificationDropdown}>
                            <h4 className={styles.dropdownTitle}>
                                Notifications
                            </h4>

                            {notifications.map((n) => (
                                <div
                                    key={n.id}
                                    className={`${styles.notificationItem} ${
                                        n.read ? styles.read : styles.unread
                                    }`}
                                >
                                    <p>{n.title}</p>
                                    <span>{n.time}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Profile */}
                <div className={styles.profileWrapper}>
                    <button
                        className={styles.profileButton}
                        onClick={toggleProfileMenu}
                        aria-expanded={showProfileMenu}
                    >
                        <div className={styles.avatar}>
                            <span className={styles.avatarInitials}>
                                {user.avatarInitials}
                            </span>
                            {user.isOnline && (
                                <span className={styles.onlineIndicator} />
                            )}
                        </div>
                    </button>

                    {showProfileMenu && (
                        <div className={styles.profileDropdown}>
                            <div className={styles.profileInfo}>
                                <strong>{user.displayName}</strong>
                                <span>{user.email}</span>
                            </div>

                            <button>View Profile</button>
                            <button>Settings</button>
                            <button onClick={handleLogout}>Logout</button>
                        </div>
                    )}
                </div>
            </div>

            {/* Backdrop */}
            {(showNotifications || showProfileMenu) && (
                <div
                    className={styles.backdrop}
                    onClick={closeOverlays}
                />
            )}
        </header>
    );
};

export default Header;
