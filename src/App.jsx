import { useEffect } from 'react';
import './App.css'
import ImageCarousel from './ImageCarousel.jsx'



function App() {

  return (
    <>
      <h1 className="text-center font-bold text-4xl md:text-5xl lg:text-6xl my-8 lg:my-12 text-slate-700 uppercase tracking-wider">Image Carousel</h1>
      <ImageCarousel ></ImageCarousel>
    </>
  )
}

export default App
