const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const testSignup = async () => {
  console.log('🔧 Testing Signup Functionality...\n');

  console.log('1. Environment Check:');
  console.log('   MONGO_URI:', process.env.MONGO_URI ? '✅' : '❌');
  console.log('   JWT_SECRET:', process.env.JWT_SECRET ? '✅' : '❌');

  try {
    console.log('\n2. Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('   ✅ Connected');

    const User = require('./models/User');
    
    console.log('\n3. Testing User Creation...');
    const testEmail = 'test' + Date.now() + '@test.com';
    const hashedPassword = await bcrypt.hash('test123', 10);
    
    const user = await User.create({
      name: 'Test User',
      email: testEmail,
      mobileNumber: '9999999999',
      password: hashedPassword,
      role: 'User'
    });

    console.log('   ✅ User created:', user._id);
    
    await User.deleteOne({ _id: user._id });
    console.log('   ✅ Cleanup done');

    await mongoose.disconnect();
    console.log('\n🎉 Signup is working! Check frontend/backend logs for errors.');

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    
    if (error.message.includes('ECONNREFUSED')) {
      console.log('\n💡 MongoDB not running. Start it with: net start MongoDB');
    }
  }
};

testSignup();