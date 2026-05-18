import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, User } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-semibold text-gray-800">HR Analytics Dashboard</h1>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-gray-600">
                    <User size={20} />
                    <span className="font-medium">{user?.name}</span>
                </div>
                <button 
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-red-500 hover:text-red-700 font-medium transition-colors"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </header>
    );
};

export default Navbar;
