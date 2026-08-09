import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import MainLayout from '../layout/MainLayout';
import  Home  from '../page/home';
import New_arrivals from '../page/new-arrivals';
import Best_sellers from '../page/best_sellers'
import ProductDetail from '../components/ProductDetail';
import Login from '../page/login'
import Register from '../page/register';
import Product_Detail from '../components/Product_Detail';
import UserProfile from '../user/UserProfile';
import Dashboard from '../Admin/Dashboard';
import Admin_login from '../Admin/AdminLogin';
import Product from '../assets/components/Product';
import Promotion from '../assets/components/Promotion';




function AppRoute() {
  return (

    <AuthProvider>
    <Routes>
      <Route path="/" element={<MainLayout />}>
      <Route index element={<Home />} />
      <Route path='/new-arrivals' element={<New_arrivals />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/product-detail/:id" element={<Product_Detail />} />
      <Route path='/best-sellers' element={<Best_sellers />} />    
        <Route path="/product" element={<Product />} />
          <Route path="/promotion" element={<Promotion />} />  
      <Route path='/login' element={<Login />} />      
      <Route path='/admin_login' element={<Admin_login />} />      
      <Route path='/register' element={<Register />} />      
      <Route path='/userProfile' element={<UserProfile />} />   

      </Route>
       <Route path='/dashboard' element={<Dashboard />} />   
      
    </Routes>
  
    </AuthProvider>
    
  
  );
}

export default AppRoute;
