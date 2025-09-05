//config/db.js (MongoDB Connection) 
const mongoose = require('mongoose'); 
require('dotenv').config(); 
MONGO_URI=your_mongodb_connection_string 
JWT_SECRET=your_jwt_secret 
const connectDB = async () => { 
try { 
await mongoose.connect(process.env.MONGO_URI, { 
useNewUrlParser: true, 
useUnifiedTopology: true 
}); 
console.log('MongoDB Connected'); 
} catch (error) { 
console.error(error.message); 
process.exit(1); 
} 
}; 
module.exports = connectDB;