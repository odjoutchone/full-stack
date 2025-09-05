import React ,{useContext} from "react";
import { ThemeContext } from "./ThemeContext";

const App = ()=>{

     //1. Get the theme and toggleTheme  from from ThemeContext
     const {theme,toggleTheme} = useContext(ThemeContext)

  return(
    <div style={ {
      background: theme === "light" ? "#fff" : "#333",
      color: theme === "light" ? "#000" : "#fff",
      height:"100vh",
      display:"flex",
      flexDirection:"column",
      alignItems:"center",
      justifyContent:"center"
    }}>
      <h1>{theme === "light" ? "Light Mode" : "Dark Mode"}</h1>
      <button onClick={ toggleTheme }>Toggle Theme</button>
    </div>
  )
}

export default App;