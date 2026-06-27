import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Calendar, MapPin, Users, Plus, Check } from 'lucide-react';

const Events = () => {
    const { user } = useAuth();
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [newEvent, setNewEvent] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        type: 'webinar'
    });
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const res = await axios.get('/api/events');
            setEvents(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };

            await axios.post('/api/events', newEvent, config);

            setMessage('Event created successfully!');
            setShowCreateForm(false);
            setNewEvent({ title: '', description: '', date: '', location: '', type: 'webinar' });
            fetchEvents(); // Refresh list
        } catch (err) {
            setError('Failed to create event');
            console.error(err);
        }
    };

    const handleRSVP = async (eventId) => {
        try {
            const token = localStorage.getItem('token');
            if (!token) return alert('Please login to Register');

            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.put(`/api/events/rsvp/${eventId}`, {}, config);

            // Refresh to show updated attendee count
            fetchEvents();
            alert('Registered Successfully!');
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to Register');
        }
    };

    if (loading) return <div className="p-10 text-center font-medium text-on-surface-variant animate-pulse">Loading Academic Calendar...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-body">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
                <div>
                    <h1 className="text-4xl font-display font-bold text-primary tracking-tight">Institutional Events</h1>
                    <p className="text-on-surface-variant font-medium mt-2">Upcoming reunions, panels, and networking events.</p>
                </div>
                {user && (user.role === 'alumni' || user.role === 'admin') && (
                    <button
                        onClick={() => setShowCreateForm(!showCreateForm)}
                        className="flex items-center px-5 py-2.5 rounded-full shadow-sm text-sm font-bold uppercase tracking-wide text-white bg-primary hover:bg-primary-container hover:-translate-y-0.5 transition-all"
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        Host Event
                    </button>
                )}
            </div>

            {message && <div className="mb-8 p-4 bg-tertiary-container/40 text-tertiary font-medium rounded-2xl ring-1 ring-tertiary/20">{message}</div>}
            {error && <div className="mb-8 p-4 bg-error-container/40 text-error font-medium rounded-2xl ring-1 ring-error/20">{error}</div>}

            {showCreateForm && (
                <div className="mb-12 bg-surface-container-lowest p-8 rounded-3xl shadow-[0_12px_32px_-4px_rgba(6,21,66,0.03)] ring-1 ring-outline-variant/10">
                    <h2 className="text-2xl font-display font-bold text-on-surface mb-6 tracking-tight">Schedule New Event</h2>
                    <form onSubmit={handleCreateEvent} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input type="text" placeholder="Event Title" required
                                className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-on-surface-variant/60"
                                value={newEvent.title}
                                onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
                            />
                            <select
                                className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                                value={newEvent.type}
                                onChange={e => setNewEvent({ ...newEvent, type: e.target.value })}
                            >
                                <option value="webinar">Webinar Panel</option>
                                <option value="workshop">Academic Workshop</option>
                                <option value="reunion">Alumni Reunion</option>
                                <option value="networking">Exclusive Networking</option>
                                <option value="other">Other</option>
                            </select>
                            <input type="datetime-local" required
                                className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-on-surface"
                                value={newEvent.date}
                                onChange={e => setNewEvent({ ...newEvent, date: e.target.value })}
                            />
                            <input type="text" placeholder="Location (Physical or Virtual link)" required
                                className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-on-surface-variant/60"
                                value={newEvent.location}
                                onChange={e => setNewEvent({ ...newEvent, location: e.target.value })}
                            />
                        </div>
                        <textarea placeholder="Comprehensive Description" required
                            className="bg-surface-container px-4 py-3 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-on-surface-variant/60 resize-none" rows="4"
                            value={newEvent.description}
                            onChange={e => setNewEvent({ ...newEvent, description: e.target.value })}
                        />
                        <div className="flex justify-end space-x-4 pt-2">
                            <button type="button" onClick={() => setShowCreateForm(false)} className="px-6 py-2.5 rounded-full font-bold uppercase tracking-wide text-on-surface-variant hover:bg-surface-container transition-all">Cancel</button>
                            <button type="submit" className="px-6 py-2.5 rounded-full font-bold uppercase tracking-wide bg-primary text-white hover:bg-primary-container shadow-sm hover:-translate-y-0.5 transition-all">Submit Details</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {events.map(event => (
                    <div key={event._id} className="bg-surface-container-lowest rounded-3xl overflow-hidden hover:shadow-[0_20px_40px_-4px_rgba(6,21,66,0.08)] transition-all duration-300 ring-1 ring-outline-variant/10 group flex flex-col hover:-translate-y-1">
                        <div className="p-8 flex-1 flex flex-col">
                            <div className="flex justify-between items-start mb-6">
                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${
                                    event.type === 'webinar' ? 'bg-outline-variant/20 text-on-surface' :
                                    event.type === 'reunion' ? 'bg-tertiary-container/30 text-tertiary' :
                                    event.type === 'workshop' ? 'bg-surface-tint/10 text-surface-tint' :
                                    'bg-primary/10 text-primary'
                                }`}>
                                    {event.type}
                                </span>
                                <span className="text-xs font-medium text-on-surface-variant uppercase tracking-widest">
                                    {new Date(event.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                </span>
                            </div>
                            <h3 className="text-2xl font-display font-bold text-on-surface mb-3 tracking-tight group-hover:text-primary transition-colors">{event.title}</h3>
                            <p className="text-on-surface-variant font-medium mb-8 line-clamp-3 leading-relaxed flex-1">{event.description}</p>

                            <div className="space-y-4 text-sm font-medium text-on-surface-variant mb-8 bg-surface-container rounded-2xl p-4">
                                <div className="flex items-center">
                                    <Calendar className="h-4 w-4 mr-3 text-primary" />
                                    {new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                                <div className="flex items-center">
                                    <MapPin className="h-4 w-4 mr-3 text-surface-tint" />
                                    <span className="truncate">{event.location}</span>
                                </div>
                                <div className="flex items-center">
                                    <Users className="h-4 w-4 mr-3 text-tertiary" />
                                    {event.attendees.length} Verified Attendees
                                </div>
                            </div>
                            
                            <div className="mt-auto pt-2">
                            <button
                                onClick={() => handleRSVP(event._id)}
                                disabled={user && event.attendees.includes(user._id || user.id)}
                                className={`w-full flex justify-center items-center px-5 py-3 rounded-xl shadow-sm text-sm font-bold uppercase tracking-wide transition-all ${user && event.attendees.includes(user._id || user.id)
                                        ? 'bg-surface-container text-on-surface-variant cursor-default border border-outline-variant/20'
                                        : 'bg-primary text-white hover:bg-primary-container hover:-translate-y-0.5'
                                    }`}
                            >
                                {user && event.attendees.includes(user._id || user.id) ? (
                                    <>
                                        <Check className="h-4 w-4 mr-2" /> Priority Granted
                                    </>
                                ) : 'Reserve Spot'}
                            </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {events.length === 0 && !loading && (
                <div className="text-center py-20 bg-surface-container-low rounded-3xl mt-8 ring-1 ring-outline-variant/10">
                    <Calendar className="h-12 w-12 mx-auto text-on-surface-variant/30 mb-4" />
                    <h3 className="text-xl font-display font-bold text-on-surface mb-2">No Upcoming Events</h3>
                    <p className="text-on-surface-variant font-medium max-w-md mx-auto">There are no upcoming events at the moment. Please check back later.</p>
                </div>
            )}
        </div>
    );
};

export default Events;
