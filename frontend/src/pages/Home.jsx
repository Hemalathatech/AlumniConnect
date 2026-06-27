import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, Users, Briefcase, Calendar, ArrowRight, BookOpen, Search, Heart, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    const { user } = useAuth();

    const fadeIn = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    return (
        <div className="bg-surface overflow-hidden w-full m-0 p-0 font-body text-on-surface selection:bg-primary-container selection:text-on-primary-container">
            {/* The "Academic Curator" Hero Section */}
            <div className="relative min-h-[90vh] flex flex-col justify-center bg-surface relative overflow-visible pt-16">
                {/* Asymmetrical background treatment */}
                <div className="absolute top-0 right-0 w-[55%] h-full bg-surface-container-low rounded-bl-[8rem] z-0 overflow-hidden">
                    <img 
                        src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2830&q=80" 
                        alt="Academic Architecture" 
                        className="w-full h-full object-cover opacity-60 mix-blend-multiply"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-surface-container-low via-surface-container-low/80 to-transparent" />
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full z-10">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                        className="max-w-3xl pt-12 pb-24"
                    >
                        <motion.div variants={fadeIn} className="flex items-center gap-3 mb-6">
                            <Shield className="w-5 h-5 text-primary" />
                            <span className="text-on-surface-variant font-medium tracking-wide uppercase text-sm">Alumni Network</span>
                        </motion.div>
                        
                        <motion.h1 variants={fadeIn} className="text-6xl md:text-7xl xl:text-[5rem] font-display font-bold leading-[1.05] tracking-tight text-primary mb-8">
                            Welcome to our <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container/70">
                                Community.
                            </span>
                        </motion.h1>
                        
                        <motion.p variants={fadeIn} className="text-xl md:text-2xl text-on-surface-variant font-medium max-w-2xl leading-relaxed mb-12">
                            Grow your career, connect with alumni, and find mentorship opportunities.
                        </motion.p>
                        
                        <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-5">
                            {user ? (
                                <Link
                                    to="/dashboard"
                                    className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary font-medium rounded-xl hover:shadow-[0_12px_32px_-4px_rgba(6,21,66,0.15)] hover:-translate-y-1 transition-all duration-300 text-lg group"
                                >
                                    Enter Dashboard
                                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        to="/register"
                                        className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary font-medium rounded-xl hover:shadow-[0_12px_32px_-4px_rgba(6,21,66,0.15)] hover:-translate-y-1 transition-all duration-300 text-lg group"
                                    >
                                        Sign Up
                                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                    <Link
                                        to="/directory"
                                        className="inline-flex items-center justify-center px-8 py-4 bg-surface-container-highest text-on-surface font-medium rounded-xl hover:bg-surface-container transition-colors text-lg"
                                    >
                                        Find Alumni
                                    </Link>
                                </>
                            )}
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Academic Curator "Impact Monitor" Stats Section */}
            <div className="relative bg-surface py-20 z-20 -mt-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={staggerContainer}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    >
                        {/* No-line rule: using tonal layer (surface-container-high) instead of borders */}
                        <motion.div variants={fadeIn} className="bg-surface-container hover:bg-surface-container-high transition-colors p-10 rounded-2xl flex flex-col items-center text-center">
                            <dt className="text-on-surface-variant font-medium uppercase tracking-widest text-sm mb-4">Total Members</dt>
                            <dd className="text-5xl lg:text-6xl font-display font-bold text-primary">5,000+</dd>
                        </motion.div>
                        <motion.div variants={fadeIn} className="bg-surface-container hover:bg-surface-container-high transition-colors p-10 rounded-2xl flex flex-col items-center text-center">
                            <dt className="text-on-surface-variant font-medium uppercase tracking-widest text-sm mb-4">Active Mentorships</dt>
                            <dd className="text-5xl lg:text-6xl font-display font-bold text-primary">1,200+</dd>
                        </motion.div>
                        <motion.div variants={fadeIn} className="bg-surface-container hover:bg-surface-container-high transition-colors p-10 rounded-2xl flex flex-col items-center text-center">
                            <dt className="text-on-surface-variant font-medium uppercase tracking-widest text-sm mb-4">Events Hosted</dt>
                            <dd className="text-5xl lg:text-6xl font-display font-bold text-primary">350+</dd>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Editorial Features Section */}
            <div className="py-24 bg-surface">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
                    {/* Asymmetric Section Header */}
                    <div className="mb-24 flex flex-col md:flex-row gap-12 justify-between items-end">
                        <div className="max-w-2xl">
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-on-surface tracking-tight leading-tight">
                                Connecting our <br/>
                                <span className="text-primary italic">alumni community.</span>
                            </h2>
                        </div>
                        <p className="text-lg text-on-surface-variant max-w-sm">
                            A platform for alumni to connect, find jobs, and mentor students.
                        </p>
                    </div>

                    {/* Feature 1: Asymmetric Layout */}
                    <div className="flex flex-col lg:flex-row gap-16 items-center mb-32">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeIn}
                            className="lg:w-1/2 flex flex-col justify-center"
                        >
                            <div className="w-12 h-12 bg-primary-container/10 rounded-xl flex items-center justify-center mb-8">
                                <Users className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-3xl font-display font-bold text-on-surface mb-6">
                                Mentorship Program
                            </h3>
                            <p className="text-lg text-on-surface-variant mb-8 leading-relaxed">
                                Forge meaningful connections. Guide students through the complexities of finding a job, or find a mentor to help you advance your career.
                            </p>
                            <ul className="space-y-5">
                                <li className="flex items-start">
                                    <div className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                    <span className="ml-4 text-on-surface font-medium">Smart mentor matching based on skills</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                    <span className="ml-4 text-on-surface font-medium">One-on-one career guidance</span>
                                </li>
                            </ul>
                        </motion.div>
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeIn}
                            className="lg:w-1/2"
                        >
                            <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-surface-container-low p-4">
                                <div className="w-full h-full rounded-2xl overflow-hidden relative shadow-[0_20px_40px_-15px_rgba(6,21,66,0.15)]">
                                    <img
                                        src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1500&q=80"
                                        alt="Professional Mentorship"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Feature 2: Asymmetric Layout Reversed */}
                    <div className="flex flex-col-reverse lg:flex-row gap-16 items-center">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeIn}
                            className="lg:w-1/2"
                        >
                            <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-surface-container-low p-4 pl-0">
                                <div className="w-full h-full rounded-tr-3xl rounded-br-3xl overflow-hidden relative shadow-[0_20px_40px_-15px_rgba(6,21,66,0.15)]">
                                    <img
                                        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1632&q=80"
                                        alt="Career Opportunities"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </motion.div>
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeIn}
                            className="lg:w-1/2 flex flex-col justify-center lg:pl-10"
                        >
                            <div className="w-12 h-12 bg-primary-container/10 rounded-xl flex items-center justify-center mb-8">
                                <Briefcase className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-3xl font-display font-bold text-on-surface mb-6">
                                Job Board
                            </h3>
                            <p className="text-lg text-on-surface-variant mb-8 leading-relaxed">
                                Find job openings posted directly by fellow alumni at top companies. Help students land their first job by sharing opportunities at your company.
                            </p>
                            <ul className="space-y-5">
                                <li className="flex items-start">
                                    <div className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                    <span className="ml-4 text-on-surface font-medium">Get referrals from alumni</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                    <span className="ml-4 text-on-surface font-medium">Direct connection to hiring managers</span>
                                </li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* High-Impact CTA Section */}
            <div className="bg-surface-container-low py-32 relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px]" />
                </div>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 z-10 relative text-center">
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-on-surface mb-8">
                        Join the Community.
                    </h2>
                    <p className="text-xl text-on-surface-variant max-w-2xl mx-auto mb-12">
                        Sign up to access the alumni directory, attend events, and give back.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/events"
                            className="bg-surface border border-outline-variant/30 text-on-surface hover:bg-surface-container px-8 py-4 rounded-xl text-lg font-medium transition-colors"
                        >
                            View Events
                        </Link>
                        <Link
                            to="/donations"
                            className="bg-primary hover:bg-primary-container text-on-primary shadow-[0_12px_32px_-4px_rgba(6,21,66,0.15)] px-8 py-4 rounded-xl text-lg font-medium transition-all hover:-translate-y-1"
                        >
                            Make a Donation
                        </Link>
                    </div>
                </div>
            </div>

            {/* Curated Footer */}
            <footer className="bg-surface border-t border-outline-variant/10 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                        <div className="md:col-span-2">
                            <span className="text-primary font-display font-bold text-2xl tracking-tight">AlumniConnect</span>
                            <p className="mt-6 text-on-surface-variant text-sm max-w-sm leading-relaxed">
                                A platform connecting students and alumni for mentorship, networking, and career growth.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-sm font-display font-bold text-on-surface uppercase tracking-widest mb-6">Directory</h3>
                            <ul className="space-y-4">
                                <li><Link to="/directory" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Alumni Network</Link></li>
                                <li><Link to="/mentorship" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Mentorship Board</Link></li>
                                <li><Link to="/jobs" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Job Board</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-display font-bold text-on-surface uppercase tracking-widest mb-6">Institution</h3>
                            <ul className="space-y-4">
                                <li><Link to="/events" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Events</Link></li>
                                <li><Link to="/donations" className="text-on-surface-variant hover:text-primary transition-colors text-sm">Donations</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-16 pt-8 border-t border-outline-variant/10 flex justify-between items-center">
                        <p className="text-sm text-on-surface-variant">
                            &copy; 2026 AlumniConnect. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
