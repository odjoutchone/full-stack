
import React,{useState} from "react";
import ProductCard from "./ProductCard";
import './App.css';

function App(){
  
  const [CartCount , setCartCount] = useState(0);
  const  [searchText , setSearchText] = useState("")

  const products = [
     {id:1, name:"Nike Shoes",price:300,image:"https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG5pa2UlMjBzaG9lc3xlbnwwfHwwfHx8MA%3D%3D"},
     {id:2, name:"Adidas cap",price:50,image:"https://images.unsplash.com/photo-1618054332169-c952b9446259?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGFkaWRhcyUyMGNhcHxlbnwwfHwwfHx8MA%3D%3D"},
     {id:3, name:"Puma T-Shirt",price:199,image:"https://images.unsplash.com/photo-1629753897877-522619845842?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHB1bWF8ZW58MHx8MHx8fDA%3D"},
     {id:4, name:"T-Shirt",price:19,image:"https://images.unsplash.com/photo-1629753897877-522619845842?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHB1bWF8ZW58MHx8MHx8fDA%3D"},
  ];

  const addToCart = ()=>{
          setCartCount(CartCount + 1)
  }

  //Filter products on search text
  const filteredProducts = products.filter(product=>
     product.name.toLowerCase().includes(searchText.toLowerCase())
   );


   return(
    <div className="container">
        <h1>My Shop</h1>
        <h3>Cart:{CartCount} items</h3>


        <input
         type="text"
         placeholder="search products...."
         value={searchText}
         onChange={(e)=> setSearchText(e.target.value)}
         className="search-input"
        />


      <div className="product-list">
      {filteredProducts.length > 0 ? (
      filteredProducts.map(product => (
        <ProductCard 
        key={product.id}
        name={product.name}
        price={product.price}
        image={product.image}
        onAddToCart={addToCart}
        />
      ))
    ): (
      <p>No prdoucts found</p>
    )}
      </div>
    </div>
)
}

export default App;

