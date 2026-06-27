import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, AlertCircle, ArrowRight, Github, Chrome } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login(formData.email, formData.password);
            // Navigation handled by router based on auth state or explicitly here
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to login');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[90vh] flex items-center justify-center bg-surface py-12 px-4 sm:px-6 lg:px-8 font-body relative overflow-hidden">
            {/* Ambient Background Gradient */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
            
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-md w-full space-y-8 bg-surface-container-lowest p-10 sm:p-12 rounded-3xl shadow-[0_20px_40px_-15px_rgba(6,21,66,0.12)] border border-outline-variant/10 relative z-10"
            >
                <div className="text-center">
                    <div className="mx-auto h-12 w-12 bg-gradient-to-br from-primary to-primary-container rounded-xl flex items-center justify-center text-on-primary font-display font-bold text-xl mb-6 shadow-md shadow-primary/20">
                        A
                    </div>
                    <h2 className="text-3xl font-display font-bold text-on-surface tracking-tight">
                        Welcome Back
                    </h2>
                    <p className="mt-3 text-sm text-on-surface-variant font-medium">
                        Access your alumni network.
                    </p>
                </div>
                
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {error && (
                        <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="bg-error-container rounded-xl p-4 border border-error/10"
                        >
                            <div className="flex">
                                <AlertCircle className="h-5 w-5 text-on-error-container shrink-0 mt-0.5" />
                                <div className="ml-3">
                                    <h3 className="text-sm font-medium text-on-error-container">{error}</h3>
                                </div>
                            </div>
                        </motion.div>
                    )}
                    
                    <div className="space-y-5">
                        <div className="relative group">
                            <label className="text-sm font-semibold text-on-surface-variant mb-1.5 block" htmlFor="email">Email Address</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
                                </div>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    className="block w-full pl-11 pr-4 py-3.5 bg-surface-container hover:bg-surface-container-high focus:bg-surface-container-lowest text-on-surface rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="relative group">
                            <div className="flex justify-between items-center mb-1.5">
                                <label className="text-sm font-semibold text-on-surface-variant block" htmlFor="password">Password</label>
                                <div className="flex space-x-3 items-center">
                                    <Link to="/forgot-password" className="text-xs font-semibold text-primary/70 hover:text-primary transition-colors">Forgot password?</Link>
                                    <span className="text-xs font-semibold text-primary/70 hover:text-primary cursor-pointer transition-colors block">Admin?</span>
                                </div>
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    className="block w-full pl-11 pr-4 py-3.5 bg-surface-container hover:bg-surface-container-high focus:bg-surface-container-lowest text-on-surface rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className="group w-full flex justify-center items-center py-4 px-4 bg-gradient-to-r from-primary to-primary-container text-on-primary text-sm font-semibold rounded-xl hover:shadow-[0_8px_16px_rgba(6,21,66,0.15)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            {loading ? (
                                <div className="flex items-center">
                                    <div className="h-4 w-4 rounded-full border-2 border-on-primary/30 border-t-on-primary animate-spin mr-2"></div>
                                    Authenticating...
                                </div>
                            ) : (
                                <>
                                    Secure Sign In
                                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </div>

                    <div className="mt-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-outline-variant/20"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 bg-surface-container-lowest text-on-surface-variant font-medium">Or continue with</span>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-4">
                            <button
                                type="button"
                                onClick={() => alert("Google login integration coming soon!")}
                                className="w-full inline-flex justify-center items-center py-3 px-4 rounded-xl border border-outline-variant/20 bg-surface-container-lowest hover:bg-surface-container text-sm font-bold text-on-surface hover:-translate-y-0.5 transition-all focus:outline-none focus:ring-2 focus:ring-primary/20"
                            >
                                <Chrome className="h-4 w-4 mr-2" />
                                Google
                            </button>
                            <button
                                type="button"
                                onClick={() => alert("GitHub login integration coming soon!")}
                                className="w-full inline-flex justify-center items-center py-3 px-4 rounded-xl border border-outline-variant/20 bg-surface-container-lowest hover:bg-surface-container text-sm font-bold text-on-surface hover:-translate-y-0.5 transition-all focus:outline-none focus:ring-2 focus:ring-primary/20"
                            >
                                <Github className="h-4 w-4 mr-2" />
                                GitHub
                            </button>
                        </div>
                    </div>
                    
                    <div className="text-center pt-4 border-t border-outline-variant/15">
                        <p className="text-sm text-on-surface-variant font-medium">
                            Don't have an account?{' '}
                            <Link to="/register" className="text-primary hover:text-primary-container font-semibold transition-colors">
                                Establish Presence
                            </Link>
                        </p>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default Login;
