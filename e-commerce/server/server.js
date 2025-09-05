const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const userRoutes = require('./routes/userRoutes')
const orderRoutes = require('./routes/orderRoutes')
const stripeRoutes = require('./routes/stripeRoutes')
const Stripe = require('stripe')


//Bridge between Frontend and Backend:
const app= express();
app.use(cors())  // Commuication Granted
app.use(express.json())  //Data Sharing through Json


//Backend and Database:
mongoose.connect('mongodb://localhost:27017/e-commerce-app')

.then(()=>console.log('MongoDB Connected'))
.catch(err=> console.error(err))


//Logic Part 

app.get('/',(req,res)=>{
    res.send('API Running')
});



//Routes:
const productRoutes = require('./routes/productRoutes')
app.use('/api/products'  , productRoutes)
app.use('/api/users',userRoutes)
app.use('/api/orders',orderRoutes)
app.use('/api/stripe',stripeRoutes)

const PORT = 3000; // Address of Backend
app.listen(PORT,()=>console.log('Server Ruuninng At 3000'))
