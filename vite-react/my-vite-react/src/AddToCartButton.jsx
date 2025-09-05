import React from "react";

// Functional component

function AddToCartButton(){

    const handleClick=()=>{
        alert("Item added to cart!")

    }
    //Sructutre(HTML) of AddToCart
    return(
        <div>
            <button onClick={(handleClick)} style={styles.button}>Add me</button>
        </div>
    );

}

//Out of the function, we can add css
const styles = {
    button:{
        padding:'10px',
        backgroundColor:'red',
        color:'#fff',
        border:'none',
        borderRaduis:'5px',
        
        

    }
}
export default AddToCartButton;