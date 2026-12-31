import React from 'react'
import { BsQrCodeScan } from "react-icons/bs";
import {
  FiGrid,
  FiUsers,
  FiBookOpen,
  FiBook,
  FiCreditCard,
  FiMessageSquare,
  FiChevronLeft,
} from 'react-icons/fi';
import { NavLink } from 'react-router';

const menuItems = [
    {
      title: "داشبورد",
      path: "/admin",
      icon: FiGrid,
      end: true
    },
    {
      title: "کاربران",
      path: "/admin/users",
      icon: FiUsers
    },
    {
      title: "دوره‌ها",
      path: "/admin/courses",
      icon: FiBookOpen
    },
    {
      title: "کتاب‌ها",
      path: "/admin/books",
      icon: FiBook
    },
    {
      title: "تراکنش‌ها",
      path: "/admin/transactions",
      icon: FiCreditCard
    },
    {
      title: "پیام‌ها",
      path: "/admin/messages",
      icon: FiMessageSquare,
      badge: 4
    }
  ];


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
      px-3
      flex
      flex-col
      justify-between
      "
      >
        <div
        className='
        flex
        flex-row-reverse
        items-center
        justify-between
        p-3
        '
        >
          <span
          className='text-blue-950'
          >مدیریت سیستم</span>
          <span className='w-2 h-2 rounded-full bg-[rgb(0,150,200)]'/>
        </div>

        {
          menuItems.map(item => {
            
            const Icon = item.icon;

            return (
              <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) => `
                group
                relative
                flex
                flex-row-reverse
                min-h-[54px]
                items-center
                justify-between
                rounded-xl
                px-3
                py-3
                transition-all
                duration-300
                ${
                  isActive
                    ? `
                      bg-gradient-to-l
                      from-[#071A4A]
                      via-[#123B87]
                      to-[#174EA6]
                      text-white
                      shadow-lg
                      shadow-blue-900/20
                    `
                    : `
                      text-[#24436B]
                      hover:bg-white/60
                      hover:text-[#071A4A]
                      hover:translate-x-[-3px]
                    `
                }
              `}
              >
              <div className="
                flex
                items-center
                gap-3
              ">

                <Icon
                  size={21}
                  className="shrink-0"
                />

                <span className="
                  text-sm
                  font-semibold
                ">
                  {item.title}
                </span>

              </div>


              <div className="
                flex
                items-center
                gap-2
              ">

                {item.badge && (

                  <span className="
                    flex
                    h-5
                    min-w-5
                    items-center
                    justify-center
                    rounded-full
                    bg-rose-500
                    px-1.5
                    text-[10px]
                    font-bold
                    text-white
                  ">
                    {item.badge}
                  </span>

                )}

                <FiChevronLeft
                  size={16}
                  className="
                    opacity-0
                    transition-all
                    duration-200
                    group-hover:translate-x-[-2px]
                    group-hover:opacity-70
                  "
                />

              </div>

              </NavLink>
            )
          })
        }

      </div>


      {/*section bottom*/}
      <div 
      className="
      bottom
      flex
      flex-col
      justify-center
      items-center
      px-3
      "
      >
        <div
        className='
        bg-white/30
        w-full
        pr-2
        pl-5
        py-3
        text-[10px]
        flex
        flex-col
        items-end
        gap-4
        rounded-lg
        border
        border-white/50
        '
        >

        <div
        className='
        flex
        justify-between
        items-center
        gap-10
        '
        >
          <span className='
          w-2 
          h-2 
          rounded-full 
          bg-[rgb(0,255,100)] 
          shadow-[0px_0px_5px_0px_rgb(0,255,0)]'/>
          <span className='text-[1rem] text-blue-950 font-medium'>سیستم فعال است</span>
        </div>

        <span dir="rtl">پنل مدیریتی SCANO</span>

        <span>نسخه مدیریتی</span>
        
        </div>
      </div>

    </div>
  )
}

export default AdminSidbar