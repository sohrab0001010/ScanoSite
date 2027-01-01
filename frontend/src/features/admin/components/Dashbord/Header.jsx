import React from 'react'

const Header = () => {
  return (
    <div
    className='
    flex
    flex-row
    flex-row-reverse
    justify-between
    items-center
    '
    >
      <span
      className='
      text-xl
      text-blue
      font-bold
      text-blue-950
      '
      >داشبورد مدیریت</span>

      <div className="
      message-BOSS
      text-gray-500
      flex
      flex-row
      flex-row-reverse
      items-center
      justify-center
      bg-gray-200
      px-4
      py-2
      rounded-full
      rounded-tr-none
      ">
        <span className='text-2xl'>👨‍⚖️</span>
        <div
        className='
        flex
        flex-col
        '
        >
          <span dir='rtl' className='font-bold'>مدیر سیستم:</span>
          <span className='text-[13px] font-medium'>خوش آمدید</span>
        </div>
      </div>
    </div>
  )
}

export default Header