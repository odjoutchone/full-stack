//Import all the modules which you require in your backend
//const http = require('http'); Example for Built In module use directly - not a part of this code

//- Create a simple web server using Express
//
const express = require('express');
const app = express();  //Created a express application

//get- method() : GET ALL THE INFORMATION 
//DEFINE THE URL(PATH) AND RESPONSE
app.get('/',(req,res)=>{
    res.send('Hello Sylvester')
});

//MAKE THE SERVER LISTER TO PORT
app.listen(3000,()=>{
    console.log('server is running ')
});
