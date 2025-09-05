//server.js (Main Entry File) 
const express = require('express'); 
const cors = require('cors');
const multer = require('multer');
const connectDB = require('./config/db'); 
const userRoutes = require('./routes/userRoutes'); 

// Middleware to allow CORS (Cross-Origin Resource Sharing)
app.use(cors());

// Middleware for handling form data
app.use(express.urlencoded({ extended: true }));
require('dotenv').config(); 
const app = express(); 
connectDB(); 
app.use(express.json()); 
app.use('/api/users', userRoutes); 
app.listen(5000, () => console.log('Server running on port 5000'));