import React from 'react'

function CircleBtn({children, onClick}) {
  return (
    <button onClick={onClick} className=' relative z-10 flex justify-center items-center w-9.5 h-9.5  rounded-full bg-primary80 hover:bg-primary70 text-primary10 cursor-pointer  '>{children}</button>
  )
}

export default CircleBtn