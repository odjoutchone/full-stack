// Example 1
 //import React, { useState } from "react";

 //function App(){
 
   //const [text,setText] = useState("")

   //function handleClick(){
     alert('YOU CLICKED ME')
   //}

   //function handlechange(e){
        //  setText(e.target.value)
  // }


   //return(
    // <div>
    // <button onClick={handleClick}>Click me</button>
    // <input type="text"  onChange={handlechange} placeholder="type something" />
    // <p>you typed: {text} </p>
    // </div>
  // )
// }

// export default App


//Example 2- Feedback Form PopUp
import React,{useState} from "react";
import './App.css';

function App(){ 
  const [rating,setRating] = useState(0);
  const [hover,setHover] = useState(null)
  const [feedback,setFeedback] = useState('')
  const [submitted,setSubmitted]= useState(false)

  const handleRatingClick = (value)=>{
    setRating(value)
  };
const handleSubmit = (e)=>{
  e.preventDefault();
   setSubmitted(true);
}
  return(
    <div className="app">
      <h1>Rate Our Delivery</h1>
      {!submitted ? (
        <form   onSubmit={handleSubmit}    className="feedback-box">
          <div className="starts">
            {[1,2,3,4,5].map((star)=>(
              <span
              key={star}
              onClick={()=> handleRatingClick(star)}
              onMouseEnter={()=> setHover(star)}
              onMouseLeave={()=>setHover(null)}

              style={{
                cursor:"pointer",
                color: (hover || rating ) >= star ? 'gold':'gray',
                fontSize:'30px'
              }}
              > ☆
              </span>
            ))}
          </div>
          <textarea 
          placeholder="Write your feedback here..."
          value={feedback}
          onChange={(e)=> setFeedback(e.target.value)}
          ></textarea>
          <button type="submit">Submit Feedback</button>
        </form>
      ):(
        <div className="thankyou-box">
          <h2>Thank You</h2>
          <p>You rated us {rating} star(s)</p>
          <p>Your feedback : "{feedback}"</p>
          </div>
      )}
    </div>
  )

}
export default App;


