import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Building, GraduationCap, AlertCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student', // default
        department: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await register(formData);
            navigate('/login'); // Redirect to login after register
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to register');
        } finally {
            setLoading(false);
        }
    };

    // Stagger animation variants
    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
    };

    return (
        <div className="min-h-[90vh] flex items-center justify-center bg-surface py-12 px-4 sm:px-6 lg:px-8 font-body relative overflow-hidden">
            {/* Ambient Background Gradient */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
            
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
                        Establish Presence
                    </h2>
                    <p className="mt-3 text-sm text-on-surface-variant font-medium">
                        Already in the network?{' '}
                        <Link to="/login" className="font-semibold text-primary hover:text-primary-container transition-colors">
                            Sign in securely
                        </Link>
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
                    
                    <motion.div 
                        initial="hidden"
                        animate="visible"
                        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                        className="space-y-4"
                    >
                        <motion.div variants={itemVariants} className="relative group">
                            <label className="sr-only" htmlFor="name">Full Name</label>
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <User className="h-5 w-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
                            </div>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                className="block w-full pl-12 pr-4 py-3.5 bg-surface-container hover:bg-surface-container-high focus:bg-surface-container-lowest text-on-surface rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder-on-surface-variant"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </motion.div>

                        <motion.div variants={itemVariants} className="relative group">
                            <label className="sr-only" htmlFor="email">Email address</label>
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Mail className="h-5 w-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
                            </div>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="block w-full pl-12 pr-4 py-3.5 bg-surface-container hover:bg-surface-container-high focus:bg-surface-container-lowest text-on-surface rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder-on-surface-variant"
                                placeholder="Email address"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </motion.div>

                        <motion.div variants={itemVariants} className="relative group">
                            <label className="sr-only" htmlFor="password">Password</label>
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
                            </div>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="block w-full pl-12 pr-4 py-3.5 bg-surface-container hover:bg-surface-container-high focus:bg-surface-container-lowest text-on-surface rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder-on-surface-variant"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </motion.div>

                        <motion.div variants={itemVariants} className="relative group grid grid-cols-2 gap-4">
                            <div className="relative">
                                <label className="sr-only" htmlFor="role">Role</label>
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <GraduationCap className="h-5 w-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
                                </div>
                                <select
                                    id="role"
                                    name="role"
                                    required
                                    className="block w-full pl-12 pr-4 py-3.5 bg-surface-container hover:bg-surface-container-high focus:bg-surface-container-lowest text-on-surface rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium appearance-none cursor-pointer"
                                    value={formData.role}
                                    onChange={handleChange}
                                >
                                    <option value="student">Student</option>
                                    <option value="alumni">Alumni</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                            
                            <div className="relative">
                                <label className="sr-only" htmlFor="department">Department</label>
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Building className="h-5 w-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
                                </div>
                                <input
                                    id="department"
                                    name="department"
                                    type="text"
                                    className="block w-full pl-12 pr-4 py-3.5 bg-surface-container hover:bg-surface-container-high focus:bg-surface-container-lowest text-on-surface rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder-on-surface-variant"
                                    placeholder="Department"
                                    value={formData.department}
                                    onChange={handleChange}
                                />
                            </div>
                        </motion.div>
                    </motion.div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="group w-full flex justify-center items-center py-4 px-4 bg-gradient-to-r from-primary to-primary-container text-on-primary text-sm font-semibold rounded-xl hover:shadow-[0_8px_16px_rgba(6,21,66,0.15)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            {loading ? (
                                <div className="flex items-center">
                                    <div className="h-4 w-4 rounded-full border-2 border-on-primary/30 border-t-on-primary animate-spin mr-2"></div>
                                    Creating specific profile...
                                </div>
                            ) : (
                                <>
                                    Create Account
                                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default Register;
