import React from "react";

function Greeting(){

       const hour = new Date().getHours();
       const greetingMessage = hour < 12 ? "Good Morning!" : hour < 18 ? "Good AfterNoon" : "Good Evening"


  return(
    <div>
      <h1 style={{textAlign:'center',color:'blue'} }>Hi everyone</h1>
      <h1 style={{backgroundColor:'bisque'}}>{greetingMessage}</h1>
      <p>Welcome to our Online store</p>
    </div>
  );
}

function App(){
  return(
    <div>
      <Greeting />
    </div>
  )
}

export default App;