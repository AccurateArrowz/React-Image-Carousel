import React from 'react'


export default function Image({url}: {url: string}) {
  return (
    <img 
    className='w-[300px]'
    src={url || '/fallback.jpg'} alt="" />
  )
}
