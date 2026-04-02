import { useEffect } from 'react';
import './App.css'
import ImageCarousel from './ImageCarousel.jsx'
import useViewport from './utils/useViewport.jsx'


function App() {
  const { width } = useViewport();
  function findNoOfImgsToShow(width) {
    if (width < 600) return 1;
    else if (width >= 600 && width <= 1000) return 2;
    return 3;
  }
  const noOfImgsToShow = findNoOfImgsToShow(width);
  useEffect(() => {
    console.log("viewport width: ", width);
  }, [width])


  return (
    <>
      <h1 className="text-center font-bold text-4xl md:text-5xl lg:text-6xl my-8 lg:my-12 text-slate-700 uppercase tracking-wider">Image Carousel</h1>
      <ImageCarousel noOfImgsToShow={noOfImgsToShow} ></ImageCarousel>
    </>
  )
}

export default App
