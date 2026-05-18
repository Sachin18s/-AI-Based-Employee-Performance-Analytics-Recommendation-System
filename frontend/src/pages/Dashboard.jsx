import { useState, useEffect } from 'react';
import { Users, TrendingUp, Award, Briefcase } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../services/api';

const Dashboard = () => {
    const [stats, setStats] = useState({
        total: 0,
        avgPerformance: 0,
        topPerformers: 0
    });
    const [employees, setEmployees] = useState([]);
    const [deptData, setDeptData] = useState([]);

    const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data } = await api.get('/employees');
                setEmployees(data);
                
                // Calculate stats
                const total = data.length;
                const avgPerformance = total > 0 ? (data.reduce((acc, emp) => acc + emp.performanceScore, 0) / total).toFixed(1) : 0;
                const topPerformers = data.filter(emp => emp.performanceScore >= 85).length;

                setStats({ total, avgPerformance, topPerformers });

                // Process department data for pie chart
                const depts = {};
                data.forEach(emp => {
                    depts[emp.department] = (depts[emp.department] || 0) + 1;
                });
                
                const formattedDeptData = Object.keys(depts).map(key => ({
                    name: key,
                    value: depts[key]
                }));
                setDeptData(formattedDeptData);

            } catch (err) {
                console.error("Error fetching dashboard data", err);
            }
        };
        fetchData();
    }, []);

    const topEmployeesData = [...employees].sort((a, b) => b.performanceScore - a.performanceScore).slice(0, 5);

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">Overview</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                        <Users size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Total Employees</p>
                        <p className="text-2xl font-bold text-slate-800">{stats.total}</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
                    <div className="p-3 bg-emerald-100 text-emerald-600 rounded-lg">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Avg Performance</p>
                        <p className="text-2xl font-bold text-slate-800">{stats.avgPerformance}</p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
                    <div className="p-3 bg-amber-100 text-amber-600 rounded-lg">
                        <Award size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Top Performers</p>
                        <p className="text-2xl font-bold text-slate-800">{stats.topPerformers}</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-semibold text-slate-800 mb-4">Department Distribution</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={deptData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {deptData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4 mt-2">
                        {deptData.map((dept, idx) => (
                            <div key={dept.name} className="flex items-center gap-1 text-sm">
                                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                                <span>{dept.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-semibold text-slate-800 mb-4">Top 5 Performers</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={topEmployeesData} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                <XAxis type="number" domain={[0, 100]} />
                                <YAxis dataKey="name" type="category" width={100} />
                                <Tooltip />
                                <Bar dataKey="performanceScore" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
