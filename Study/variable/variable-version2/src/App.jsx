

import React , {useState}from "react";
import './App.css'

function App(){

 //Step 1: Array of Object 
 const [patients,setPatients] = useState([
  {id:1,name:"John",temperature:98},
  {id:2,name:"Mike",temperature:99},
  {id:3,name:"Abcd",temperature:97.5}
 ])


 //Step 2:
 const updateTemperature = (id) =>{
     const newPatients = patients.map((patient)=>{
       if(patient.id === id){
        const newTemp = (97 + Math.random() * 4).toFixed(1); //random number from 97 - 101
        return {...patient,temperature:parseFloat(newTemp)}
       }
   return patient;

     });
         setPatients(newPatients)
 }

  return(
    <div className="container">
      <h1>Health Monitor</h1>
       
       {patients.map((patient)=>{
        let feverStatus = "Normal"

        if(patient.temperature >= 100.4){
          feverStatus = "Fever Detected"
        }


     return(
         <div key={patient.id} className="patient-card">
          <h3>{patient.name}</h3>
          <p><strong>Temperature:</strong> {patient.temperature}</p>
          <p className= {`status ${feverStatus === 'Fever Detected' ? 'high': 'normal'}`}>
            {feverStatus}
          </p>
          <button onClick={ ()=> updateTemperature(patient.id)}>Check Again</button>
         </div>
     );
     
       })}
    </div>
  );
}
export default App;
