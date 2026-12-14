import React from 'react'

function SmallBtn({children , className=""}) {
  return (
    <button className={`w-auto h-[38px] py-1 px-2 font-primary leading-[30px] cursor-pointer ${className}  `} >{children}</button>
  )
}

export default SmallBtn