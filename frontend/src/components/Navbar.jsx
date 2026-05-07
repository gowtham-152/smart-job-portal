import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User as UserIcon, Briefcase } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white p-2 rounded-xl group-hover:scale-110 transition-transform">
                                <span className="font-bold text-xl leading-none">SJ</span>
                            </div>
                            <span className="text-xl font-extrabold text-gray-900 tracking-tight">SmartJob</span>
                        </Link>
                    </div>
                    
                    <div className="flex items-center gap-6">
                        <Link to="/jobs" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors flex items-center gap-1">
                            <Briefcase className="h-4 w-4" />
                            Jobs
                        </Link>
                        
                        {user ? (
                            <>
                                {user.role === 'ROLE_RECRUITER' && (
                                    <Link to="/post-job" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
                                        Post a Job
                                    </Link>
                                )}
                                <Link to="/dashboard" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
                                    Dashboard
                                </Link>
                                <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-200">
                                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                                        <UserIcon className="h-4 w-4 text-indigo-600" />
                                        {user.name}
                                    </div>
                                    <button 
                                        onClick={handleLogout}
                                        className="text-gray-500 hover:text-red-600 transition-colors p-2 rounded-full hover:bg-red-50"
                                        title="Logout"
                                    >
                                        <LogOut className="h-5 w-5" />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
                                    Sign In
                                </Link>
                                <Link to="/register" className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full font-medium transition-colors shadow-sm shadow-indigo-200">
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
