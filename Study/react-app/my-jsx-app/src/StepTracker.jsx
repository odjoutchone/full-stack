import React , {useState} from "react";
import './App.css'

function StepTracker(){

const [steps,setSteps] = useState(0)

const getMessage = ()=>{
    if(steps === 0) return "Start Walking"
     if(steps < 1000) return "warmming up"
      if(steps < 5000) return "keep going"
       if(steps < 10000) return "You are doing great"
       return "Goal Achived"
};

const getBackgroud = ()=>{
    if(steps === 0) return "light yellow"
     if(steps < 1000) return "blue"
      if(steps < 5000) return "red"
       if(steps < 10000) return "green"
       return "Orange"
}

const addSteps = ()=>{
    setSteps(steps + 500);
}

const resetStep = ()=>{
    setSteps(0)
}

    return(
        <div className="tracker-box" style={ {backgroundColor:getBackgroud()}}>
            <h2>Fitness Step Tracker</h2>
    
            <p className="steps"> {steps}  Steps👞</p>
            <p className="message"> {getMessage()}</p>
            <button onClick={addSteps}>Add 500 Steps</button>
            <button onClick={resetStep}> Reset</button>
        </div>
    )

}
export default StepTracker;

