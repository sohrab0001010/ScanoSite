import React from 'react'

const ChangeUsernameAdmin = () => {
  return (
    <div
    className="
    relative
    min-h-screen
    overflow-hidden
    flex
    flex-col
    items-center
    justify-center
    gap-6
    px-4
    py-8
    bg-[linear-gradient(235deg,rgba(0,221,255,0.381),rgba(255,255,255),rgba(0,217,255,0.221))]
    "
    >
      <div
        className="
          relative
          w-full
          max-w-sm
        "
      >
        {/* Circle 1 */}
        <div
          className="
            absolute
            -top-12
            -left-10
            sm:-left-14
            h-28
            w-28
            sm:h-32
            sm:w-32
            rounded-full
            bg-[linear-gradient(135deg,#071A4A,#123B87,#174EA6,#0B1F55)]
          "
        />

        {/* Circle 2 */}
        <div
          className="
            absolute
            -bottom-12
            -right-10
            sm:-right-14
            h-28
            w-28
            sm:h-32
            sm:w-32
            rounded-full
            bg-[linear-gradient(135deg,#071A4A,#123B87,#174EA6,#0B1F55)]
          "
        />

        {/* Form */}
        <form
          dir='rtl'
          onSubmit={e => e.preventDefault()}
          className="
            relative
            z-10
            w-full
            min-h-80
            flex
            flex-col
            items-center
            justify-center
            gap-7
            px-6
            py-8
            sm:px-8
            rounded-lg
            bg-[rgba(0,114,244,0.05)]
            backdrop-blur-xl
            select-none
            border
            border-white/20
          "
        >

          

          <input 
          type="text" 
          placeholder='تغییر نام کاربری'
          className="
          w-full
          max-w-64
          bg-white
          text-[1.1rem]
          text-black
          outline-none
          py-2
          px-4
          border
          border-gray-300
          rounded-lg
          focus:border-[#0C2965]
          transition-colors
          duration-200
          placeholder:text-gray-400
          "
          />

          <input 
          type="text" 
          placeholder='وارد کردن کد'
          className="
          w-full
          max-w-64
          bg-white
          text-[1.1rem]
          text-black
          outline-none
          py-2
          px-4
          border
          border-gray-300
          rounded-lg
          focus:border-[#0C2965]
          transition-colors
          duration-200
          placeholder:text-gray-400
          "
          />

          <input 
          type="submit" 
          value={"تغییر"}
          className="
          w-full
          max-w-64
          py-2
          text-[1.1rem]
          text-white
          bg-[linear-gradient(135deg,#000000,#232526,#414345,#000000)]
          cursor-pointer
          rounded-lg
          transition-all
          duration-200
          hover:scale-[1.02]
          active:scale-[0.98]
          "
          />


        </form>
      </div>
    </div>
  )
}

export default ChangeUsernameAdmin