const express = require('express');
const User = require('../models/User');
const Job = require('../models/Job');
const MentorshipRequest = require('../models/MentorshipRequest');
const Donation = require('../models/Donation');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth.middleware');

const router = express.Router();

// ✅ REGISTER API
router.post('/register', async (req, res, next) => {
  try {
    const {
      name,
      email,
      password,
      role,
      department
    } = req.body;

    // 1️⃣ Validate required fields
    if (!name || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be filled'
      });
    }

    // 🔒 Security Check: Validate role
    if (!['student', 'alumni', 'admin'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role.'
      });
    }

    // 2️⃣ Check if email already exists
    const existingUser = await User.findOne({ email });

    // logic for claiming alumni account
    if (existingUser) {
      if (existingUser.role === 'alumni' && !existingUser.isRegistered) {
        // Claim the account
        existingUser.name = name;
        existingUser.password = password;
        existingUser.department = department;
        existingUser.isRegistered = true;

        await existingUser.save(); // Should trigger password hash

        return res.status(201).json({
          success: true,
          message: 'Alumni account claimed and registered successfully'
        });
      }

      return res.status(400).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // 3️⃣ Create new user
    const newUser = new User({
      name,
      email,
      password,
      role,
      department,
      isRegistered: true // Default true for new manual registrations
    });

    // 4️⃣ Save user to DB
    await newUser.save();

    // 5️⃣ Success response
    res.status(201).json({
      success: true,
      message: 'User registered successfully'
    });

  } catch (error) {
    next(error); // ✅ centralized error handling
  }
});

// ✅ LOGIN API
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Check fields
    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required'
      });
    }

    // 2️⃣ Check user exists
    let user = await User.findOne({ email });

    // 🤖 AUTO-ADMIN CREATION: If admin logs in for the first time and does not exist
    if (!user && email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
      console.log('🤖 Creating default admin...');
      user = new User({
        name: 'System Admin',
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
        role: 'admin',
        isRegistered: true
      });
      await user.save();
    }

    if (!user) {
      return res.status(400).json({
        message: 'Invalid email or password'
      });
    }

    // Check if alumni is registered
    if (user.role === 'alumni' && user.isRegistered === false) {
      return res.status(403).json({
        message: 'Please register to activate your alumni account'
      });
    }

    // 3️⃣ Compare password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({
        message: 'Invalid email or password'
      });
    }

    // 4️⃣ Create JWT token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // 5️⃣ Send response
    const userResponse = user.toObject();
    delete userResponse.password;
    userResponse.id = userResponse._id; // Maintain compatibility

    res.status(200).json({
      message: 'Login successful',
      token,
      user: userResponse
    });

  } catch (error) {
    next(error); // ✅ centralized error handling
  }
});

// 🔒 PROTECTED TEST ROUTE
router.get('/me', auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (error) {
    next(error);
  }
});

// ✅ UPDATE PROFILE API
router.put('/profile', auth, async (req, res, next) => {
  try {
    const allowedUpdates = [
      'name', 'department',
      'graduationYear', 'degree', 'major',
      'currentCompany', 'currentRole', 'skills', 'interests', 'bio', 'location', 'linkedinProfile', 'profilePicture'
    ];

    const updates = Object.keys(req.body);

    // 🔒 Security Check: Prevent role escalation
    if (updates.includes('role')) {
      return res.status(400).json({ message: 'Role updates are not allowed via this endpoint.' });
    }

    const invalidFields = updates.filter(update => !allowedUpdates.includes(update));

    if (invalidFields.length > 0) {
      return res.status(400).json({ message: `Invalid updates: ${invalidFields.join(', ')}` });
    }

    const user = await User.findById(req.user._id);

    updates.forEach(update => user[update] = req.body[update]);
    await user.save();

    res.json({
      message: 'Profile updated successfully',
      user
    });
  } catch (error) {
    next(error);
  }
});

// ✅ GET ALL ALUMNI (Public) — returns all alumni including dataset (isRegistered: false)
router.get('/alumni', async (req, res, next) => {
  try {
    const alumni = await User.find({ role: 'alumni' })
      .select('name email department graduationYear currentCompany currentRole location linkedinProfile profilePicture isRegistered')
      .sort({ isRegistered: -1, name: 1 }); // Registered alumni first, then alphabetical

    console.log(`[Backend] Found ${alumni.length} alumni.`);
    res.json(alumni);
  } catch (error) {
    console.error(`[Backend Error] Fetching alumni failed:`, error);
    next(error);
  }
});

// ✅ GET SINGLE USER PROFILE (Public for authenticated users in the ecosystem)
router.get('/user/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, user });
  } catch (error) {
    console.error(`[Backend Error] Fetching user profile failed:`, error);
    next(error);
  }
});

// ✅ GET USER STATS (Protected)
router.get('/stats', auth, async (req, res, next) => {
  try {
    const userId = req.user._id;
    const role = req.user.role;
    let stats = {};

    if (role === 'alumni') {
      // 1. Students Mentored (Accepted requests)
      const mentorsCount = await MentorshipRequest.countDocuments({
        alumni: userId,
        status: 'accepted'
      });

      // 2. Jobs Posted
      const jobsCount = await Job.countDocuments({
        poster: userId
      });

      // 3. Total Donations
      const donations = await Donation.find({
        donor: userId,
        status: 'completed'
      });
      const totalDonations = donations.reduce((sum, d) => sum + d.amount, 0);

      stats = {
        studentsMentored: mentorsCount,
        jobsPosted: jobsCount,
        totalDonations: totalDonations
      };
    } else if (role === 'student') {
      // 1. Mentors (Accepted requests)
      const mentorsCount = await MentorshipRequest.countDocuments({
        student: userId,
        status: 'accepted'
      });

      // 2. Applications sent (if tracked) - for now just mentors
      stats = {
        mentorsCount: mentorsCount
      };
    }

    res.json(stats);
  } catch (error) {
    console.error('Stats Error:', error);
    next(error);
  }
});
// ✅ MOCK FORGOT PASSWORD API
router.post('/forgot-password', async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'No account found with that email address.' });
    }
    
    // In a real application, you would generate a token and send an email here.
    // We mock the response to simulate email sent.
    res.status(200).json({ 
      success: true, 
      message: 'Password reset link sent to your email.' 
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
