const express = require('express')
const cors = require('cors')

const app= express()
const port = 5000

//Middle ware to parse JSON data
app.use(express.json())
app.use(cors())

app.get('/api/product',(req,res)=>{
    const products = [
        {id:1,name:'Laptop',price:1000},
        {id:2,name:'Phone',price:500},
        {id:2,name:'Headphone',price:300}
    ];
    res.json(products)
});

app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`)
})


