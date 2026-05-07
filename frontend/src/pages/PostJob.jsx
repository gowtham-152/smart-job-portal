import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import jobService from '../services/jobService';

const PostJob = () => {
    const navigate = useNavigate();
    const [message, setMessage] = useState({ text: '', type: '' });

    const formik = useFormik({
        initialValues: {
            title: '',
            company: '',
            location: '',
            description: ''
        },
        validationSchema: Yup.object({
            title: Yup.string().required('Job title is required'),
            company: Yup.string().required('Company name is required'),
            location: Yup.string().required('Location is required'),
            description: Yup.string().min(20, 'Description must be at least 20 characters').required('Description is required'),
        }),
        onSubmit: async (values, { setSubmitting, resetForm }) => {
            try {
                await jobService.createJob(values);
                setMessage({ text: 'Job posted successfully!', type: 'success' });
                resetForm();
                setTimeout(() => navigate('/dashboard'), 2000);
            } catch (error) {
                setMessage({ 
                    text: error.response?.data?.message || 'Failed to post job.', 
                    type: 'error' 
                });
            } finally {
                setSubmitting(false);
            }
        },
    });

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-10 text-white text-center">
                        <h1 className="text-3xl font-bold">Post a New Job</h1>
                        <p className="mt-2 text-indigo-100">Find the perfect candidate for your open position</p>
                    </div>

                    <div className="p-8 sm:p-12">
                        {message.text && (
                            <div className={`mb-8 p-4 rounded-xl text-center font-medium ${message.type === 'success' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                                {message.text}
                            </div>
                        )}

                        <form onSubmit={formik.handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                <div className="sm:col-span-2">
                                    <label className="block text-sm font-semibold text-gray-700" htmlFor="title">Job Title</label>
                                    <input
                                        id="title"
                                        type="text"
                                        {...formik.getFieldProps('title')}
                                        className="mt-2 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                        placeholder="e.g. Senior Frontend Developer"
                                    />
                                    {formik.touched.title && formik.errors.title && (
                                        <div className="text-red-500 text-xs mt-1 font-medium">{formik.errors.title}</div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700" htmlFor="company">Company Name</label>
                                    <input
                                        id="company"
                                        type="text"
                                        {...formik.getFieldProps('company')}
                                        className="mt-2 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                        placeholder="e.g. TechCorp Inc."
                                    />
                                    {formik.touched.company && formik.errors.company && (
                                        <div className="text-red-500 text-xs mt-1 font-medium">{formik.errors.company}</div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700" htmlFor="location">Location</label>
                                    <input
                                        id="location"
                                        type="text"
                                        {...formik.getFieldProps('location')}
                                        className="mt-2 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                        placeholder="e.g. Remote, San Francisco"
                                    />
                                    {formik.touched.location && formik.errors.location && (
                                        <div className="text-red-500 text-xs mt-1 font-medium">{formik.errors.location}</div>
                                    )}
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-sm font-semibold text-gray-700" htmlFor="description">Job Description</label>
                                    <textarea
                                        id="description"
                                        rows="6"
                                        {...formik.getFieldProps('description')}
                                        className="mt-2 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                        placeholder="Describe the responsibilities, requirements, and benefits..."
                                    ></textarea>
                                    {formik.touched.description && formik.errors.description && (
                                        <div className="text-red-500 text-xs mt-1 font-medium">{formik.errors.description}</div>
                                    )}
                                </div>
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={formik.isSubmitting}
                                    className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all disabled:opacity-70 hover:-translate-y-0.5"
                                >
                                    {formik.isSubmitting ? 'Posting Job...' : 'Publish Job Listing'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PostJob;
