import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
            role: 'CANDIDATE'
        },
        validationSchema: Yup.object({
            name: Yup.string().required('Required'),
            email: Yup.string().email('Invalid email address').required('Required'),
            password: Yup.string().min(6, 'Must be at least 6 characters').required('Required'),
            role: Yup.string().required('Required')
        }),
        onSubmit: async (values, { setSubmitting }) => {
            setError('');
            try {
                await register(values.name, values.email, values.password, values.role);
                setSuccess('Registration successful! Redirecting to login...');
                setTimeout(() => navigate('/login'), 2000);
            } catch (err) {
                setError(err.response?.data?.message || 'Registration failed. Please try again.');
            } finally {
                setSubmitting(false);
            }
        },
    });

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-600 px-4 py-12">
            <div className="max-w-md w-full bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold text-white tracking-tight">Create an Account</h2>
                    <p className="text-indigo-200 mt-2">Join us and find your dream job or ideal candidate</p>
                </div>
                
                {error && (
                    <div className="bg-red-500/20 border border-red-500/50 text-red-100 p-3 rounded-lg mb-6 text-sm text-center">
                        {error}
                    </div>
                )}
                {success && (
                    <div className="bg-emerald-500/20 border border-emerald-500/50 text-emerald-100 p-3 rounded-lg mb-6 text-sm text-center">
                        {success}
                    </div>
                )}

                <form onSubmit={formik.handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-indigo-100" htmlFor="name">Full Name</label>
                        <input
                            id="name"
                            type="text"
                            {...formik.getFieldProps('name')}
                            className="mt-1 block w-full px-4 py-3 bg-white/5 border border-indigo-300/30 rounded-xl text-white placeholder-indigo-300/50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition duration-200"
                            placeholder="John Doe"
                        />
                        {formik.touched.name && formik.errors.name ? (
                            <div className="text-red-400 text-xs mt-1">{formik.errors.name}</div>
                        ) : null}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-indigo-100" htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            {...formik.getFieldProps('email')}
                            className="mt-1 block w-full px-4 py-3 bg-white/5 border border-indigo-300/30 rounded-xl text-white placeholder-indigo-300/50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition duration-200"
                            placeholder="you@example.com"
                        />
                        {formik.touched.email && formik.errors.email ? (
                            <div className="text-red-400 text-xs mt-1">{formik.errors.email}</div>
                        ) : null}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-indigo-100" htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            {...formik.getFieldProps('password')}
                            className="mt-1 block w-full px-4 py-3 bg-white/5 border border-indigo-300/30 rounded-xl text-white placeholder-indigo-300/50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition duration-200"
                            placeholder="••••••••"
                        />
                        {formik.touched.password && formik.errors.password ? (
                            <div className="text-red-400 text-xs mt-1">{formik.errors.password}</div>
                        ) : null}
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-indigo-100 mb-2">I am a...</label>
                        <div className="grid grid-cols-2 gap-4">
                            <label className={`cursor-pointer border rounded-xl p-3 text-center transition-all ${formik.values.role === 'CANDIDATE' ? 'bg-white text-indigo-900 border-white' : 'bg-white/5 text-white border-indigo-300/30 hover:bg-white/10'}`}>
                                <input type="radio" name="role" value="CANDIDATE" onChange={formik.handleChange} className="hidden" />
                                <span className="font-semibold text-sm">Candidate</span>
                            </label>
                            <label className={`cursor-pointer border rounded-xl p-3 text-center transition-all ${formik.values.role === 'RECRUITER' ? 'bg-white text-indigo-900 border-white' : 'bg-white/5 text-white border-indigo-300/30 hover:bg-white/10'}`}>
                                <input type="radio" name="role" value="RECRUITER" onChange={formik.handleChange} className="hidden" />
                                <span className="font-semibold text-sm">Recruiter</span>
                            </label>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={formik.isSubmitting}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-indigo-900 bg-white hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-indigo-700 focus:ring-white transition duration-200 disabled:opacity-70 mt-4"
                    >
                        {formik.isSubmitting ? 'Creating account...' : 'Create Account'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-indigo-200">
                    Already have an account?{' '}
                    <Link to="/login" className="font-semibold text-white hover:text-indigo-100 transition duration-150">
                        Sign in here
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
