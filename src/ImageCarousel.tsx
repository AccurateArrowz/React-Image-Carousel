import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Sculpture } from "./sculptures";
import { sculptureList as initialSculp } from "./sculptures";

export default function ImageCarousel({viewportWidth}) {
  const [sculptures, setSculptures] = useState<Sculpture[]>(initialSculp);
  const [idx, setIdx] = useState(0);
  const [showDesc, setShowDesc] = useState(false);
  // const [viewportWidth, setViewportWidth] = useState(); 

  function showNextSculp() {
    if (idx == sculptures.length - 1) {
      setIdx(0);
      return;
    }
    setIdx((idx) => idx + 1);
  }
  function showPrevSculp(){
    // console.log('show prev sculp called')
    if(idx === 0) setIdx(sculptures.length-1);
    else setIdx(idx-1);
  }
  function changeVisibility() {
    setShowDesc((showDesc) => !showDesc);
  }
  useEffect(()=> {
    
  }, [])
  const sculp = sculptures[idx];
  const arrowButtonBaseStyles = `p-2 rounded-full bg-white/70 hover:bg-pink-100 transition-colors top-1/2 `
  // console.log() 

  return (
    <div className="my-24 mx-auto w-1/2 flex flex-col items-center gap-2 border border-amber-700  ">
      <span>{`${idx + 1} / ${sculptures.length}`}</span>
      <h2>{sculp.name}</h2>
      <div className="imgWrapper relative">
        <img src={sculp.url} alt="" />
        <button
          className=" absolute p-2 rounded-full bg-white/70 hover:bg-pink-100 transition-colors top-1/2 left-0 -translate-x-1/2 -translate-y-1/2"
          onClick={showPrevSculp}
        >
          <ArrowLeft></ArrowLeft>
        </button>
        <button
         className={`${arrowButtonBaseStyles}  absolute  top-1/2 right-0 translate-x-1/2 -translate-y-1/2 `}
         onClick={showNextSculp}
         > 
         
          <ArrowRight ></ArrowRight>
        </button>
      </div>
      <button onClick={changeVisibility} className="block !bg-pink-300  ">
        {showDesc ? "Hide Description" : "Show Description"}{" "}
      </button>
      <div>{showDesc ? sculp.description : null}</div>
    </div>
  );
}


