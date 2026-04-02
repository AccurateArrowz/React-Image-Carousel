import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ImageData } from "./images";
import { imageList as initialImages } from "./images";
import Image from "./Image.tsx";

// const noOfImgs = {
//   'default': 1,
//   '>600': 2,
//   '>1000': 3
// },

type ImageCarouselProps = {
  noOfImgsToShow: number
}

export default function ImageCarousel({ noOfImgsToShow }: ImageCarouselProps) {
  const [images, setImages] = useState<ImageData[]>(initialImages);
  const [startIdx, setStartIdx] = useState(0);
  const [endIdx, setEndIdx] = useState(noOfImgsToShow - 1);
  const currentImgs = images.slice(startIdx, endIdx + 1); //endIdx+1 as the 2nd param is exclusive 
  const prevNoOfImagesToShowRef = useRef(noOfImgsToShow); //to compare when the no of images to show is changed

  function showNextSculp() {
    console.log("from showNextSculp fun, endIdx: ", endIdx);
    console.log(images.length)

    if (endIdx === images.length - 1) {
      console.log("at end of images array");
      // console.log(sculptures);
      setStartIdx(0);
      setEndIdx(noOfImgsToShow - 1);
      return;
    }
    setStartIdx(startIdx + noOfImgsToShow);
    setEndIdx(endIdx + noOfImgsToShow);
  }

  function showPrevSculp() {
    setStartIdx(startIdx - noOfImgsToShow);
    setEndIdx(endIdx - noOfImgsToShow);
  }

  useEffect(() => {
    console.log("noOfImgsToShow was initialized or changed");
    console.log("prevNoOfImagesToShowRef.current: ", prevNoOfImagesToShowRef.current);
    console.log("noOfImgsToShow: ", noOfImgsToShow);
    // console.log('noOfImgsToShow === prevNoOfImagesToShowRef.current - 1: ', noOfImgsToShow === prevNoOfImagesToShowRef.current - 1);
    if (noOfImgsToShow === prevNoOfImagesToShowRef.current - 1) { //if new value is one less than before
      setEndIdx(endIdx - 1);
    }

    else if (noOfImgsToShow === prevNoOfImagesToShowRef.current + 1) { //if new value is one less than before
      if (endIdx === images.length - 1) {
        // console.log(sculptures);
        setStartIdx(0);
        setEndIdx(noOfImgsToShow - 1);
        return;
      }
      setEndIdx(endIdx + 1);
    }
    prevNoOfImagesToShowRef.current = noOfImgsToShow; //update it to store latest noOfimg to compare against next change 
  }, [noOfImgsToShow]);

  // const sculp = sculptures[idx];
  const arrowButtonBaseStyles = `p-2 rounded-full top-1/2 
            cursor-pointer
            bg-blue-600 hover:bg-blue-700 text-black transition-colors
            disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-400`;
  // console.log()

  return (
    <div className="flex imgsWrapper h-[200px] relative border border-amber-500 justify-center ">
      {currentImgs.map((img) => (
        <Image key={img.url} url={img.url}></Image>
      ))}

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
