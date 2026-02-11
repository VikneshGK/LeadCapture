import React, { useState } from 'react';
import axios from 'axios';
import { Send, Loader2, User, Mail, Phone, Building, MessageSquare, Globe } from 'lucide-react';

const LeadForm = ({ onSuccess, onError }) => {
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', company: '', message: '', source: 'Website'
    });
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const validate = () => {
        let tempErrors = {};
        if (!formData.name) tempErrors.name = "Name is required";
        if (!formData.email) {
            tempErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            tempErrors.email = "Email is invalid";
        }
        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (errors[name]) setErrors({ ...errors, [name]: '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:5000/api/leads', formData);
            if (response.data.success) {
                onSuccess('Lead captured successfully');
                setFormData({ name: '', email: '', phone: '', company: '', message: '', source: 'Website' });
            }
        } catch (err) {
            onError(err.response?.data?.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card form-card">
            <h2 className="mb-1">Capture New Lead</h2>
            <p className="text-muted mb-6">Fill in the information below to register a new lead.</p>

            <form onSubmit={handleSubmit}>
                <div className="form-grid">
                    <div className="form-group">
                        <label className="form-label">
                            <User size={16} className="label-icon" /> Full Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your Name"
                            className="input"
                            style={errors.name ? { borderColor: '#ef4444' } : {}}
                        />
                        {errors.name && <p style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.name}</p>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            <Mail size={16} className="label-icon" /> Work Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="viknesh@company.com"
                            className="input"
                            style={errors.email ? { borderColor: '#ef4444' } : {}}
                        />
                        {errors.email && <p style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.email}</p>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            <Phone size={16} className="label-icon" /> Phone Number
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91 9876543210"
                            className="input"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            <Building size={16} className="label-icon" /> Company
                        </label>
                        <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Your Company Name"
                            className="input"
                        />
                    </div>
                </div>

                <div className="form-group mb-6">
                    <label className="form-label">
                        <Globe size={16} className="label-icon" /> Lead Source
                    </label>
                    <select
                        name="source"
                        value={formData.source}
                        onChange={handleChange}
                        className="input"
                    >
                        <option value="Website">Website</option>
                        <option value="Instagram">Instagram</option>
                        <option value="Referral">Referral</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div className="form-group mb-6">
                    <label className="form-label">
                        <MessageSquare size={16} className="label-icon" /> Message (Optional)
                    </label>
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="4"
                        placeholder="Tell us about the lead's requirements..."
                        className="input"
                        style={{ resize: 'none' }}
                    ></textarea>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary"
                    style={{ width: '100%', height: '2.75rem' }}
                >
                    {loading ? (
                        <>
                            <Loader2 size={18} className="animate-spin" />
                            <span>Submitting...</span>
                        </>
                    ) : (
                        <>
                            <Send size={18} />
                            <span>Submit Lead Information</span>
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default LeadForm;
