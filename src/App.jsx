import React from 'react'
import AppRouter from './router/AppRouter'
import { CartProvider } from './assets/components/Context' 
import './App.css'


function App() {
  return (
    <CartProvider>
      <div className="App">
        <AppRouter />
      </div>
    </CartProvider>
  )
}

export default App;




