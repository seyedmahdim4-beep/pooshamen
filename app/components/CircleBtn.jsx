import React from 'react'

function CircleBtn({children}) {
  return (
    <button className='flex justify-center items-center w-9.5 h-9.5  rounded-full bg-primary80 text-primary10 cursor-pointer  '>{children}</button>
  )
}

export default CircleBtn