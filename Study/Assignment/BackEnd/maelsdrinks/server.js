const express = require('express')
const axios = require('axios')
const app = express()
const PORT = 3300;

const MEAL_API =  'https://www.themealdb.com/api/json/v1/1/random.php'
const COCKTAIL_API = 'https://www.thecocktaildb.com/api/json/v1/1/random.php'

//Show Random meal and cocktail
 
app.get('/meal-vs-cocktail',async (req,res)=>{
 
    try{
    
        const mealReponse = await axios.get(MEAL_API)

        const cocktailReponse =  await axios.get(COCKTAIL_API)

        res.send(
            `
            <h1>meal cocktail</h1>
            <img src="${mealReponse.data.meals[0].strMealThumb}" alt="Meal" style="width:300px height:300px">
            <img src="${cocktailReponse.data.drinks[0].strDrinkThumb}" alt="Cocktail" style="width:300px height:300px">
            <br>
            <button onClick = "window.location.reload()">Reset</button>
            `
        );
               
    }catch(error){
        res.status(500).send('Error Loading Images')
    }

})

app.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`)
})
