//1.useSate

// import React,{useState} from "react";

// function Counter(){
//   const [count,setCount] = useState(0);

//   return(
//     <div>
//     <h1>You clicked : {count}</h1>
//     <button onClick={()=>setCount(count + 1)}>Click me</button>
//     </div>
    
//   )
// }

// export default Counter;


//2.useEffect
 import React,{useEffect,useState} from "react";
 function Movies(){
   const [movies,setMovies] = useState([])

useEffect(()=>{
   fetch('https://www.omdbapi.com/?s=spiderman&apikey=a6606658')
   //s--> given for seraching mutiple movies for same title
   .then(res=>res.json())
   .then(data=>setMovies(data.Search))
 },[]) //empty array = run once

  return(
     <div>
       <h2>Spiderman collection movies</h2>
       <ul>
         {movies.map(movie => <li key={movie.imdbID}>{movie.Title}</li>)}
       </ul>
     </div>
   )
 }


 export default Movies





//   return(
//     <div>
//       <h2>Spiderman collection movies</h2>
//       <ul>
//         {movies.map(movie => <li key={movie.imdbID}>{movie.Title}</li>)}
//       </ul>
//     </div>
//   )
// }

