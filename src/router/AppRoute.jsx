import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';
import  Home  from '../page/home';
import New_arrivals from '../page/new-arrivals';
import Best_sellers from '../page/best_sellers'
import Login from '../page/login'
import Register from '../page/register';


function AppRoute() {
  return (
    <>
    <Routes>
      <Route path="/" element={<MainLayout />}>
      <Route index element={<Home />} />
      <Route path='/new-arrivals' element={<New_arrivals />} />
      <Route path='/best-sellers' element={<Best_sellers />} />      
      <Route path='/login' element={<Login />} />      
      <Route path='/register' element={<Register />} />      
      </Route>
      
    </Routes>
  
    </>
    
  
  );
}

export default AppRoute;
