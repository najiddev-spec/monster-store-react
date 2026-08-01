import React from 'react'

function Btn({txt, className=""}) {
  return (
    <button className={`cursor-pointer px-4 py-2 border border-black duration-300 ${className}`}>{txt}</button>
  )
}

export default Btn