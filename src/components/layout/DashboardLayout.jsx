import { useNavigate, NavLink, Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './DashboardLayout.module.css';
import { LayoutDashboard, Users, LogOut, Activity } from 'lucide-react';

const DashboardLayout = () => {
    const { user, loading, logout } = useAuth();

    if (loading) return <div className="flex justify-center items-center h-full">Loading...</div>;
    if (!user) return <Navigate to="/login" replace />;

    return (
        <div className={styles.layout}>
            <aside className={styles.sidebar}>
                <div className={styles.brand}>
                    <Activity color="var(--primary)" size={28} />
                    <span>CrowdSafe</span>
                </div>

                <nav className={styles.nav}>
                    <NavLink
                        to="/"
                        className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
                        end
                    >
                        <LayoutDashboard size={20} />
                        <span>Overview</span>
                    </NavLink>
                    <NavLink
                        to="/entries"
                        className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
                    >
                        <Users size={20} />
                        <span>Crowd Entries</span>
                    </NavLink>
                </nav>

                <div className={styles.footer}>
                    <div className={styles.user}>
                        <div className={styles.avatar}>
                            {user.email?.charAt(0).toUpperCase()}
                        </div>
                        <div className={styles.userInfo}>
                            <span className={styles.userName}>Admin</span>
                            <span className={styles.userEmail}>{user.email}</span>
                        </div>
                    </div>
                    <button onClick={logout} className={styles.logoutBtn} title="Logout">
                        <LogOut size={20} />
                    </button>
                </div>
            </aside>

            <main className={styles.main}>
                <header className={styles.header}>
                    <h2 className={styles.pageTitle}>Dashboard</h2>
                    <div className={styles.statusIndicator}>
                        <span className={styles.dot}></span>
                        Live System
                    </div>
                </header>
                <div className={styles.content}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
