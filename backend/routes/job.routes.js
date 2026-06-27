const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const User = require('../models/User');
const Notification = require('../models/Notification');
const auth = require('../middleware/auth.middleware');

// Get all jobs
router.get('/', async (req, res) => {
    try {
        const { jobType } = req.query;
        let query = {};
        if (jobType && (jobType === 'govt' || jobType === 'private')) {
            query.jobType = jobType;
        }

        const jobs = await Job.find(query)
            .populate('poster', 'name')
            .sort({ createdAt: -1 });
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// Create a job posting
router.post('/', auth, async (req, res) => {
    try {
        const newJob = new Job({
            ...req.body,
            poster: req.user._id
        });
        const job = await newJob.save();

        // Notify all students about the new job
        const users = await User.find({ role: 'student', _id: { $ne: req.user._id } });
        const notifications = users.map(u => ({
            recipient: u._id,
            type: 'job',
            message: `New job opportunity added: ${job.title} at ${job.company}`,
            relatedId: job._id
        }));
        if (notifications.length > 0) {
            await Notification.insertMany(notifications);
        }

        res.json(job);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
