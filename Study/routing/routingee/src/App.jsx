import React from "react";
import { BrowserRouter,Routes,Route,Link } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Product from "./pages/Products";
import Profile from "./pages/Profile";
import Order from "./pages/Order";
import NotFound from "./pages/NotFound";
import ProfileSettings from "./pages/ProfileSetting";

function App(){
return(
<BrowserRouter>

  <nav>
    <Link to="/">Home</Link>
    <Link to="/products">Products</Link>
    <Link to="/profile">Profile</Link>
    <Link to="/order/456">Order #123</Link>
  </nav>


<Routes>
  <Route path="/" element={<Home />} />
   <Route path="/products" element={<Product />} />


    <Route path="/profile" element={<Profile />}>
    <Route path="setting" element={<ProfileSettings />} />
    </Route>


     <Route path="/order/:orderId" element={<Order />} />

     <Route path="*"  element={<NotFound />}  /> 
</Routes>

</BrowserRouter>
)
}
export default App;

