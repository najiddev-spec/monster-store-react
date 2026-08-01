import React from 'react'

function AccentButton({txt, className=""}) {
  return (
    <button className={`cursor-pointer px-8 py-2 border border-black hover:translate-y-[-1em] hover:shadow-[0px_10px_#30AA49] duration-300 ${className}`}>{txt}</button>
  )
}

export default AccentButton