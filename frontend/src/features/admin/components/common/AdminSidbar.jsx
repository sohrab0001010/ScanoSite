import React from 'react'
import { BsQrCodeScan } from "react-icons/bs";


const AdminSidbar = () => {
  return (
    <div
    className='
    min-h-screen
    bg-white
    shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)]
    bg-linear-to-r from-[#F0FAFF] via-[#D6F1FF] to-[#B5E5FA]
    grid
    grid-rows-[1fr_4fr_1fr]
    '
    >
      {/*section top*/}
      <div 
      className="
      top
      flex
      items-center
      justify-center
      gap-5
      flex-row-reverse
      "
      >
        <span
        className='
        bg-[linear-gradient(135deg,#071A4A,#123B87,#174EA6,#0B1F55)]
        px-4
        py-5
        rounded-lg
        '
        >
          <BsQrCodeScan
          size={30}
          className='
          text-[rgb(0,210,255)]
          '
          />
        </span>

        <div
        className='
        flex
        flex-col
        items-center
        justify-center
        gap-6
        '
        >
          <span
          className='
          text-2xl
          text-blue-950
          font-bold
          '
          >SCANO</span>

          <span
          className='
          text-[12px]
          text-blue-600
          font-medium
          '
          >ADMIN PANEL</span>
        </div>
      </div>


      {/*section main*/}
      <div 
      className="
      main
      bg-red-500
      "
      ></div>


      {/*section bottom*/}
      <div 
      className="
      bottom
      bg-yellow-500
      "
      ></div>

    </div>
  )
}

export default AdminSidbar