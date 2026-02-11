import React from 'react';
import { X, Mail, Phone, Building, Globe, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LeadDetail = ({ lead, onClose }) => {
    if (!lead) return null;

    return (
        <AnimatePresence>
            <div className="modal-overlay">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="modal-overlay"
                    style={{ position: 'absolute', zIndex: -1 }}
                />

                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    className="modal-card"
                >
                    
                    <div className="modal-header">
                        <div className="flex items-center gap-3">
                            <div className="avatar" style={{ backgroundColor: '#eef2ff', color: 'var(--primary)', width: '2.5rem', height: '2.5rem' }}>
                                <User size={20} />
                            </div>
                            <div className="flex flex-col">
                                <h3 style={{ fontSize: '1.125rem' }}>Lead Details</h3>
                                <p className="text-muted" style={{ fontSize: '0.75rem' }}>Profile Information</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="btn btn-outline p-2"
                            style={{ border: 'none' }}
                        >
                            <X size={20} />
                        </button>
                    </div>

                   
                    <div className="modal-body">
                        <div className="flex flex-col gap-1 mb-6">
                            <span style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Full Name</span>
                            <span className="font-bold" style={{ fontSize: '1.25rem' }}>{lead.name}</span>
                        </div>

                        <div className="form-grid">
                            <div className="flex flex-col gap-1">
                                <span style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Email</span>
                                <div className="flex items-center gap-2">
                                    <Mail size={14} style={{ color: 'var(--text-muted)' }} />
                                    <span style={{ fontSize: '0.875rem' }}>{lead.email}</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Phone</span>
                                <div className="flex items-center gap-2">
                                    <Phone size={14} style={{ color: 'var(--text-muted)' }} />
                                    <span style={{ fontSize: '0.875rem' }}>{lead.phone || 'N/A'}</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Company</span>
                                <div className="flex items-center gap-2">
                                    <Building size={14} style={{ color: 'var(--text-muted)' }} />
                                    <span style={{ fontSize: '0.875rem' }}>{lead.company || 'N/A'}</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Source</span>
                                <div className="flex items-center gap-2">
                                    <Globe size={14} style={{ color: 'var(--text-muted)' }} />
                                    <span style={{ fontSize: '0.875rem' }}>{lead.source}</span>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
                            <span style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block' }}>Message</span>
                            <div className="card" style={{ padding: '1rem', background: 'var(--bg-body)', shadow: 'none', border: 'none', fontSize: '0.875rem', fontStyle: 'italic' }}>
                                "{lead.message || 'No message provided'}"
                            </div>
                        </div>

                        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                            <button
                                onClick={onClose}
                                className="btn btn-primary"
                                style={{ width: '100%' }}
                            >
                                Close Details
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default LeadDetail;
