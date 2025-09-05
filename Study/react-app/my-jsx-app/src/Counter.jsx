import React ,{useState} from "react";
import './App.css' 

function Counter(){

    const [count, setCount] = useState(0)

    const getEmoji = ()=>{
        if(count < 5) return '😊';
        if(count < 10) return '😎';
        if(count < 15) return '🤩';
        return '☠';
    }

    const getBackgroud = ()=>{
         if(count < 5) return '#e3f2fd';
        if(count < 10) return 'Yellow';
        if(count < 15) return 'red';
        return 'blue';
    }


    return(
        <div className="counter-box" style={ {backgroundColor: getBackgroud()}}>
            <h2>React click counter</h2>
            <p className="emoji">{getEmoji()}</p>
            <p className="count">You have Clicked:  {count} times </p>
            <button onClick={()=> setCount(count+1)}>Click me</button>
        </div>
    )
}
export default Counter;

