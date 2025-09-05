import React ,{useState , useEffect} from "react";
import axios from "axios";

const App = ()=>{

  //1. State to store the city weather data
  const [city,setCity] = useState("New York"); //Default City
  const [weather,setWeather] = useState(null);

  //2. useEffect to fetch weather data when the city chnage
  useEffect(()=>{
 
     const fetchWeather = async ()=>{
       
      try{
        const apiKey='7baedf95c394f45accb45ff5053d8092'
  
        const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)

         setWeather(response.data)

      }catch(error){
          console.error("Error fetching weather data",error)
      }

    }
  fetchWeather()

  },[city])

  return(
    <div>
      <h1>Weather App</h1>
      <input 
      type="text"
      value={city}
      placeholder="Enter city"
      onChange={(e)=> setCity(e.target.value)}
      />

      {weather ? (

        <div>
          <h2>Weather in:{weather.name}</h2>
          <p>Temperature:{weather.main.temp}</p>
          <p>Condition:{weather.weather[0].description}</p>
          </div>

      ):(
        <p>Loading weather data..</p>
      )}


    </div>
  );

};

export default App

