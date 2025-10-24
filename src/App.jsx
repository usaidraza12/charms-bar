import './App.css'
import LogoAnimation from './loadanimation'
import ProductGrid from './product-section'
import { useState } from 'react';

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  return (
     
        <div>
      {/* Pass selected image to LogoAnimation */}
      <LogoAnimation selectedImage={selectedImage} />

      {/* Pass function to ProductGrid so it can update selected image */}
      <ProductGrid onSelectImage={setSelectedImage} />
      {/* <ProductGrid/> */}
    </div>
   
  )
}

export default App
