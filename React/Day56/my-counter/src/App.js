//import React, {Component} from "react";

//class Counter extends Component{
   
       //constructor(props){
         //props:property
        // super(props); //Now you have access to your parent property
         //Varible: State
       // this.state = {count:0}

     // }

      //Method
       //incrementCount = ()=>{
       //  this.setState({count: this.state.count + 1})
      // }
      //render(){
        //return(
             //<div>
            // <h1>Value:{this.state.count}</h1>
            // <button onClick={this.incrementCount}>Increment</button>
           //</div>
        // )
      // }
 //}

 //export default Counter;

 //Functional Component
import React, {useState} from "react";

function Counter(){
 
  const [count,setCount] = useState(0)
  // const [count,setCount] = useState(Inital value of varible)

  return(
    <div>
      <h1>Number: {count}</h1>
      <button onClick={ ()=>setCount(count + 1) }>Increment</button>

    </div>
  )

}

export default Counter;

