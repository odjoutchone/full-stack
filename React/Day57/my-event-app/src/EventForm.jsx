import React,{useState} from "react";

const EventForm =()=>{

    //Decalre the state Varible
    const [name,setName] = useState('')
    const [submittedName,setSubmittedName] = useState('')
    const [message,setMessage] = useState('')

    //Handle Form Input Change (onChange)
    const handleInputChange = (event)=>{
           setName(event.target.value)
    }

    //Handle form Submission (onSubmit)
    const handleSubmit = (event)=>{
        event.preventDefault();  //Prevent the page to reload
        setSubmittedName(name);
        setMessage('Form Submitted ')
    };

   // Handle Button Click onClick
   const handleClick = ()=>{
    setMessage('Button Clicked')
   }

   //Handle Mouse enter 
   const handleMouseEnter = ()=>{
    setMessage('Mouse entered the button')
   }

   //Handle Key Down (onKeyDown)
   const handleKeyDown = ()=>{
    setMessage('Key down In input')
   }

   //Handle key UP
   const handleKeyUP = ()=>{
    setMessage('Key Up In input')
   }



    return(
        <div>
            <h1>React Event Example</h1>
            <form onSubmit={handleSubmit}>
                <input 
                type="text"
                value={name}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                onKeyUp={handleKeyUP}
                placeholder="Enter your Name"
                />
                <br /><br />
                <button 
                type="submit"
                onClick={handleClick}
                onMouseEnter={handleMouseEnter}
                >SignIn</button>
            </form>


             {submittedName && <h3>Hello,{submittedName}</h3>}
            <p>{message}</p>
        </div>
    );
};

export default EventForm;

