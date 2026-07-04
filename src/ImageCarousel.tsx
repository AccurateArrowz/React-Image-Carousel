import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ImageData } from "./images";
import { imageList as initialImages } from "./images";
import Image from "./Image.tsx";
import useViewport from './utils/useViewport.tsx';

export default function ImageCarousel() {
  const [images, setImages] = useState<ImageData[]>(initialImages);
  const { width } = useViewport();
  const [startIdx, setStartIdx] = useState(0);
   
  function findNoOfImgsToShow(width: number) {
    if (width < 600) return 1;
    else if (width >= 600 && width <= 1000) return 2;
    return 3;
  }

  // const [endIdx, setEndIdx] = useState(noOfImgsToShow - 1);
  const noOfImgsToShow = findNoOfImgsToShow(width);
  const currentImgs = images.slice(startIdx, startIdx+ noOfImgsToShow); //endIdx+1 as the 2nd param is exclusive 
  // const prevNoOfImagesToShowRef = useRef(noOfImgsToShow); //to compare when the no of images to show is changed

  function showNextSculp() {
    if (startIdx + noOfImgsToShow === images.length) {
      console.log("at end of images array");
      // console.log(sculptures);
      setStartIdx(0);

      return;
    }
    // console.log('new start index : ', startIdx + noOfImgsToShow)
    setStartIdx(startIdx + noOfImgsToShow);
  }

  function showPrevSculp() {
    setStartIdx(startIdx - noOfImgsToShow);
  }

  // const sculp = sculptures[idx];
  const arrowButtonBaseStyles = `p-2 rounded-full top-1/2 
            cursor-pointer
            bg-blue-600 hover:bg-blue-700 text-black transition-colors
            disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-400`;
  // console.log()

  useEffect(()=> {
    console.log('images to show')
    for(const img of currentImgs){
      console.log(img.url)
    }
  }, [startIdx])

  return (
    <div className="flex imgsWrapper h-[200px] relative border border-amber-500 justify-center ">
      {currentImgs.map((img) => (
        <Image key={img.url} url={img.url}></Image>
      ))}
  {/* showPrev and showNext buttons */}
      <button
        className={`${arrowButtonBaseStyles} absolute  top-1/2 left-0 -translate-x-1/2 -translate-y-1/2`}
        onClick={showPrevSculp}
        disabled={startIdx === 0 ? true : false}
      >
        <ArrowLeft></ArrowLeft>
      </button>
      <button
        className={`${arrowButtonBaseStyles}  absolute  top-1/2 right-0 translate-x-1/2 -translate-y-1/2 `}
        onClick={showNextSculp}
      >
        <ArrowRight></ArrowRight>
      </button>
    </div>
  );
}


