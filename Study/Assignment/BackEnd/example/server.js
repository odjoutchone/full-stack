const express = require('express')
const axios = require('axios')
const app = express()
const PORT = 3300;

const CHUCKNORRIS_API =  'https://api.chucknorris.io/jokes/random'
const POKE_API = 'https://pokeapi.co/api/v2/pokemon/'

//Show Random chucknorris and poke
 
app.get('/chucknorris-vs-poke',async (req,res)=>{
 
    try{
    
        const chucknorrisReponse = await axios.get(CHUCKNORRIS_API)

        const pokeReponse =  await axios.get(POKE_API)

        

        res.send(
            `
            <h1>chucknorris poke</h1>
            <img src="${chucknorrisReponse.data.icon_url}" alt="chucknorris" style="width:300px height:300px">
            
           // const results= [{name:"", url:""},.....,{name:"", url:""}]
           // assume that the images appear in the body
               
           //for (let i = 0; i < images.length; i++) {
            //const img = document.createElement('img');
            //img.src = images[i];
            //container.appendChild(img);
            
            //<img src="${pokeReponse.data.results[i].url}" alt="Poke" style="width:300px height:300px">
            }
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
