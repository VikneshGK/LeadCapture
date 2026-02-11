import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import LeadForm from './components/LeadForm';
import LeadList from './components/LeadList';
import Navbar from './components/Navbar';
import Analytics from './components/Analytics';
import { UserPlus, AlertCircle, CheckCircle } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/leads';

const App = () => {
    const [view, setView] = useState('dashboard');
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [darkMode, setDarkMode] = useState(false);
    const [notification, setNotification] = useState(null);

    const fetchLeads = async () => {
        setLoading(true);
        try {
            const response = await axios.get(API_URL);
            setLeads(response.data.leads || []);
        } catch (error) {
            console.error('Error fetching leads:', error);
            showNotification('Failed to load leads', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLeads();
    }, []);

    useEffect(() => {
        if (darkMode) {
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }
    }, [darkMode]);

    const showNotification = (message, type = 'success') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 4000);
    };

    return (
        <div className="app-wrapper">
          
            <AnimatePresence>
                {notification && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="notification-wrapper"
                    >
                        <div className={`notification-box ${notification.type === 'error' ? 'notification-error' : 'notification-success'
                            }`}>
                            {notification.type === 'error' ? <AlertCircle size={20} /> : <CheckCircle size={20} />}
                            <span>{notification.message}</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <Navbar
                view={view}
                setView={setView}
                darkMode={darkMode}
                setDarkMode={setDarkMode}
            />

            <main className="container main-container">
                {view === 'dashboard' && (
                    <div className="lead-list-wrapper">
                        <div className="view-header">
                            <div className="section-title">
                                <h1>Leads Dashboard</h1>
                                <p className="text-muted">Overview of your current leads and performance.</p>
                            </div>
                            <button
                                onClick={() => setView('add')}
                                className="btn btn-primary"
                            >
                                <UserPlus size={18} />
                                <span>New Lead</span>
                            </button>
                        </div>
                        <LeadList leads={leads} loading={loading} />
                    </div>
                )}

                {view === 'add' && (
                    <div className="lead-list-wrapper">
                        <div className="text-center mb-8">
                            <h1>Capture New Lead</h1>
                            <p className="text-muted">Register lead details for automated processing.</p>
                        </div>
                        <LeadForm
                            onSuccess={(msg) => {
                                showNotification(msg);
                                setView('dashboard');
                                fetchLeads();
                            }}
                            onError={(msg) => showNotification(msg, 'error')}
                        />
                    </div>
                )}

                {view === 'analytics' && (
                    <div className="lead-list-wrapper">
                        <div className="mb-6">
                            <h1>Analytics & Insights</h1>
                            <p className="text-muted">Visual breakdown of lead sources and conversion data.</p>
                        </div>
                        <Analytics leads={leads} />
                    </div>
                )}
            </main>

            <footer className="footer">
                <div className="container">
                    <p>© {new Date().getFullYear()} LeadPro. All rights reserved to Viknesh.</p>
                </div>
            </footer>
        </div>
    );
};

export default App;
