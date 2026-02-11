import React, { useState } from 'react';
import { Eye, Search, Filter, Mail, Phone } from 'lucide-react';
import LeadDetail from './LeadDetail';

const LeadList = ({ leads = [], loading }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterSource, setFilterSource] = useState('All');
    const [selectedLead, setSelectedLead] = useState(null);

    const filteredLeads = leads.filter(lead => {
        const name = (lead.name || '').toLowerCase();
        const email = (lead.email || '').toLowerCase();
        const search = searchTerm.toLowerCase();
        const matchesSearch = name.includes(search) || email.includes(search);
        const matchesSource = filterSource === 'All' || lead.source === filterSource;
        return matchesSearch && matchesSource;
    });

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
                <div className="animate-spin" style={{ width: '2.5rem', height: '2.5rem', border: '4px solid var(--border-color)', borderTopColor: 'var(--primary)', borderRadius: '50%' }}></div>
                <p className="text-muted font-bold">Loading leads...</p>
            </div>
        );
    }

    return (
        <div className="lead-list-wrapper">
            {/* Header / Controls */}
            <div className="filter-bar">
                <div className="search-container">
                    <Search className="search-icon" size={18} />
                    <input
                        type="text"
                        placeholder="Search leads by name or email..."
                        className="input"
                        style={{ paddingLeft: '2.5rem' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="flex items-center gap-2 desktop-only">
                    <Filter size={16} className="text-muted" />
                    <select
                        className="input"
                        style={{ width: 'auto' }}
                        value={filterSource}
                        onChange={(e) => setFilterSource(e.target.value)}
                    >
                        <option value="All">All Sources</option>
                        <option value="Website">Website</option>
                        <option value="Instagram">Instagram</option>
                        <option value="Referral">Referral</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="table-wrapper">
                <table className="lead-table">
                    <thead>
                        <tr>
                            <th>Lead Information</th>
                            <th className="desktop-only">Contact</th>
                            <th className="desktop-only">Source</th>
                            <th className="desktop-only">Date</th>
                            <th className="text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredLeads.length > 0 ? (
                            filteredLeads.map((lead) => (
                                <tr key={lead._id}>
                                    <td>
                                        <div className="font-bold">{lead.name}</div>
                                        <div className="text-xs text-muted">{lead.email}</div>
                                    </td>
                                    <td className="desktop-only">
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-2 text-xs">
                                                <Phone size={12} className="text-muted" />
                                                <span>{lead.phone || 'N/A'}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-xs">
                                                <Mail size={12} className="text-muted" />
                                                <span>{lead.email}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="desktop-only">
                                        <span className={`status-pill ${lead.source === 'Website' ? 'pill-web' :
                                                lead.source === 'Referral' ? 'pill-ref' : 'pill-social'
                                            }`}>
                                            {lead.source}
                                        </span>
                                    </td>
                                    <td className="desktop-only">
                                        <span className="text-xs text-muted">
                                            {new Date(lead.created_at).toLocaleDateString()}
                                        </span>
                                    </td>
                                    <td className="text-right">
                                        <button
                                            onClick={() => setSelectedLead(lead)}
                                            className="btn btn-outline p-2"
                                            style={{ color: 'var(--primary)', border: 'none' }}
                                        >
                                            <Eye size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center py-20 text-muted font-bold">
                                    No leads found matching your search.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {selectedLead && (
                <LeadDetail lead={selectedLead} onClose={() => setSelectedLead(null)} />
            )}
        </div>
    );
};

export default LeadList;
