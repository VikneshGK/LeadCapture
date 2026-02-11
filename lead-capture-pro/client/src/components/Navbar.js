import React from 'react';
import { LayoutDashboard, UserPlus, PieChart, Moon, Sun, Zap, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ view, setView, darkMode, setDarkMode }) => {
    const [isOpen, setIsOpen] = React.useState(false);

    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'add', label: 'Add Lead', icon: UserPlus },
        { id: 'analytics', label: 'Analytics', icon: PieChart },
    ];

    return (
        <nav className="nav-header">
            <div className="container nav-content">
               
                <div
                    onClick={() => { setView('dashboard'); setIsOpen(false); }}
                    className="nav-logo"
                >
                    <div className="btn btn-primary p-1" style={{ borderRadius: '8px' }}>
                        <Zap size={20} fill="white" />
                    </div>
                    <span className="font-bold" style={{ fontSize: '1.25rem' }}>LeadPro</span>
                </div>

                
                <div className="nav-links">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setView(item.id)}
                            className={`nav-link ${view === item.id ? 'active' : ''}`}
                        >
                            <item.icon size={16} />
                            {item.label}
                        </button>
                    ))}
                </div>

                
                <div className="nav-actions">
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="btn btn-outline p-2"
                        style={{ border: 'none' }}
                    >
                        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    <div className="user-profile desktop-only">
                        <div className="text-right">
                            <p style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-muted)' }}>Admin</p>
                            <p className="font-bold" style={{ fontSize: '0.875rem' }}>Viknesh</p>
                        </div>
                        <div className="avatar">V</div>
                    </div>

                   
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="btn btn-outline p-2 mobile-toggle"
                        style={{ border: 'none' }}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

           
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="nav-body mobile-menu-overlay"
                        style={{ borderTop: '1px solid var(--border-color)', background: 'var(--bg-card)' }}
                    >
                        <div className="container" style={{ padding: '1rem' }}>
                            <div className="flex flex-col gap-2">
                                {navItems.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => { setView(item.id); setIsOpen(false); }}
                                        className={`nav-link ${view === item.id ? 'active' : ''}`}
                                        style={{ width: '100%', padding: '0.75rem 1rem', justifyContent: 'flex-start' }}
                                    >
                                        <item.icon size={18} />
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
