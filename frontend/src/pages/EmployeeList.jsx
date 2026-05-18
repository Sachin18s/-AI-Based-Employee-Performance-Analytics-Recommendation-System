import { useState, useEffect } from 'react';
import api from '../services/api';
import { Search, Trash2 } from 'lucide-react';

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const { data } = await api.get('/employees');
            setEmployees(data);
        } catch (err) {
            console.error("Error fetching employees", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        try {
            const { data } = await api.get(`/employees/search?query=${search}`);
            setEmployees(data);
        } catch (err) {
            console.error("Error searching employees", err);
        }
    };

    const handleDelete = async (id) => {
        if(window.confirm('Are you sure you want to delete this employee?')) {
            try {
                await api.delete(`/employees/${id}`);
                setEmployees(employees.filter(emp => emp._id !== id));
            } catch (err) {
                console.error("Error deleting employee", err);
            }
        }
    };

    if (loading) return <div>Loading employees...</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-2xl font-bold text-slate-800">Employee Directory</h2>
                <form onSubmit={handleSearch} className="flex gap-2 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-64">
                        <input
                            type="text"
                            placeholder="Search name or dept..."
                            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
                    </div>
                    <button type="submit" className="bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors">
                        Search
                    </button>
                </form>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600">Name</th>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600">Email</th>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600">Department</th>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600">Score</th>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600">Exp (Yrs)</th>
                                <th className="py-3 px-4 font-semibold text-sm text-slate-600 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="py-8 text-center text-slate-500">No employees found</td>
                                </tr>
                            ) : (
                                employees.map((emp) => (
                                    <tr key={emp._id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                        <td className="py-3 px-4 font-medium text-slate-800">{emp.name}</td>
                                        <td className="py-3 px-4 text-slate-600">{emp.email}</td>
                                        <td className="py-3 px-4 text-slate-600">
                                            <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md">{emp.department}</span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className={`font-semibold ${emp.performanceScore >= 80 ? 'text-emerald-600' : emp.performanceScore >= 60 ? 'text-amber-600' : 'text-red-600'}`}>
                                                {emp.performanceScore}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-slate-600">{emp.experience}</td>
                                        <td className="py-3 px-4 text-right">
                                            <button 
                                                onClick={() => handleDelete(emp._id)}
                                                className="text-slate-400 hover:text-red-500 transition-colors p-1"
                                                title="Delete Employee"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default EmployeeList;
