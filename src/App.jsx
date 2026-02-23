import { useState } from 'react'
import Navbar  from './components/layouts/navbar' 
import Hero from './components/sections/Hero'
import ProductCard from './components/products/ProductCard';

function App() {

  return (
    <>
      <Navbar brand="DevMarket" />
      <Hero 
      tittle="Aprendiendo react"
      subtitle="Web moderna con props"
      
      />
      <ProductCard name="Producto 1" price="$10"
       />
        <ProductCard name="Producto 2" price="$20"  />

    </>

  );
}

export default App
