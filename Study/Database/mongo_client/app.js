//const express = require('express');
//const {MongoClient} = require('mongodb');

//const app= express();
//const port = 3000;

//const mongoURL = 'mongodb://localhost:27017'; //Mongo LOCAL URL

 //connect to mongoDB

//MongoClient.connect(mongoURL)

//.then(client => {
     //console.log('Connected to Mongodb success')

     //const db = client.db('Sylvester');  //Creates or selects a database named 

    // app.listen(port,()=>{
      // console.log(` Backend Server ruuning on http://localhost:${port} `);
    // });
 //})

 //.catch(error=>console.error('MongoDB connection failed',error))

 //Modify the code to do operation


const express = require('express');
const {MongoClient} = require('mongodb');

const app= express();
const port = 3000;

const mongoURL = 'mongodb://localhost:27017'; //Mongo LOCAL URL

//Middleware to parse JSON request
app.use(express.json())

//connect to mongoDB

MongoClient.connect(mongoURL)

.then(client => {
    console.log('Connected to Mongodb success')

    const db = client.db('Sylvester');  //Creates or selects a database named 
    const studentCollection = db.collection('students');  //creates or select the collection


    //Insert Student data(POST Request)
    app.post('/addStudent', async(req,res)=>{
          const student  = req.body;  //Get data data from request body

          try{
            
            const result = await studentCollection.insertOne(student)
              res.status(201).json( {message:'Student added sucessfully ' , studentID: result.insertedId });
          }catch(error){
             res.status(500).json({message:'Error adding the data',error})
          }
    })


    app.listen(port,()=>{
        console.log(` Backend Server ruuning on http://localhost:${port} `);
    });
})

.catch(error=>console.error('MongoDB connection failed',error))


 