import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';
import Home from '../assets/components/Home';
import New_Arrivals from '../assets/components/New_Arrivals';
import Best_Sellers from '../assets/components/Best_Sellers';
import Product from '../assets/components/Product';
import Promotion from '../assets/components/Promotion';

 function AppRouter() {
  return (
   
      <Routes>
        <Route path="/" element={<MainLayout />}>
          {/* Index route គឺជាទំព័រដំបូង (Home) */}
          <Route index element={<Home />} />
          <Route path="new-arrivals" element={<New_Arrivals />} />
          <Route path="best-sellers" element={<Best_Sellers />} />
          <Route path="product" element={<Product />} />
          <Route path="promotion" element={<Promotion />} />


        </Route>
      </Routes>
 
  );
}

export default AppRouter;


