const express = require('express');
//You are Importing express module in your project

const app = express();

const PORT = 3000;

app.use(express.json())

//1. GET : Fetch all the restraunts
app.get('/restuarants',(req,res)=>{
    res.send('List of all restraunts');
});

//2. Get: Fetch Menu of specific res
app.get('/restuarant/:id' ,(req,res)=>{
    res.send(`Menu of restrurant with ID: ${req.params.id}`)
})


//3.Post: PLace an order
app.post('/order',(req,res)=>{
    res.send(`Order Place Successfully! Order details : ${JSON.stringify(req.body)}`);
});

//4.Put: UPdate an axisting order
app.put('/order/:id',(req,res)=>{
    res.send(`Order with ID : ${req.params.id} UPATE SUCCESFFULYY`)
});

//5 Delete:Cancel the order
app.delete('/order/:id',(req,res)=>{
    res.send(`Order with ID : ${req.params.id} cancel successfully`);
});

//start the server
app.listen(PORT,()=>{
    console.log(`Server ruuning on http://localhost:${PORT}`);
});

