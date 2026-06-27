import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', message: '' });

        try {
            const res = await axios.post('/api/auth/forgot-password', { email });
            setStatus({ type: 'success', message: res.data.message || 'Password reset link sent to your email.' });
            setEmail('');
        } catch (error) {
            setStatus({ type: 'error', message: error.response?.data?.message || 'Failed to process request.' });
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
                    <div className="mx-auto h-12 w-12 bg-surface-container rounded-xl flex items-center justify-center text-primary mb-6 shadow-sm border border-outline-variant/10">
                        <Mail className="h-6 w-6" />
                    </div>
                    <h2 className="text-3xl font-display font-bold text-on-surface tracking-tight">
                        Reset Password
                    </h2>
                    <p className="mt-3 text-sm text-on-surface-variant font-medium">
                        Enter your registered email address and we'll send you a secure link to reset your password.
                    </p>
                </div>
                
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {status.message && (
                        <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className={`rounded-xl p-4 border ${status.type === 'success' ? 'bg-tertiary-container/30 border-tertiary/20' : 'bg-error-container border-error/10'}`}
                        >
                            <div className="flex">
                                {status.type === 'success' ? 
                                    <CheckCircle className="h-5 w-5 text-tertiary shrink-0 mt-0.5" /> : 
                                    <AlertCircle className="h-5 w-5 text-on-error-container shrink-0 mt-0.5" />
                                }
                                <div className="ml-3">
                                    <h3 className={`text-sm font-medium ${status.type === 'success' ? 'text-tertiary' : 'text-on-error-container'}`}>
                                        {status.message}
                                    </h3>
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
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={loading || status.type === 'success'}
                            className="group w-full flex justify-center items-center py-4 px-4 bg-gradient-to-r from-primary to-primary-container text-on-primary text-sm font-semibold rounded-xl hover:shadow-[0_8px_16px_rgba(6,21,66,0.15)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            {loading ? (
                                <div className="flex items-center">
                                    <div className="h-4 w-4 rounded-full border-2 border-on-primary/30 border-t-on-primary animate-spin mr-2"></div>
                                    Sending...
                                </div>
                            ) : (
                                "Send Reset Link"
                            )}
                        </button>
                    </div>
                    
                    <div className="text-center pt-4 border-t border-outline-variant/15">
                        <Link to="/login" className="inline-flex items-center text-sm text-on-surface-variant font-medium hover:text-primary transition-colors">
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Return to Sign In
                        </Link>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default ForgotPassword;
