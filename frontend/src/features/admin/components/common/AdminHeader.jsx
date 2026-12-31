import React from 'react'
import { FaBell, FaUserCircle } from "react-icons/fa";
import { LiaSearchengin } from "react-icons/lia";



const AdminHeader = ({userName,adminRole,name}) => {
  return (
    <div
    className='
    h-full
    bg-[linear-gradient(135deg,#071A4A,#123B87,#174EA6,#0B1F55)]
    text-[rgb(0,230,255)]
    px-8
    py-4
    rounded-b-lg
    grid
    grid-cols-[1fr_3fr_1fr]
    '
    >

      {/*section left*/}
      <div
      className="
      left
      flex
      items-center
      justify-center
      gap-2
      bg-[rgba(0,220,255,0.1)]
      rounded-xl
      "
      >
       <div
       className='
       flex
       gap-2
       items-center
       justify-center
       '
       >
        <div
        className='
        bg-[linear-gradient(rgb(0,220,255),rgb(107,143,228))]
        rounded-full
        p-2
        cursor-pointer
        '
        >
          <FaUserCircle
          size={36}
          className='
          text-[rgb(0,0,50)]
          '
          />
        </div>
        <span>{userName}</span>
       </div>

       <div
       className='
       p-1
       border
       border-white/50
       bg-white/20
       rounded-lg
       cursor-pointer
       '
       >
        <FaBell
        size={23}
        className='
        text-[rgb(0,0,0,0.3)]
        '
        />
       </div>
      </div>

      {/*section center*/}
      <div
      className="
      center
      flex
      flex-col
      items-center
      justify-center
      px-8
      "
      >
        <div
        className='
        bg-white/10
        w-full
        text-xl
        rounded-lg
        outline-none
        duration-200
        focus-within:shadow-[0px_0px_10px_0px_rgb(0,210,255)]
        grid
        grid-cols-[1fr_9fr]
        items-center
        justify-center
        pl-2
        '
        >
          <LiaSearchengin
          size={23}
          className='
          text-[rgba(0,210,255,0.4)]
          text-center
          '
          />
          <input 
          dir='rtl'
          type="text"
          className='
          w-full
          h-full
          px-4
          py-2
          outline-none
          border-none
          '
          />
        </div>
      </div>

      {/*section right*/}
      <div 
      className="
      admin
      flex
      flex-col
      items-center
      justify-center
      gap-2
      ">
        <span>
          پنل مدیریت
        </span>
        <div
        className='
        bg-[rgba(200,255,200,0.1)]
        border
        border-[rgb(0,150,0)]
        px-2
        py-1
        rounded-lg
        flex
        gap-2
        justify-center
        items-center
        '
        >
          <span
          className='
          w-3
          h-3
          bg-[rgb(0,255,0)]
          shadow-[0px_0px_10px_0px_rgb(0,255,0)]
          rounded-full
          '
          ></span>
          <span
          className='
          text-[rgb(0,200,0)]
          '
          >online</span>
        </div>
      </div>

    </div>
  )
}

export default AdminHeader