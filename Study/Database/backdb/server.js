const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const bodyParser = require('body-parser')

const app = express()
const PORT = 3000;

//Middleware set up
app.use(bodyParser.json())
app.use(cors())

//Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/myDatabase')

const db = mongoose.connection
db.on('eror',console.error.bind(console,'Connection error:'))
db.once('open',()=>{
    console.log('Connected to MongoDB')
})

//Schema and Model
const DataSchema  = new mongoose.Schema({
        name:String,
        email:String,
});

//Model- collection and help us to the operarion
const Data =  mongoose.model('Data',DataSchema)

//API ROUTE TO SAVE THE DATA

app.post('/saveData',async(req,res)=>{
    const {name,email} = req.body;
  
      try{
        const newData = new Data({name , email});
        await newData.save()
        res.json( {message:'Data saved succesfully'})

      }catch(eror){
         res.status(500).json(  {error:'Failed to save data'})
      }



});

app.get('/Data',async(req,res)=>{
   const  data  = await  Data.find()
   res.json(data);
});

app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}`);
});