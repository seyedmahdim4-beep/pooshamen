import React from 'react'

function SmallBtn({children , className=""}) {
  return (
    <button className={` h-7 lg:h-[38px] p-2 font-primary leading-[30px] cursor-pointer ${className}  `} >{children}</button>
  )
}

export default SmallBtn