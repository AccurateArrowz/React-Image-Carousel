import React from 'react'


export default function Image({url}: {url: string}) {
  return (
    <img 
    className='w-[300px] h-[200px] object-cover'
    src={url || '/fallback.jpg'} alt="" />
  )
}
