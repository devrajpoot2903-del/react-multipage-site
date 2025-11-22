
import { useNavigate } from "react-router-dom";
import React from "react";
import { Routes, Route, href } from "react-router-dom";
import About from "./pages/About";
 import Product from  "./pages/Product"
 import Contact from  "./pages/Contact"
 import Home      from  "./pages/Home"
import Header from "./components/Header";


const App = () => {
  
   const navigate = useNavigate();
  
  return (
   
    <div>

    <Header />
   
   <Routes>
      <Route path="/about" element={<About />} />
      < Route  path="/product"  element={ <Product/>}    />
      <Route  path="/contact"  element={ < Contact  /> } />
      <Route  path="/h"  element={ < Home  /> } />

    </Routes>
   
           <button className='but'   onClick={()=>{
             navigate("/h"); 
           }}>Next</button>
          <Contact />

    </div>


       


     
       

 
   



  );
};

export default App;
