import React, { useEffect, useState } from 'react';
import { dashboardService } from '../services/dashboardService';
import { subscribeToOccupancy, subscribeToAlerts } from '../services/socket';
import StatCard from '../components/common/StatCard';
import { Users, Clock, Footprints } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b'];

const DashboardPage = () => {
    const [stats, setStats] = useState({
        occupancy: 0,
        footfall: 0,
        dwellTime: 0,
    });
    const [occupancyData, setOccupancyData] = useState([]);
    const [demoData, setDemoData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [dwell, footfall, occHist, demo] = await Promise.all([
                    dashboardService.getDwellTime(),
                    dashboardService.getFootfall(),
                    dashboardService.getOccupancyHistory(),
                    dashboardService.getDemographics()
                ]);

                // Process data (mocking structure slightly as backend return shape is assumed)
                setStats({
                    dwellTime: dwell.average || dwell.value || 0,
                    footfall: footfall.total || footfall.value || 0,
                    occupancy: occHist.current || 0 // Assuming history api might require parsing, or we use initial live value
                });

                // Set chart data
                if (Array.isArray(occHist)) {
                    setOccupancyData(occHist);
                } else if (occHist.data) {
                    setOccupancyData(occHist.data);
                }

                if (Array.isArray(demo)) {
                    setDemoData(demo);
                } else if (demo.data) {
                    setDemoData(demo.data);
                }

            } catch (error) {
                console.error("Dashboard data load error", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();

        // Socket subscriptions
        subscribeToOccupancy((data) => {
            setStats(prev => ({ ...prev, occupancy: data.count }));
            // Optionally append to chart
            setOccupancyData(prev => [...prev, { time: new Date().toLocaleTimeString(), value: data.count }].slice(-20));
        });

    }, []);

    if (loading) return <div>Loading dashboard...</div>;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

            {/* Stats Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                <StatCard
                    title="Live Occupancy"
                    value={stats.occupancy}
                    icon={Users}
                    subtext="Current visitors on site"
                />
                <StatCard
                    title="Today's Footfall"
                    value={stats.footfall}
                    icon={Footprints}
                    subtext="Total entries today"
                />
                <StatCard
                    title="Avg Dwell Time"
                    value={`${stats.dwellTime}m`}
                    icon={Clock}
                    subtext="Average time spent"
                />
            </div>

            {/* Charts Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                {/* Occupancy Chart */}
                <div style={{ background: 'var(--bg-card)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Occupancy Trends</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={occupancyData}>
                                <defs>
                                    <linearGradient id="colorOcc" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="time" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                                    itemStyle={{ color: '#f8fafc' }}
                                />
                                <Area type="monotone" dataKey="value" stroke="#6366f1" fillOpacity={1} fill="url(#colorOcc)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Demographics Chart */}
                <div style={{ background: 'var(--bg-card)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Demographics</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={demoData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {demoData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                                    itemStyle={{ color: '#f8fafc' }}
                                />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
