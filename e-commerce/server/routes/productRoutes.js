const express = require('express')
const router = express.Router();  //Connection between 2 Files
const Product = require('../models/Product')



//GET all Product
router.get('/',async (req,res)=>{
      
    try{
         const products = await Product.find()
         res.json(products)

    }catch(error){
        res.status(500).json({error:'Server Error'})
    }

})



//Add Product Manually via POST (Optional)
router.post('/',async(req,res)=>{
    try{
    const newProduct = new Product(req.body)
    const saved   = await  newProduct.save()
    res.json(saved)

    }
    catch(err){
        res.status(400).json({error:'Error Adding Product'})
    }
})

module.exports = router