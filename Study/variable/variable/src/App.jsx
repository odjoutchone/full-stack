 import React,{useState} from "react";
import './App.css'

 function App(){

   const patientName = "John";
   const [temperature , setTemperature] = useState(98);

   let feverStatus = "Normal"; 
  if(temperature >= 100.4){
    feverStatus = "Fever Detected"
  }

   //simluate check(add randome Temp)
  const checkTemperature = () =>{
    const newTemp = (97 + Math.random() * 4).toFixed(1);
     setTemperature(parseFloat(newTemp))
   }


   return(
     <div className="container">
       <h1>Health Monitor</h1>
       <p><strong>Patient:</strong> {patientName}  </p>
       <p><strong>Temperature:</strong> {temperature} </p>
       <p className={`status ${feverStatus === 'Fever Detected' ? 'high' : 'normal'}`}>
         <strong>Status:</strong> {feverStatus}
       </p>
       <button onClick={checkTemperature}>Check Temperature</button>
     </div>
   )
 }
 export default App;



