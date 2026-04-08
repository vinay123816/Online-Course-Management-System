import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ user, onLogout }) => {
    const [menuOpen, setMenuOpen] = useState(false);

    const commonLinks = [
        { to: '/', label: 'Home', icon: '🏠' },
        { to: '/courses', label: 'Courses', icon: '📚' },
    ];

    const adminLinks = [
        { to: '/admin', label: 'Admin', icon: '🛡️' },
    ];

    const studentLinks = [
        { to: '/student', label: 'Student', icon: '🎓' },
    ];

    const currentLinks = [
        ...commonLinks,
        ...(user?.role === 'ADMIN' ? adminLinks : []),
        ...(user?.role === 'STUDENT' ? studentLinks : []),
    ];

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <NavLink to="/" className="navbar-brand" onClick={() => setMenuOpen(false)}>
                    <span className="brand-icon">🎯</span>
                    <span className="brand-text">
                        EduManage<span className="brand-accent">Pro</span>
                    </span>
                </NavLink>

                <button
                    className={`hamburger ${menuOpen ? 'open' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span />
                    <span />
                    <span />
                </button>

                <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
                    {currentLinks.map(({ to, label, icon }) => (
                        <NavLink
                            key={to}
                            to={to}
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                            onClick={() => setMenuOpen(false)}
                            end={to === '/'}
                        >
                            <span className="nav-icon">{icon}</span>
                            {label}
                        </NavLink>
                    ))}
                    
                    {user ? (
                        <>
                            <span className="user-info">👤 {user.name}</span>
                            <button className="nav-link btn-cta logout-btn" onClick={onLogout}>Logout</button>
                        </>
                    ) : (
                        <>
                            <NavLink to="/login" className="nav-link" onClick={() => setMenuOpen(false)}>Login</NavLink>
                            <NavLink to="/register" className="nav-link btn-cta" onClick={() => setMenuOpen(false)}>Register</NavLink>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
