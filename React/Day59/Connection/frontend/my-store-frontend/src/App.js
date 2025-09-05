import React,{useState ,useEffect} from "react";

function App(){

const [products,setProducts] = useState([]);

//Fetch data from backend
useEffect(()=>{
  fetch('http://localhost:5000/api/product')
  .then(response => response.json())
  .then(data=>setProducts(data))
  
},[])

return(
  <div>
    <h1>productList</h1>
    <ul>
       {products.map(product =>(
        <li key={product.id}>
          {product.name}  - ${product.price}
        </li>
       ))}
    </ul>
  </div>
);


}

export default App