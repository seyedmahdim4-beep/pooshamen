import React from 'react'

function LargeBtn({children,className=""}) {
  return (
    <button className={` w-auto h-22.5 py-2.5 px-6  text-[32px] font-primary font-bold leading-[58px] ${className} `} >{children}</button>
  )
}

export default LargeBtn