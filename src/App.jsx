import './App.css'
import ImageCarousel from './ImageCarousel.jsx'
import useViewport from './utils/useViewport.jsx'

function App() {
  const {width: viewportWidth, height} = useViewport();
  console.log('viewport width: ', viewportWidth);


  return (
    <>
     <ImageCarousel viewportWidth={viewportWidth}></ImageCarousel>
    </>
  )
}

export default App
