import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import applicationService from '../services/applicationService';
import { UploadCloud, FileText } from 'lucide-react';

const ApplyJob = () => {
    const { jobId } = useParams();
    const navigate = useNavigate();
    const [message, setMessage] = useState({ text: '', type: '' });
    const [selectedFile, setSelectedFile] = useState(null);

    const formik = useFormik({
        initialValues: {
            location: '',
            tenthPercentage: '',
            twelfthPercentage: '',
            ugPercentage: '',
            workExperience: '',
            technicalSkills: ''
        },
        validationSchema: Yup.object({
            location: Yup.string().required('Location is required'),
            tenthPercentage: Yup.number().min(0).max(100).required('Required'),
            twelfthPercentage: Yup.number().min(0).max(100).required('Required'),
            ugPercentage: Yup.number().min(0).max(100).required('Required'),
            workExperience: Yup.string().required('Work experience is required'),
            technicalSkills: Yup.string().required('Technical skills are required')
        }),
        onSubmit: async (values, { setSubmitting }) => {
            if (!selectedFile) {
                setMessage({ text: 'Please upload your resume.', type: 'error' });
                setSubmitting(false);
                return;
            }

            const formData = new FormData();
            formData.append('resume', selectedFile);
            formData.append('location', values.location);
            formData.append('tenthPercentage', values.tenthPercentage);
            formData.append('twelfthPercentage', values.twelfthPercentage);
            formData.append('ugPercentage', values.ugPercentage);
            formData.append('workExperience', values.workExperience);
            formData.append('technicalSkills', values.technicalSkills);

            try {
                await applicationService.applyForJob(jobId, formData);
                setMessage({ text: 'Application submitted successfully!', type: 'success' });
                setTimeout(() => navigate('/dashboard'), 2000);
            } catch (error) {
                setMessage({ 
                    text: error.response?.data?.message || 'Failed to submit application.', 
                    type: 'error' 
                });
            } finally {
                setSubmitting(false);
            }
        },
    });

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            if (!validTypes.includes(file.type)) {
                setMessage({ text: 'Only PDF or DOC files are allowed.', type: 'error' });
                e.target.value = '';
                setSelectedFile(null);
                return;
            }
            if (file.size > 5 * 1024 * 1024) { // 5MB limit
                setMessage({ text: 'File size must be less than 5MB.', type: 'error' });
                e.target.value = '';
                setSelectedFile(null);
                return;
            }
            setSelectedFile(file);
            setMessage({ text: '', type: '' });
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-10 text-white text-center">
                        <h1 className="text-3xl font-bold">Apply for Job</h1>
                        <p className="mt-2 text-indigo-100">Fill in your details below to submit your application.</p>
                    </div>

                    <div className="p-8 sm:p-12">
                        {message.text && (
                            <div className={`mb-8 p-4 rounded-xl text-center font-medium ${message.type === 'success' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                                {message.text}
                            </div>
                        )}

                        <form onSubmit={formik.handleSubmit} className="space-y-6" encType="multipart/form-data">
                            
                            {/* Resume Upload Section */}
                            <div className="mb-8">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Resume Upload (PDF/DOC, Max 5MB)</label>
                                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl hover:border-indigo-500 transition-colors bg-gray-50">
                                    <div className="space-y-1 text-center">
                                        {!selectedFile ? (
                                            <>
                                                <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                                                <div className="flex text-sm text-gray-600 justify-center">
                                                    <label htmlFor="resume-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500 px-2 py-1">
                                                        <span>Upload a file</span>
                                                        <input id="resume-upload" name="resume-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".pdf,.doc,.docx" />
                                                    </label>
                                                </div>
                                                <p className="text-xs text-gray-500">PDF, DOC up to 5MB</p>
                                            </>
                                        ) : (
                                            <div className="flex flex-col items-center">
                                                <FileText className="h-12 w-12 text-indigo-500 mb-2" />
                                                <span className="text-sm font-medium text-gray-900">{selectedFile.name}</span>
                                                <button type="button" onClick={() => setSelectedFile(null)} className="mt-2 text-xs text-red-500 font-semibold hover:text-red-700">Remove</button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                <div className="sm:col-span-2">
                                    <label className="block text-sm font-semibold text-gray-700" htmlFor="location">Current Location</label>
                                    <input
                                        id="location"
                                        type="text"
                                        {...formik.getFieldProps('location')}
                                        className="mt-2 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                        placeholder="e.g. New York, USA"
                                    />
                                    {formik.touched.location && formik.errors.location && (
                                        <div className="text-red-500 text-xs mt-1 font-medium">{formik.errors.location}</div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700" htmlFor="tenthPercentage">10th Percentage (%)</label>
                                    <input
                                        id="tenthPercentage"
                                        type="number"
                                        step="0.01"
                                        {...formik.getFieldProps('tenthPercentage')}
                                        className="mt-2 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                        placeholder="e.g. 85.5"
                                    />
                                    {formik.touched.tenthPercentage && formik.errors.tenthPercentage && (
                                        <div className="text-red-500 text-xs mt-1 font-medium">{formik.errors.tenthPercentage}</div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700" htmlFor="twelfthPercentage">12th Percentage (%)</label>
                                    <input
                                        id="twelfthPercentage"
                                        type="number"
                                        step="0.01"
                                        {...formik.getFieldProps('twelfthPercentage')}
                                        className="mt-2 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                        placeholder="e.g. 88.0"
                                    />
                                    {formik.touched.twelfthPercentage && formik.errors.twelfthPercentage && (
                                        <div className="text-red-500 text-xs mt-1 font-medium">{formik.errors.twelfthPercentage}</div>
                                    )}
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-sm font-semibold text-gray-700" htmlFor="ugPercentage">Undergraduate Percentage (%)</label>
                                    <input
                                        id="ugPercentage"
                                        type="number"
                                        step="0.01"
                                        {...formik.getFieldProps('ugPercentage')}
                                        className="mt-2 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                        placeholder="e.g. 82.3"
                                    />
                                    {formik.touched.ugPercentage && formik.errors.ugPercentage && (
                                        <div className="text-red-500 text-xs mt-1 font-medium">{formik.errors.ugPercentage}</div>
                                    )}
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-sm font-semibold text-gray-700" htmlFor="workExperience">Work Experience</label>
                                    <input
                                        id="workExperience"
                                        type="text"
                                        {...formik.getFieldProps('workExperience')}
                                        className="mt-2 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                        placeholder="e.g. 2 Years, or Fresher"
                                    />
                                    {formik.touched.workExperience && formik.errors.workExperience && (
                                        <div className="text-red-500 text-xs mt-1 font-medium">{formik.errors.workExperience}</div>
                                    )}
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-sm font-semibold text-gray-700" htmlFor="technicalSkills">Technical Skills</label>
                                    <textarea
                                        id="technicalSkills"
                                        rows="3"
                                        {...formik.getFieldProps('technicalSkills')}
                                        className="mt-2 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                        placeholder="e.g. Java, React, SQL, Spring Boot..."
                                    ></textarea>
                                    {formik.touched.technicalSkills && formik.errors.technicalSkills && (
                                        <div className="text-red-500 text-xs mt-1 font-medium">{formik.errors.technicalSkills}</div>
                                    )}
                                </div>
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={formik.isSubmitting}
                                    className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all disabled:opacity-70 hover:-translate-y-0.5"
                                >
                                    {formik.isSubmitting ? 'Submitting Application...' : 'Submit Application'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApplyJob;
