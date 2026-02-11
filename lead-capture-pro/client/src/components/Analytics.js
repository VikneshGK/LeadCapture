import React, { useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, PieChart, Pie, Legend } from 'recharts';
import { Users, Target, TrendingUp } from 'lucide-react';

const Analytics = ({ leads = [] }) => {
    const stats = useMemo(() => {
        const total = leads.length;
        const recent = leads.filter(l => {
            const date = new Date(l.created_at);
            const today = new Date();
            return (today - date) < (7 * 24 * 60 * 60 * 1000);
        }).length;

        const sourceCounts = leads.reduce((acc, lead) => {
            const source = lead.source || 'Other';
            acc[source] = (acc[source] || 0) + 1;
            return acc;
        }, {});

        const chartData = Object.keys(sourceCounts).map(key => ({
            name: key,
            value: sourceCounts[key]
        }));

        const topSource = chartData.length > 0
            ? chartData.reduce((a, b) => a.value > b.value ? a : b).name
            : 'N/A';

        return { total, recent, topSource, chartData };
    }, [leads]);

    const COLORS = ['#4f46e5', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

    if (!leads || leads.length === 0) {
        return (
            <div className="card text-center py-20">
                <p className="text-muted font-bold">No lead data to display analytics. Capture some leads first!</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-10">
            <div className="grid grid-cols-3 gap-6">
                <div className="card flex items-center gap-4">
                    <div className="avatar" style={{ background: '#e0e7ff', color: '#4338ca' }}>
                        <Users size={20} />
                    </div>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider">Total Leads</p>
                        <h2 className="text-2xl">{stats.total}</h2>
                    </div>
                </div>
                <div className="card flex items-center gap-4">
                    <div className="avatar" style={{ background: '#dcfce7', color: '#166534' }}>
                        <TrendingUp size={20} />
                    </div>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider">Last 7 Days</p>
                        <h2 className="text-2xl">{stats.recent}</h2>
                    </div>
                </div>
                <div className="card flex items-center gap-4">
                    <div className="avatar" style={{ background: '#fef3c7', color: '#92400e' }}>
                        <Target size={20} />
                    </div>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider">Top Source</p>
                        <h2 className="text-2xl">{stats.topSource}</h2>
                    </div>
                </div>
            </div>

            <div className="analytics-grid">
                <div className="card">
                    <h3 className="mb-8">Leads by Source</h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                <Tooltip
                                    cursor={{ fill: 'transparent' }}
                                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                />
                                <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
                                    {stats.chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card">
                    <h3 className="mb-8">Distribution</h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={stats.chartData}
                                    cx="50%" cy="50%"
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={8}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {stats.chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
