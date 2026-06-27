import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Briefcase, MapPin, Building, Plus, Bookmark } from 'lucide-react';

const Jobs = () => {
    const { user } = useAuth();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [filterType, setFilterType] = useState('all');
    const [savedJobIds, setSavedJobIds] = useState([]);
    const [newJob, setNewJob] = useState({
        title: '',
        company: '',
        location: '',
        description: '',
        requirements: '',
        type: 'job', // job or internship
        jobType: 'private', // govt or private
        applicationLink: '',
        contactEmail: '',
        contactPhone: '',
        contactWhatsapp: '',
        contactLinkedin: ''
    });
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const fetchSavedJobs = useCallback(async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/auth/me', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSavedJobIds(res.data.savedJobs || []);
        } catch (err) {
            console.error("Failed to fetch saved jobs", err);
        }
    }, []);

    const fetchJobs = useCallback(async () => {
        try {
            setLoading(true);
            let url = '/api/jobs';
            if (filterType !== 'all' && filterType !== 'saved') {
                url += `?jobType=${filterType}`;
            }
            const res = await axios.get(url);
            setJobs(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [filterType]);

    useEffect(() => {
        fetchJobs();
        if (user) {
            fetchSavedJobs();
        }
    }, [fetchJobs, fetchSavedJobs, user]);

    const toggleSaveJob = async (jobId) => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.put(`/api/jobs/${jobId}/save`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSavedJobIds(res.data.savedJobs || []);
        } catch (err) {
            console.error('Failed to toggle save job', err);
        }
    };

    const handleCreateJob = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };

            await axios.post('/api/jobs', newJob, config);

            setMessage('Opportunity posted successfully!');
            setShowCreateForm(false);
            setNewJob({
                title: '',
                company: '',
                location: '',
                description: '',
                requirements: '',
                type: 'job',
                jobType: 'private',
                applicationLink: '',
                contactEmail: '',
                contactPhone: '',
                contactWhatsapp: '',
                contactLinkedin: ''
            });
            fetchJobs(); // Refresh list
        } catch (err) {
            setError('Failed to post opportunity');
            console.error(err);
        }
    };

    if (loading) return <div className="p-10 text-center font-medium text-on-surface-variant animate-pulse">Loading Opportunities...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-body">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
                <div>
                    <h1 className="text-4xl font-display font-bold text-primary tracking-tight">Career Opportunities</h1>
                    <p className="text-on-surface-variant font-medium mt-2">Job opportunities shared by the alumni network.</p>
                </div>
                {user && (user.role === 'alumni' || user.role === 'admin') && (
                    <button
                        onClick={() => setShowCreateForm(!showCreateForm)}
                        className="flex items-center px-5 py-2.5 rounded-full shadow-sm text-sm font-bold uppercase tracking-wide text-white bg-primary hover:bg-primary-container hover:-translate-y-0.5 transition-all"
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        Post Opportunity
                    </button>
                )}
            </div>

            {/* Filter UI */}
            <div className="flex flex-wrap gap-2 mb-8">
                <button
                    onClick={() => setFilterType('all')}
                    className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${filterType === 'all' ? 'bg-primary text-white shadow-sm' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'}`}
                >
                    All Jobs
                </button>
                <button
                    onClick={() => setFilterType('govt')}
                    className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${filterType === 'govt' ? 'bg-primary text-white shadow-sm' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'}`}
                >
                    Government
                </button>
                <button
                    onClick={() => setFilterType('private')}
                    className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${filterType === 'private' ? 'bg-primary text-white shadow-sm' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'}`}
                >
                    Private
                </button>
                {user && user.role === 'student' && (
                    <button
                        onClick={() => setFilterType('saved')}
                        className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${filterType === 'saved' ? 'bg-primary text-white shadow-sm' : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'}`}
                    >
                        Saved Jobs
                    </button>
                )}
            </div>

            {message && <div className="mb-8 p-4 bg-tertiary-container/40 text-tertiary font-medium rounded-2xl ring-1 ring-tertiary/20">{message}</div>}
            {error && <div className="mb-8 p-4 bg-error-container/40 text-error font-medium rounded-2xl ring-1 ring-error/20">{error}</div>}

            {showCreateForm && (
                <div className="mb-12 bg-surface-container-lowest p-8 rounded-3xl shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] ring-1 ring-outline-variant/10">
                    <h2 className="text-2xl font-display font-bold text-on-surface mb-6 tracking-tight">Syndicate an Opportunity</h2>
                    <form onSubmit={handleCreateJob} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input type="text" placeholder="Job Title" required
                                className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-on-surface-variant/60"
                                value={newJob.title}
                                onChange={e => setNewJob({ ...newJob, title: e.target.value })}
                            />
                            <input type="text" placeholder="Company Name" required
                                className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-on-surface-variant/60"
                                value={newJob.company}
                                onChange={e => setNewJob({ ...newJob, company: e.target.value })}
                            />
                            <select
                                className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                                value={newJob.type}
                                onChange={e => setNewJob({ ...newJob, type: e.target.value })}
                            >
                                <option value="job">Full-time Position</option>
                                <option value="internship">Internship/Fellowship</option>
                            </select>
                            <select
                                className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                                value={newJob.jobType}
                                onChange={e => setNewJob({ ...newJob, jobType: e.target.value })}
                            >
                                <option value="private">Private Sector</option>
                                <option value="govt">Government Sector</option>
                            </select>
                            <input type="text" placeholder="Location" required
                                className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-on-surface-variant/60"
                                value={newJob.location}
                                onChange={e => setNewJob({ ...newJob, location: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input type="text" placeholder="Application URL"
                                className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-on-surface-variant/60"
                                value={newJob.applicationLink}
                                onChange={e => setNewJob({ ...newJob, applicationLink: e.target.value })}
                            />
                            <input type="email" placeholder="Contact Email (Internal)"
                                className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-on-surface-variant/60"
                                value={newJob.contactEmail}
                                onChange={e => setNewJob({ ...newJob, contactEmail: e.target.value })}
                            />
                            <input type="text" placeholder="Phone Number"
                                className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-on-surface-variant/60"
                                value={newJob.contactPhone}
                                onChange={e => setNewJob({ ...newJob, contactPhone: e.target.value })}
                            />
                            <input type="text" placeholder="WhatsApp Number"
                                className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-on-surface-variant/60"
                                value={newJob.contactWhatsapp}
                                onChange={e => setNewJob({ ...newJob, contactWhatsapp: e.target.value })}
                            />
                            <input type="text" placeholder="LinkedIn URL"
                                className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-on-surface-variant/60 md:col-span-2 lg:col-span-1"
                                value={newJob.contactLinkedin}
                                onChange={e => setNewJob({ ...newJob, contactLinkedin: e.target.value })}
                            />
                        </div>
                        <textarea placeholder="Comprehensive Description" required
                            className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-on-surface-variant/60 resize-none" rows="4"
                            value={newJob.description}
                            onChange={e => setNewJob({ ...newJob, description: e.target.value })}
                        />
                        <textarea placeholder="Requirements & Qualifications"
                            className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-on-surface-variant/60 resize-none" rows="3"
                            value={newJob.requirements}
                            onChange={e => setNewJob({ ...newJob, requirements: e.target.value })}
                        />
                        <div className="flex justify-end space-x-4 pt-2">
                            <button type="button" onClick={() => setShowCreateForm(false)} className="px-6 py-2.5 rounded-full font-bold uppercase tracking-wide text-on-surface-variant hover:bg-surface-container transition-all">Cancel</button>
                            <button type="submit" className="px-6 py-2.5 rounded-full font-bold uppercase tracking-wide bg-primary text-white hover:bg-primary-container shadow-sm hover:-translate-y-0.5 transition-all">Syndicate</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid gap-6">
                {jobs.filter(job => filterType === 'saved' ? savedJobIds.includes(job._id) : true).map(job => (
                    <div key={job._id} className="bg-surface-container-lowest rounded-3xl overflow-hidden hover:shadow-[0_20px_40px_-4px_rgba(6,21,66,0.08)] transition-all duration-300 ring-1 ring-outline-variant/10 p-8 group">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h3 className="text-2xl font-display font-bold text-on-surface group-hover:text-primary transition-colors tracking-tight">
                                    {job.title}
                                </h3>
                                <div className="flex flex-wrap items-center text-on-surface-variant font-medium mt-3 gap-y-2">
                                    <span className="flex items-center mr-6">
                                        <Building className="h-4 w-4 mr-2 text-primary" />
                                        {job.company}
                                    </span>
                                    <span className="flex items-center">
                                        <MapPin className="h-4 w-4 mr-2 text-surface-tint" />
                                        {job.location}
                                    </span>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-2 text-right">
                                <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${job.jobType === 'govt' ? 'bg-error/10 text-error' : 'bg-surface-tint/10 text-surface-tint'}`}>
                                    {job.jobType === 'govt' ? 'Government' : 'Private'}
                                </span>
                                <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${job.type === 'internship' ? 'bg-tertiary-container/30 text-tertiary' : 'bg-primary/10 text-primary'}`}>
                                    {job.type === 'internship' ? 'Fellowship' : 'Position'}
                                </span>
                            </div>
                        </div>

                        <div className="mt-8">
                            <p className="text-on-surface-variant leading-relaxed line-clamp-3">{job.description}</p>
                        </div>

                        <div className="mt-8 pt-6 border-t border-outline-variant/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                            <span className="text-sm font-bold uppercase tracking-widest text-on-surface-variant/70">Posted by {job.poster?.name || 'Institution Admin'}</span>
                            <div className="flex flex-wrap gap-3">
                                {user && user.role === 'student' && (
                                    <button 
                                        onClick={() => toggleSaveJob(job._id)}
                                        className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold uppercase tracking-wide border transition-all ${
                                            savedJobIds.includes(job._id) 
                                                ? 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20' 
                                                : 'bg-surface-container text-on-surface border-outline-variant/10 hover:bg-surface-container-high'
                                        }`}
                                    >
                                        <Bookmark className={`h-4 w-4 mr-2 ${savedJobIds.includes(job._id) ? 'fill-current' : ''}`} />
                                        {savedJobIds.includes(job._id) ? 'Saved' : 'Save'}
                                    </button>
                                )}
                                {job.applicationLink && (
                                    <a href={job.applicationLink.startsWith('http') ? job.applicationLink : `https://${job.applicationLink}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-5 py-2 rounded-xl text-sm font-bold uppercase tracking-wide bg-primary text-white hover:bg-primary-container shadow-sm hover:-translate-y-0.5 transition-all">
                                        Apply Officially
                                    </a>
                                )}
                                {job.contactEmail && (
                                    <a href={`mailto:${job.contactEmail}`} className="inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold uppercase tracking-wide bg-surface-container text-on-surface hover:bg-surface-container-high transition-all border border-outline-variant/10">
                                        Email
                                    </a>
                                )}
                                {job.contactPhone && (
                                    <a href={`tel:${job.contactPhone}`} className="inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold uppercase tracking-wide bg-surface-container text-on-surface hover:bg-surface-container-high transition-all border border-outline-variant/10">
                                        Call
                                    </a>
                                )}
                                {job.contactWhatsapp && (
                                    <a href={`https://wa.me/${job.contactWhatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold uppercase tracking-wide bg-tertiary/10 text-tertiary hover:bg-tertiary/20 transition-all border border-tertiary/20">
                                        WhatsApp
                                    </a>
                                )}
                                {job.contactLinkedin && (
                                    <a href={job.contactLinkedin.startsWith('http') ? job.contactLinkedin : `https://linkedin.com/in/${job.contactLinkedin}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold uppercase tracking-wide bg-primary/10 text-primary hover:bg-primary/20 transition-all border border-primary/20">
                                        LinkedIn
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {jobs.length === 0 && !loading && (
                <div className="text-center py-20 bg-surface-container-lowest rounded-3xl mt-8 ring-1 ring-outline-variant/10">
                    <Briefcase className="h-12 w-12 mx-auto text-on-surface-variant/30 mb-4" />
                    <h3 className="text-xl font-display font-bold text-on-surface mb-2">No Open Opportunities</h3>
                    <p className="text-on-surface-variant font-medium">Check back soon for new listings from alumni partners.</p>
                </div>
            )}
        </div>
    );
};

export default Jobs;
