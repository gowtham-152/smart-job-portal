import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import jobService from '../services/jobService';
import { Link } from 'react-router-dom';
import { Search, MapPin, Building, Briefcase } from 'lucide-react';

const JobListings = () => {
    const { user } = useAuth();
    const [jobs, setJobs] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ text: '', type: '' });

    const fetchJobs = async (query = '') => {
        setLoading(true);
        try {
            const data = await jobService.getAllJobs(query);
            setJobs(data);
        } catch (error) {
            console.error('Failed to fetch jobs', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchJobs(searchQuery);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
                        Explore Opportunities
                    </h1>
                    <p className="mt-4 text-xl text-gray-500">
                        Find the perfect job that matches your skills.
                    </p>
                </div>

                <div className="max-w-3xl mx-auto mb-12">
                    <form onSubmit={handleSearch} className="flex gap-4">
                        <div className="relative flex-grow">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-11 pr-4 py-4 border border-gray-200 rounded-2xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm shadow-sm transition-all"
                                placeholder="Search by job title or company..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-semibold shadow-md shadow-indigo-200 transition-all hover:-translate-y-0.5"
                        >
                            Search
                        </button>
                    </form>
                </div>

                {message.text && (
                    <div className={`max-w-3xl mx-auto mb-8 p-4 rounded-xl text-center font-medium ${message.type === 'success' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                        {message.text}
                    </div>
                )}

                {loading ? (
                    <div className="text-center py-20">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                        <p className="mt-4 text-gray-500">Loading jobs...</p>
                    </div>
                ) : jobs.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
                        <Briefcase className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                        <h3 className="text-xl font-medium text-gray-900">No jobs found</h3>
                        <p className="mt-2 text-gray-500">Try adjusting your search terms.</p>
                    </div>
                ) : (
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {jobs.map((job) => (
                            <div key={job.id} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                                <div className="flex-grow">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{job.title}</h3>
                                    
                                    <div className="flex items-center gap-2 text-indigo-600 font-medium mb-4">
                                        <Building className="h-4 w-4" />
                                        {job.company}
                                    </div>
                                    
                                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-6 bg-gray-50 p-3 rounded-xl">
                                        <MapPin className="h-4 w-4" />
                                        {job.location}
                                    </div>
                                    
                                    <p className="text-gray-600 line-clamp-3 mb-8">
                                        {job.description}
                                    </p>
                                </div>
                                
                                {user?.role === 'ROLE_CANDIDATE' && (
                                    <Link
                                        to={`/job/${job.id}/apply`}
                                        className="w-full text-center block bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white font-semibold py-3 px-4 rounded-xl transition-colors mt-auto border border-indigo-100 hover:border-transparent"
                                    >
                                        Apply Now
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default JobListings;
