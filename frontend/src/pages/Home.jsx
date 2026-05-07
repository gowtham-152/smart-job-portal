import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, Users, Search, ArrowRight } from 'lucide-react';

const Home = () => {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-600 pb-32 pt-20 sm:pb-40 sm:pt-24 lg:pb-48 lg:pt-32">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                            Find Your Dream Job Today
                        </h1>
                        <p className="mx-auto mt-6 max-w-2xl text-xl text-indigo-100">
                            Connect with top companies, build your career, and discover opportunities that match your skills and passion.
                        </p>
                        <div className="mt-10 flex justify-center gap-4">
                            {!user ? (
                                <>
                                    <Link to="/register" className="inline-flex items-center rounded-full bg-white px-8 py-4 text-base font-semibold text-indigo-900 shadow-sm hover:bg-indigo-50 transition-all duration-200 hover:scale-105">
                                        Get Started
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </Link>
                                    <Link to="/login" className="inline-flex items-center rounded-full bg-indigo-800/50 px-8 py-4 text-base font-semibold text-white shadow-sm ring-1 ring-inset ring-indigo-300/30 hover:bg-indigo-800 transition-all duration-200">
                                        Sign In
                                    </Link>
                                </>
                            ) : (
                                <Link to="/dashboard" className="inline-flex items-center rounded-full bg-white px-8 py-4 text-base font-semibold text-indigo-900 shadow-sm hover:bg-indigo-50 transition-all duration-200">
                                    Go to Dashboard
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 -mt-20 relative z-10">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                    <div className="rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-900/5 transition-all hover:shadow-2xl hover:-translate-y-1">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 mb-6">
                            <Briefcase className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">Thousands of Jobs</h3>
                        <p className="mt-4 text-gray-600">Browse through our extensive database of job listings across various industries and locations.</p>
                    </div>

                    <div className="rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-900/5 transition-all hover:shadow-2xl hover:-translate-y-1">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600 mb-6">
                            <Users className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">Top Recruiters</h3>
                        <p className="mt-4 text-gray-600">Connect directly with recruiters from Fortune 500 companies and fast-growing startups.</p>
                    </div>

                    <div className="rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-900/5 transition-all hover:shadow-2xl hover:-translate-y-1">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100 text-pink-600 mb-6">
                            <Search className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">Smart Matching</h3>
                        <p className="mt-4 text-gray-600">Our advanced algorithm matches your profile with jobs that perfectly fit your skills.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
