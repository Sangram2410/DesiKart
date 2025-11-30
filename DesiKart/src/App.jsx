// App.jsx(hompe page navigation bar)
import React from "react";
import Home from "./HomePage/Home";
import About from "./About";
import Contact from "./Contact";
import Product from "./Product";
import NavBar from "./NavBar"
import LoginPage from './LoginPage'; 
import CartPage from './CartPage'; 
import Footer from './HomePage/Footer.jsx';
import { BrowserRouter, Routes, Route, Link  } from "react-router-dom";
import RegisterPage from "./RegisterPage.jsx";
import OrdersPage from "./OrdersPage.jsx";
import PaymentSuccess from "./PaymentSuccess.jsx";
const App = () => {
  return (
    <BrowserRouter>
    <NavBar/>

    <Routes>
      
    <Route path="/" element={<Home/>}/>
    
    
    <Route path="/about" element={<About/>}/>
    
    
    <Route path="/contact" element={<Contact/>}/>
      
    
    
    <Route path="/product" element={<Product/>}/>


    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />

    <Route path="/cart" element={<CartPage />} />
    <Route path="/orders" element={<OrdersPage />} />
    <Route path="/payment-success" element={<PaymentSuccess />} />

    
    </Routes>  
    
    <Footer/>
    
    </BrowserRouter>
  )
};

export default App;