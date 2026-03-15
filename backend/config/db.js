const mongoose = require('mongoose');


const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/celebrateeasy');
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log("URI:", process.env.MONGODB_URI);
  } catch (error) {
    console.error(`❌ MongoDB Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
