import React from "react";
import './fruit.css'

//Every Compoment:it is made of one function
//A block of code

function Fruit(){   //js function
    return(
        <div className="fruit-container">
            <h1 className="fruit-title">Apple</h1>
            <p className="xyz">This is my fav fruit</p>
        </div>
    );
}

export default Fruit;

