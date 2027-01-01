import React from 'react'

const Statistics = ({title,number,icon,color}) => {
  return (
    <div
    className='
    p-5
    shadow-[0px_0px_100px_0px_rgba(0,0,0,0.1)]
    rounded-lg
    flex
    items-center
    justify-center
    gap-36
    '
    >
      <div
      className='
      h-24
      '
      >
        <span
        className={`
          ${color}
          px-3
          py-2
          rounded-lg
          `}
        >
          {icon}
        </span>
      </div>

      <div
      className='
      flex
      flex-col
      items-end
      gap-12
      '
      >
        <span className='text-xl text-gray-600 '>{title}</span>
        <span className='font-bold text-blue-950 text-3xl'>{number}</span>
      </div>
    </div>
  )
}

export default Statistics