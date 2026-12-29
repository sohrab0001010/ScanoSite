import React from 'react'
import { FaUserCircle } from "react-icons/fa";
import { VscBellDot } from "react-icons/vsc";


const AdminHeader = ({userName,adminRole}) => {
  return (
    <div
    className='
    h-full
    bg-[linear-gradient(135deg,#071A4A,#123B87,#174EA6,#0B1F55)]
    text-[rgb(0,255,210)]
    px-8
    py-4
    rounded-b-lg
    grid
    grid-cols-[1fr_1fr_5fr]
    '
    >

      <div 
      className="
      admin
      flex
      flex-col
      items-center
      justify-center
      gap-2
      ">
        <FaUserCircle
        className='
        text-4xl
        cursor-pointer
        '
        />
        <span>Admin</span>
      </div>

      <div
      className="
      flex
      flex-col
      py-5
      "
      >
        <VscBellDot
        className='
        text-3xl
        cursor-pointer
        '
        />
      </div>

      <div
      className="
      flex
      flex-col
      items-center
      justify-center
      px-8
      "
      >
        <input 
        dir='rtl'
        type="text"
        className='
        bg-white
        w-full
        text-xl
        text-gray-500
        px-4
        py-2
        rounded-lg
        border
        border-[rgb(0,255,210)]
        outline-[rgb(0,255,210)]
        '
        />
      </div>

    </div>
  )
}

export default AdminHeader