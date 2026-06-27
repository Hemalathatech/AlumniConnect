const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
require('dotenv').config({ path: './.env' });
const User = require('./models/User');

async function testUpdate() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/alumni_platform');
        
        // Create a dummy user
        const dummyUser = new User({
            name: 'Test Student',
            email: 'teststudent2@example.com',
            password: 'password123',
            role: 'student'
        });
        await dummyUser.save();
        
        const dataToSubmit = {
            name: 'Test Student Updated',
            department: 'CS',
            degree: 'B.Tech',
            major: 'AI',
            currentCompany: '',
            currentRole: '',
            bio: 'Test bio',
            location: 'Test location',
            linkedinProfile: '',
            profilePicture: '',
            skills: ['React', 'Node'],
            interests: ['AI', 'ML']
        };
        
        const allowedUpdates = [
            'name', 'department',
            'graduationYear', 'degree', 'major',
            'currentCompany', 'currentRole', 'skills', 'interests', 'bio', 'location', 'linkedinProfile', 'profilePicture'
        ];

        const updates = Object.keys(dataToSubmit);
        const invalidFields = updates.filter(update => !allowedUpdates.includes(update));
        
        if (invalidFields.length > 0) {
            console.log("Invalid fields:", invalidFields);
            process.exit(1);
        }
        
        const user = await User.findById(dummyUser._id);
        updates.forEach(update => user[update] = dataToSubmit[update]);
        
        try {
            await user.save();
            console.log("SUCCESS: Profile updated and saved to DB");
        } catch (err) {
            console.log("VALIDATION ERROR DURING SAVE:", err.message);
        }
        
        await User.deleteOne({ _id: dummyUser._id });
        process.exit(0);
    } catch (err) {
        console.error("TEST FAILED:", err.message);
        process.exit(1);
    }
}
testUpdate();
