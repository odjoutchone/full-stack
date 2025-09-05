const express = require('express'); 
const connectDB = require('./config/db'); 
const userRoutes = require('./routes/userRoutes'); 
require('dotenv').config(); 
const app = express(); 
connectDB(); 
app.use(express.json()); 
app.use('/api/users', userRoutes); 
app.listen(5000, () => console.log('Server running on port 5000')); 