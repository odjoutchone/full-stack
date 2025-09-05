
import React from "react";
import './ProductCard.css'

function ProductCard(props){

return(
    <div className="card">
        <img src={props.image} alt={props.name}   />
        <h4>{props.name}</h4>
        <p>${props.price}</p>
        <button onClick={props.onAddToCart}>Add to Cart</button>
     </div>
);

}

export default ProductCard
