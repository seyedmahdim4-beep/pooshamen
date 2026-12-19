import React from 'react'

function SmallBtn({children , className=""}) {
  return (
    <button className={`flex items-center justify-center h-14.5 p-2 font-primary leading-[30px] cursor-pointer ${className}  `} >{children}</button>
  )
}

export default SmallBtn