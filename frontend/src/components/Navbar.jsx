import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, LogOut, User, LayoutDashboard } from 'lucide-react';
import NotificationCenter from './NotificationCenter';
import { API_URL } from '../config';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    // Glassmorphic navigation bar styling per Academic Curator
    return (
        <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-surface/90 backdrop-blur-xl border-b border-outline-variant/15 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.06)]' : 'bg-surface border-b border-outline-variant/10'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                            {/* Academic Curator logo styling */}
                            <div className="h-8 w-8 bg-gradient-to-br from-primary to-primary-container rounded-lg flex items-center justify-center text-on-primary font-display font-bold">
                                A
                            </div>
                            <span className="text-primary font-display font-bold text-xl tracking-tight">AlumniConnect</span>
                        </Link>
                        <div className="hidden md:block">
                            {!user && (
                                <div className="ml-10 flex items-baseline space-x-2">
                                    <Link to="/" className="text-on-surface hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium">Home</Link>
                                    <Link to="/events" className="text-on-surface hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium">Events</Link>
                                    <Link to="/jobs" className="text-on-surface hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium">Jobs</Link>
                                    <Link to="/directory" className="text-on-surface hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium">Directory</Link>
                                    <Link to="/donations" className="text-on-surface hover:text-primary transition-colors px-3 py-2 rounded-md text-sm font-medium">Donate</Link>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="hidden md:flex items-center space-x-6">
                        {user ? (
                            <>
                                <NotificationCenter />
                                <div className="flex items-center space-x-4 pl-4 border-l border-outline-variant/15">
                                    <Link to="/dashboard" className="text-on-surface hover:text-primary transition-colors flex items-center gap-2 group" title="Dashboard">
                                        <div className="p-2 rounded-xl bg-surface-container-low group-hover:bg-primary/5 transition-colors">
                                            <LayoutDashboard className="h-5 w-5" />
                                        </div>
                                    </Link>
                                    <Link to="/profile" className="flex items-center group">
                                        {user.profilePicture ? (
                                            <img src={`${API_URL}${user.profilePicture}`} className="h-10 w-10 rounded-full object-cover border border-outline-variant/20 shadow-sm" alt="Profile" />
                                        ) : (
                                            <div className="h-10 w-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface font-bold border border-outline-variant/20 shadow-sm">
                                                {user.name ? user.name[0]?.toUpperCase() : '?'}
                                            </div>
                                        )}
                                        <div className="ml-3 hidden lg:block">
                                            <p className="text-sm font-medium text-on-surface">{user.name || 'User'}</p>
                                        </div>
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="text-on-surface-variant hover:text-error transition-colors p-2"
                                        title="Logout"
                                    >
                                        <LogOut className="h-5 w-5" />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link to="/login" className="text-on-surface hover:text-primary transition-colors px-4 py-2 text-sm font-medium">Login</Link>
                                {/* Signature Primary CTA Button */}
                                <Link to="/register" className="bg-gradient-to-r from-primary to-primary-container text-on-primary hover:shadow-[0_4px_12px_rgba(6,21,66,0.15)] hover:-translate-y-[1px] transition-all duration-200 px-6 py-2.5 rounded-xl text-sm font-medium">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>

                    <div className="-mr-2 flex items-center md:hidden gap-4">
                        {user && <NotificationCenter />}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-xl text-on-surface hover:bg-surface-container-low focus:outline-none transition-colors"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            <div className={`md:hidden transition-all duration-300 ease-in-out border-t border-outline-variant/15 overflow-hidden bg-surface ${isOpen ? 'max-h-screen opacity-100 py-4 shadow-[0_12px_32px_-4px_rgba(6,21,66,0.06)]' : 'max-h-0 opacity-0 py-0'}`}>
                <div className="px-4">
                    {!user && (
                        <div className="space-y-2 mb-6">
                            <Link to="/" onClick={() => setIsOpen(false)} className="text-on-surface hover:text-primary hover:bg-primary/5 block px-4 py-3 rounded-xl text-base font-medium">Home</Link>
                            <Link to="/events" onClick={() => setIsOpen(false)} className="text-on-surface hover:text-primary hover:bg-primary/5 block px-4 py-3 rounded-xl text-base font-medium">Events</Link>
                            <Link to="/jobs" onClick={() => setIsOpen(false)} className="text-on-surface hover:text-primary hover:bg-primary/5 block px-4 py-3 rounded-xl text-base font-medium">Jobs</Link>
                            <Link to="/directory" onClick={() => setIsOpen(false)} className="text-on-surface hover:text-primary hover:bg-primary/5 block px-4 py-3 rounded-xl text-base font-medium">Directory</Link>
                            <Link to="/donations" onClick={() => setIsOpen(false)} className="text-on-surface hover:text-primary hover:bg-primary/5 block px-4 py-3 rounded-xl text-base font-medium">Donate</Link>
                        </div>
                    )}
                    {user ? (
                        <div className="space-y-4">
                            <div className="flex items-center px-4">
                                {user.profilePicture ? (
                                    <img src={`${API_URL}${user.profilePicture}`} className="h-14 w-14 rounded-full object-cover border border-outline-variant/20 shadow-sm" alt="Profile" />
                                ) : (
                                    <div className="h-14 w-14 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface font-bold text-lg border border-outline-variant/20">
                                        {user.name ? user.name[0]?.toUpperCase() : '?'}
                                    </div>
                                )}
                                <div className="ml-4">
                                    <div className="text-lg font-medium text-on-surface">{user.name || 'User'}</div>
                                    <div className="text-sm text-on-surface-variant font-medium">{user.email}</div>
                                </div>
                            </div>
                            <div className="space-y-2 pt-4 border-t border-outline-variant/15">
                                <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-xl text-base font-medium text-on-surface hover:bg-surface-container-low transition-colors">Dashboard</Link>
                                <Link to="/profile" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-xl text-base font-medium text-on-surface hover:bg-surface-container-low transition-colors">Your Profile</Link>
                                <button onClick={() => { handleLogout(); setIsOpen(false); }} className="block w-full text-left px-4 py-3 rounded-xl text-base font-medium text-error hover:bg-error/5 transition-colors">Sign out</button>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-3 pt-6 border-t border-outline-variant/15">
                            <Link to="/login" onClick={() => setIsOpen(false)} className="block text-center px-4 py-3 rounded-xl text-base font-medium text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors">Log In</Link>
                            <Link to="/register" onClick={() => setIsOpen(false)} className="block text-center px-4 py-3 rounded-xl text-base font-medium text-on-primary bg-gradient-to-r from-primary to-primary-container shadow-md">Sign Up</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
