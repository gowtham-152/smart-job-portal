import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import applicationService from '../services/applicationService';
import { User, Mail, Clock, CheckCircle, XCircle, ArrowLeft, MapPin, GraduationCap, Briefcase, FileText, Download, Activity } from 'lucide-react';

const JobApplicants = () => {
    const { jobId } = useParams();
    const [applicants, setApplicants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const data = await applicationService.getJobApplications(jobId);
                setApplicants(data);
            } catch (error) {
                console.error("Failed to fetch applicants", error);
                setMessage('Error loading applicants.');
            } finally {
                setLoading(false);
            }
        };

        fetchApplicants();
    }, [jobId]);

    const handleUpdateStatus = async (applicationId, status) => {
        try {
            await applicationService.updateApplicationStatus(applicationId, status);
            // Update local state
            setApplicants(applicants.map(app => 
                app.id === applicationId ? { ...app, status } : app
            ));
            setMessage(`Application status updated to ${status}`);
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            console.error("Failed to update status", error);
            setMessage('Failed to update status.');
            setTimeout(() => setMessage(''), 3000);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link to="/dashboard" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium mb-8 transition-colors">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
            </Link>

            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden p-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Applicant Tracking</h1>
                    <p className="mt-2 text-gray-500 text-lg">Review detailed candidate profiles, resumes, and make decisions.</p>
                </div>

                {message && (
                    <div className="mb-6 p-4 rounded-xl text-center font-medium bg-emerald-100 text-emerald-800">
                        {message}
                    </div>
                )}

                {loading ? (
                    <div className="text-center py-12">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                    </div>
                ) : applicants.length === 0 ? (
                    <div className="bg-gray-50 rounded-xl p-12 text-center border border-gray-200 border-dashed">
                        <User className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">No applicants yet</h3>
                        <p className="mt-2 text-gray-500">Wait for candidates to discover and apply to your job.</p>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {applicants.map((app) => (
                            <div key={app.id} className="bg-white border border-gray-200 shadow-sm rounded-2xl overflow-hidden hover:shadow-lg transition-all">
                                {/* Header / Identity */}
                                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xl">
                                            {app.candidateName.charAt(0)}
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900">{app.candidateName}</h3>
                                            <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                                                <div className="flex items-center gap-1"><Mail className="h-4 w-4" /> {app.candidateEmail}</div>
                                                <div className="flex items-center gap-1"><Clock className="h-4 w-4" /> {new Date(app.appliedAt).toLocaleDateString()}</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <span className={`px-4 py-1.5 rounded-full text-sm font-bold shadow-sm ${
                                            app.status === 'PENDING' ? 'bg-gray-100 text-gray-800' :
                                            app.status === 'IN_PROGRESS' ? 'bg-yellow-100 text-yellow-800' :
                                            app.status === 'SHORTLISTED' ? 'bg-emerald-100 text-emerald-800' :
                                            'bg-red-100 text-red-800'
                                        }`}>
                                            Status: {app.status}
                                        </span>
                                    </div>
                                </div>

                                {/* Body / Details */}
                                <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="space-y-4">
                                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Candidate Profile</h4>
                                        <div className="flex flex-col gap-3">
                                            <div className="flex items-center gap-2 text-gray-700">
                                                <MapPin className="h-5 w-5 text-indigo-400" />
                                                <span className="font-medium">Location:</span> {app.location || 'N/A'}
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-700">
                                                <Briefcase className="h-5 w-5 text-indigo-400" />
                                                <span className="font-medium">Experience:</span> {app.workExperience || 'N/A'}
                                            </div>
                                            <div className="flex items-start gap-2 text-gray-700 mt-2">
                                                <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100 w-full">
                                                    <span className="font-semibold block mb-1 text-indigo-900">Technical Skills:</span>
                                                    <p className="text-sm text-indigo-800">{app.technicalSkills || 'N/A'}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Academics</h4>
                                        <div className="flex flex-col gap-3">
                                            <div className="flex justify-between items-center bg-gray-50 p-2 rounded-lg border border-gray-100">
                                                <span className="text-gray-600 font-medium">10th Grade</span>
                                                <span className="font-bold text-gray-900">{app.tenthPercentage}%</span>
                                            </div>
                                            <div className="flex justify-between items-center bg-gray-50 p-2 rounded-lg border border-gray-100">
                                                <span className="text-gray-600 font-medium">12th Grade</span>
                                                <span className="font-bold text-gray-900">{app.twelfthPercentage}%</span>
                                            </div>
                                            <div className="flex justify-between items-center bg-gray-50 p-2 rounded-lg border border-gray-100">
                                                <span className="text-gray-600 font-medium flex items-center gap-1"><GraduationCap className="h-4 w-4"/> UG Degree</span>
                                                <span className="font-bold text-gray-900">{app.ugPercentage}%</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4 flex flex-col justify-between">
                                        <div>
                                            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Resume</h4>
                                            {app.resumeFileName ? (
                                                <a 
                                                    href={applicationService.getResumeUrl(app.resumeFileName)} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer"
                                                    className="mt-2 flex items-center justify-center gap-2 w-full py-3 px-4 bg-indigo-50 text-indigo-700 font-semibold rounded-xl hover:bg-indigo-100 transition-colors border border-indigo-200"
                                                >
                                                    <Download className="h-5 w-5" />
                                                    Download Resume
                                                </a>
                                            ) : (
                                                <div className="mt-2 flex items-center justify-center gap-2 w-full py-3 px-4 bg-gray-50 text-gray-400 font-semibold rounded-xl border border-gray-200">
                                                    <FileText className="h-5 w-5" />
                                                    No Resume Attached
                                                </div>
                                            )}
                                        </div>

                                        <div className="pt-4 border-t border-gray-100 mt-4">
                                            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Decision Actions</h4>
                                            <div className="grid grid-cols-3 gap-2">
                                                <button 
                                                    onClick={() => handleUpdateStatus(app.id, 'IN_PROGRESS')}
                                                    disabled={app.status === 'IN_PROGRESS'}
                                                    className="flex flex-col items-center justify-center p-2 rounded-lg border font-medium text-xs gap-1 transition-colors disabled:opacity-50 border-yellow-200 text-yellow-700 hover:bg-yellow-50"
                                                    title="In Progress"
                                                >
                                                    <Activity className="h-5 w-5" />
                                                    In Progress
                                                </button>
                                                <button 
                                                    onClick={() => handleUpdateStatus(app.id, 'SHORTLISTED')}
                                                    disabled={app.status === 'SHORTLISTED'}
                                                    className="flex flex-col items-center justify-center p-2 rounded-lg border font-medium text-xs gap-1 transition-colors disabled:opacity-50 border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                                                    title="Shortlist"
                                                >
                                                    <CheckCircle className="h-5 w-5" />
                                                    Shortlist
                                                </button>
                                                <button 
                                                    onClick={() => handleUpdateStatus(app.id, 'REJECTED')}
                                                    disabled={app.status === 'REJECTED'}
                                                    className="flex flex-col items-center justify-center p-2 rounded-lg border font-medium text-xs gap-1 transition-colors disabled:opacity-50 border-red-200 text-red-700 hover:bg-red-50"
                                                    title="Reject"
                                                >
                                                    <XCircle className="h-5 w-5" />
                                                    Reject
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default JobApplicants;
