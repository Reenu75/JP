import React from 'react';
import ReactDOM from 'react-dom/client';
// 1
import {BrowserRouter,Routes,Route}  from 'react-router-dom'
// 3
import Home from './Component/Home';
import About from './Component/About';
import Product from './Component/Product'
// import App from './App';
import Signup from './Component/Signup';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
   {/* 2 */}
   <BrowserRouter>
     <Routes>
          {/* <Route path="/" element={<App/>}></Route> */}
          <Route path='/' element={<Home/>}></Route>
          <Route path='/about' element={<About/>}></Route>
          <Route path='/product' element={<Product/>}></Route>
          <Route path='/signup' element={<Signup/>}></Route>

     </Routes>
   </BrowserRouter>
  </>
);

// hello welcome to all
/*
*/



