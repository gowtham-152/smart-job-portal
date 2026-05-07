import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import jobService from '../services/jobService';
import applicationService from '../services/applicationService';
import { Briefcase, FileText, CheckCircle, Clock, MapPin, Building } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // For recruiters, we might also want to see applicants. For simplicity, we just fetch jobs for now.
    // In a full app, clicking a job would open applicants.
    
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                if (user?.role === 'ROLE_RECRUITER') {
                    const jobs = await jobService.getMyPostedJobs();
                    setData(jobs);
                } else if (user?.role === 'ROLE_CANDIDATE') {
                    const apps = await applicationService.getMyApplications();
                    setData(apps);
                }
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
            } finally {
                setLoading(false);
            }
        };
        
        if (user) {
            fetchData();
        }
    }, [user]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-8">
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-12 text-white">
                    <div className="flex justify-between items-center flex-wrap gap-4">
                        <div>
                            <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
                            <p className="mt-2 text-indigo-100 text-lg">Here's what's happening with your account today.</p>
                        </div>
                        {user?.role === 'ROLE_RECRUITER' && (
                            <Link to="/post-job" className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-50 transition-all hover:scale-105">
                                + Post New Job
                            </Link>
                        )}
                        {user?.role === 'ROLE_CANDIDATE' && (
                            <Link to="/jobs" className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-50 transition-all hover:scale-105">
                                Browse Jobs
                            </Link>
                        )}
                    </div>
                </div>
                
                <div className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex items-center gap-4">
                            <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg">
                                <Briefcase className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wide">Account Role</h3>
                                <p className="mt-1 text-xl font-bold text-gray-900">{user?.role}</p>
                            </div>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex items-center gap-4">
                            <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                                <FileText className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wide">Email Address</h3>
                                <p className="mt-1 text-lg font-bold text-gray-900 truncate">{user?.email}</p>
                            </div>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex items-center gap-4">
                            <div className="p-3 bg-emerald-100 text-emerald-600 rounded-lg">
                                <CheckCircle className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="text-gray-500 text-sm font-medium uppercase tracking-wide">Status</h3>
                                <p className="mt-1 text-xl font-bold text-emerald-600">Active</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section based on Role */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    {user?.role === 'ROLE_RECRUITER' ? 'Your Job Postings' : 'Your Applications'}
                </h2>
                
                {loading ? (
                    <div className="text-center py-12">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                    </div>
                ) : data.length === 0 ? (
                    <div className="bg-gray-50 rounded-xl p-12 text-center border border-gray-200 border-dashed">
                        <p className="text-gray-500 text-lg">
                            {user?.role === 'ROLE_RECRUITER' 
                                ? "You haven't posted any jobs yet." 
                                : "You haven't applied to any jobs yet."}
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2">
                        {user?.role === 'ROLE_RECRUITER' ? (
                            data.map((job) => (
                                <div key={job.id} className="border border-gray-100 rounded-xl p-6 hover:shadow-md transition-all">
                                    <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                                    <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-500">
                                        <div className="flex items-center gap-1"><Building className="h-4 w-4"/> {job.company}</div>
                                        <div className="flex items-center gap-1"><MapPin className="h-4 w-4"/> {job.location}</div>
                                    </div>
                                    <Link 
                                        to={`/job/${job.id}/applicants`}
                                        className="mt-6 w-full py-2 bg-indigo-50 text-indigo-700 rounded-lg font-medium hover:bg-indigo-100 transition text-center block"
                                    >
                                        View Applicants
                                    </Link>
                                </div>
                            ))
                        ) : (
                            data.map((app) => (
                                <div key={app.id} className="border border-gray-100 rounded-xl p-6 hover:shadow-md transition-all">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900">{app.jobTitle}</h3>
                                            <div className="mt-2 text-indigo-600 font-medium flex items-center gap-1">
                                                <Building className="h-4 w-4"/> {app.company}
                                            </div>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                            app.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                                            app.status === 'ACCEPTED' ? 'bg-emerald-100 text-emerald-800' :
                                            'bg-red-100 text-red-800'
                                        }`}>
                                            {app.status}
                                        </span>
                                    </div>
                                    <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-sm text-gray-500">
                                        <Clock className="h-4 w-4" />
                                        Applied on: {new Date(app.appliedAt).toLocaleDateString()}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
