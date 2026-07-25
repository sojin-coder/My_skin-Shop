import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';


function AppRoute() {
  return (
    <>
    <Routes>
      <Route path="/" element={<MainLayout />}>
       
      </Route>
       {/* <Route path='*' element={<h1> Not fount</h1>} /> */}
     
    </Routes>
   
    
  
    </>
    
  
  );
}

export default AppRoute;
