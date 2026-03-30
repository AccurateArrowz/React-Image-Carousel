import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Sculpture } from "./sculptures";
import { sculptureList as initialSculp } from "./sculptures";
import Image from "./Image.tsx";
import useViewport from "./utils/useViewport";

// const noOfImgs = {
//   'default': 1,
//   '>600': 2,
//   '>1000': 3
// }

export default function ImageCarousel() {
  const { width: viewportWidth } = useViewport();
  const [sculptures, setSculptures] = useState<Sculpture[]>(initialSculp);
  console.log("viewport width: ", viewportWidth);


  function findNoOfImgsToShow(width: number) {
    if (width < 600) return 1;
    else if (width > 600 && width <= 1000) return 2;
    return 3;
  }
  const noOfImgsToShow = findNoOfImgsToShow(viewportWidth);
  console.log("noOfImgsToShow: ", noOfImgsToShow);
  const [startIdx, setStartIdx] = useState(0);
  const [endIdx, setEndIdx] = useState(noOfImgsToShow-1);
  const currentImgs = sculptures.slice(startIdx, endIdx+1); //endIdx+1 as the 2nd param is exclusive 
  

  function showNextSculp() {
      console.log("from showNextSculp fun, endIdx: ", endIdx);
      console.log(sculptures.length)

    if (endIdx === sculptures.length - 1) {
      console.log("at end of scultpures array");
      // console.log(sculptures);
      setStartIdx(0);
      setEndIdx(noOfImgsToShow- 1);
      return;
    }
    setStartIdx(startIdx + noOfImgsToShow);
    setEndIdx(endIdx + noOfImgsToShow);
  }
  function showPrevSculp() {
    setStartIdx(startIdx - noOfImgsToShow);
    setEndIdx(endIdx - noOfImgsToShow);
  }
  // const sculp = sculptures[idx];
  const arrowButtonBaseStyles = `p-2 rounded-full top-1/2 
            cursor-pointer
            bg-blue-600 hover:bg-blue-700 text-black transition-colors
            disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-400`;
  // console.log()

  return (
    <div className="flex imgsWrapper min-h-28 relative border border-amber-500 ">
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
