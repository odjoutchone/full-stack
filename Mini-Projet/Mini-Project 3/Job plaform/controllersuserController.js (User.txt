//controllers/userController.js (User Controller) 
const User = require('../models/User'); 
const bcrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken'); 
require('dotenv').config(); 
exports.registerUser = async (req, res) => { 
const { name, email, password, role } = req.body; 
const hashedPassword = await bcrypt.hash(password, 10); 
const newUser = new User({ name, email, password: hashedPassword, role }); 
await newUser.save(); 
res.json({ message: 'User registered successfully' }); 
}; 
exports.loginUser = async (req, res) => { 
const { email, password } = req.body; 
const user = await User.findOne({ email }); 
if (!user || !(await bcrypt.compare(password, user.password))) { 
return res.status(400).json({ message: 'Invalid credentials' }); 
} 
const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET); 
res.json({ token }); 
};