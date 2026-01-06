import React, { useState,  } from 'react';
import { ThemeContext  } from "../../context/ThemeContext";
import { FiSearch, FiSun, FiMoon,FiBell } from 'react-icons/fi';
//import { useAuth } from "../../context/AuthContext";
import styles from "./Header.module.css";

const Header: React.FC = () => {
    //const { user } = useAuth();
    const [searchQuery, setSearchQuery ] = useState('');
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const {theme, toggleTheme, isSidebarCollapsed} = React.useContext(ThemeContext);

    // Mock user data
    const user = {
        displayName: 'John Doe',
        email: 'johndoe@taskify.com',
        role: 'Admin',
        avatarInitials: 'JD',
        notifications: 3,
        isOnline: true

    };

    const handleSearch = (e: React.FormEvent ) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            console.log('Searching for:', searchQuery);
        }
    };

    const handleNotificationClick = () => {
        setShowNotifications(!showNotifications);
        setShowProfileMenu(false);
    };

    const handleProfileClick = () => {
        setShowProfileMenu(!showProfileMenu);
        setShowNotifications(false);
    };

    const handleLogout = () => {
        console.log('Logging out...');
        setShowProfileMenu(false);
    }

    const notifications = [
        { id: 1, title: 'New task assigned', time: '2 min ago', read: false },
        { id: 2, title: 'Project deadline approaching', time: '1 hour ago', read: false },
        { id: 3, title: 'Team meeting in 30 minutes', time: '2 hours ago', read: true },
        { id: 4, title: 'Design review completed', time: '1 day ago', read: true },

    ];

    const unreadNotifications = notifications.filter(n => !n.read).length;

    //Get greeting based on time of day
    const getGreeting = () => {
        const hour = new Date().getHours();
        if( hour < 12 ) return 'Good Morning';
        if( hour < 18 ) return 'Good Afternoon';
        return 'Good Evening';
    };

    return (
        <header className={`${styles.header} ${isSidebarCollapsed ? styles.sidebarCollapsed: ''}`}>

            <div className={styles.leftSection}>
                <div className = {styles.welcomeSection}>
                    <h2 className={ styles.greeting}>
                        {getGreeting()},<span className={styles.userName}>{user.displayName}</span> 
                    </h2>
                    
                </div>
                
                <form className={styles.searchContainer} onSubmit={handleSearch}>
                    <FiSearch className={styles.searchIcon} />
                    <input 
                        type="text"
                        placeholder="Search tasks, projects..."
                        className={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        aria-label="Search"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            className={styles.clearSearch}
                            onClick={() => setSearchQuery('')}
                            aria-label="Clear Search"
                        >
                            x
                        </button>

                    )}
                </form>
            </div>

            <div className={styles.rightSection}>
                {/* Theme Toggle Button */}
                <button
                    className={styles.iconButton}
                    onClick={toggleTheme}
                    aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                    title={`Switch to ${theme === 'dark' ? 'dark' : 'light'} mode`}
                    >
                        {theme === 'dark' ? <FiSun size={20}/>: <FiMoon size={20}/>}
                    </button>

                {/* Notifications */}
                <div className={styles.notificationWrapper}>
                    <button
                        className={`styles.iconButton} ${showNotifications ? styles.active : ''}`}
                        onClick={handleNotificationClick}
                        aria-label="Notifications"
                        title="Notifications"
                    >
                        <FiBell size={20} />
                        {unreadNotifications > 0 && (
                            <span className={styles.notificationBadge}>
                                {unreadNotifications}
                            </span>
                        )}
                    </button>

                    {showNotifications && (
                        <div className={styles.notificationDropdown}>
                            <div className={styles.notificationHeader}>
                                <h4>Notifications</h4>
                                <span className={styles.notificationCount}>{notifications.length} total </span>
                        </div>
                        <div className={styles.notificationList}>
                            {notifications.map((notification) => (
                                <div
                                    key={notification.id}
                                    className={`${styles.notificationItem} ${notification.read ? styles.read : styles.unread}`}
                                    >
                                        <div className={styles.notificationDot}></div>
                                        <div className={styles.notificationContent}>
                                            <p className={styles.notificationTitle}>{notification.title}</p>
                                            <span className={styles.notificationTime}>{notification.time}</span>
                                        </div>

                                </div>
                    ))}  
            </div>
            <button className={styles.viewAllButton}>View All Notifications</button>
            </div>
                )}
                </div>

                {/* User Profile */}
                <div className={styles.profileWrapper}>
                    <button
                        className={styles.profileButton}
                        onClick={handleProfileClick}
                        aria-label='User Profile'
                        aria-expanded={showProfileMenu}
                        >
                            <div className={styles.avatar}>
                                <div className={styles.userAvatar}>
                                    <span className={styles.avatarInitials}>{user.avatarInitials}</span>
                                    {user.isOnline && <span className={styles.onlineIndicator}></span>}
                                </div>
                                
                                <div className={styles.userRole}>{user.role}</div>
                                <div className={styles.profileDropdownIcon}>▼</div>
                            </div>
                        </button>
                        {/* Profile Dropdown Menu */}
                        {showProfileMenu && (
                            <div className={styles.profileDropdown}>
                                <div className={styles.profileHeader}>
                                    <div className={styles.profileAvatar}>
                                        <span className={styles.avatarInitialsLarge}>{user.avatarInitials}</span>
                                        {user.isOnline && <span className={styles.onlineIndicatorLarge}></span>}
                                    </div>
                                    <div className={styles.profileInfo}>
                                        <h3 className={styles.profileName}>{user.displayName}</h3>
                                        <p className={styles.profileEmail}>{user.email}</p>
                                    </div>
                                </div>
                                <div className={styles.profileActions}>
                                    <button className={styles.profileActionButton}>View Profile</button>
                                    <button className={styles.profileActionButton}>Settings</button>
                                    <button className={styles.profileActionButton} onClick={handleLogout}>Logout</button>
                                </div>
                            </div>
                            
                        )}
                </div>
            </div>
            {/*Backdrop for dropdowns*/}
            {(showNotifications || showProfileMenu) && (
                                <div
                                    className={styles.backdrop}
                                    onClick={() => {
                                        setShowNotifications(false);
                                        setShowProfileMenu(false);
                                    }}
                                    /> 
                            )}

        </header>
        
    );
};
export default Header;