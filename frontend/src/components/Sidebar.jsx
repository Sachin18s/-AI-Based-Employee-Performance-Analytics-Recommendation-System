import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, Sparkles } from 'lucide-react';

const Sidebar = () => {
    const location = useLocation();

    const links = [
        { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
        { name: 'Employees', path: '/employees', icon: <Users size={20} /> },
        { name: 'Add Employee', path: '/add-employee', icon: <UserPlus size={20} /> },
        { name: 'AI Insights', path: '/ai-recommendation', icon: <Sparkles size={20} /> }
    ];

    return (
        <aside className="w-64 bg-slate-800 text-white min-h-screen p-4 flex flex-col gap-4">
            <div className="text-2xl font-bold text-center py-4 border-b border-slate-700">
                <span className="text-blue-400">AI</span> Employee
            </div>
            <nav className="flex flex-col gap-2 mt-4">
                {links.map((link) => (
                    <Link
                        key={link.name}
                        to={link.path}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                            location.pathname === link.path 
                            ? 'bg-blue-600 text-white' 
                            : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                        }`}
                    >
                        {link.icon}
                        <span>{link.name}</span>
                    </Link>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
