import { createContext , useState } from "react";

//1. Create a Theme Context
export  const ThemeContext = createContext()

//2. Create a provider Component

export const ThemeProvider =  ( {children})=>{

   const [theme,setTheme] = useState("light")


   //3. Function to toggle between light and dark them
   const toggleTheme = ()=>{
      setTheme( (prevTheme)=> (prevTheme === "light" ? "dark" : "light")     )
   };

return(
    <ThemeContext.Provider value={{ theme ,  toggleTheme}}>
       {children}
     </ThemeContext.Provider>   
)

 }

