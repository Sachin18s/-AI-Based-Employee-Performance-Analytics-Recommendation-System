import { useState, useEffect } from 'react';
import api from '../services/api';
import { Sparkles, Loader2, AlertCircle } from 'lucide-react';

const AiRecommendation = () => {
    const [employees, setEmployees] = useState([]);
    const [selectedEmpId, setSelectedEmpId] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const { data } = await api.get('/employees');
                setEmployees(data);
            } catch (err) {
                console.error("Error fetching employees", err);
            }
        };
        fetchEmployees();
    }, []);

    const generateRecommendation = async () => {
        if (!selectedEmpId) return;
        
        const employee = employees.find(emp => emp._id === selectedEmpId);
        if (!employee) return;

        setLoading(true);
        setError('');
        setResult(null);

        try {
            const { data } = await api.post('/ai/recommend', { employee });
            setResult(data);
        } catch (err) {
            setError('Failed to generate recommendation. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                        <Sparkles size={24} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">AI Performance Insights</h2>
                        <p className="text-slate-500 text-sm">Select an employee to generate AI-powered recommendations.</p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                    <select
                        className="flex-1 px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                        value={selectedEmpId}
                        onChange={(e) => setSelectedEmpId(e.target.value)}
                    >
                        <option value="">Select Employee...</option>
                        {employees.map(emp => (
                            <option key={emp._id} value={emp._id}>
                                {emp.name} - {emp.department}
                            </option>
                        ))}
                    </select>
                    <button
                        onClick={generateRecommendation}
                        disabled={!selectedEmpId || loading}
                        className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-w-[200px]"
                    >
                        {loading ? (
                            <>
                                <Loader2 size={18} className="animate-spin" />
                                Analyzing...
                            </>
                        ) : (
                            'Generate Insight'
                        )}
                    </button>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center gap-3">
                        <AlertCircle size={20} />
                        <p>{error}</p>
                    </div>
                )}

                {result && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
                        <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-xl">
                            <h3 className="text-emerald-800 font-semibold mb-2 flex items-center gap-2">
                                <Sparkles size={18} /> Recommendation
                            </h3>
                            <p className="text-emerald-700 text-sm leading-relaxed">{result.recommendation}</p>
                        </div>
                        
                        <div className="bg-amber-50 border border-amber-100 p-6 rounded-xl">
                            <h3 className="text-amber-800 font-semibold mb-2">Required Training</h3>
                            <p className="text-amber-700 text-sm leading-relaxed">{result.training}</p>
                        </div>

                        <div className="bg-blue-50 border border-blue-100 p-6 rounded-xl">
                            <h3 className="text-blue-800 font-semibold mb-2">Performance Feedback</h3>
                            <p className="text-blue-700 text-sm leading-relaxed">{result.feedback}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AiRecommendation;
