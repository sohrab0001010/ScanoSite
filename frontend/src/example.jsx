
import React from 'react';
import { NavLink } from 'react-router';

import {
  FiGrid,
  FiUsers,
  FiBookOpen,
  FiBook,
  FiCreditCard,
  FiMessageSquare,
  FiChevronLeft,
  FiLayers
} from 'react-icons/fi';


const AdminSidbar = () => {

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

  return (

    <aside
      dir="rtl"
      className="
        relative
        flex
        min-h-screen
        w-full
        flex-col
        overflow-hidden
        border-l
        border-blue-100
        bg-gradient-to-b
        from-[#F0FAFF]
        via-[#D6F1FF]
        to-[#B5E5FA]
        px-4
        py-7
        shadow-[0_0_25px_rgba(0,40,100,0.08)]
      "
    >

      {/* Decorative Background */}

      <div className="
        pointer-events-none
        absolute
        -right-20
        top-20
        h-48
        w-48
        rounded-full
        bg-cyan-300/20
        blur-3xl
      "/>


      {/* Sidebar Brand */}

      <div className="
        relative
        mb-10
        flex
        items-center
        gap-3
        px-2
      ">

        <div className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-2xl
          bg-gradient-to-br
          from-[#071A4A]
          to-[#174EA6]
          text-cyan-300
          shadow-lg
          shadow-blue-900/20
        ">
          <FiLayers size={25}/>
        </div>

        <div className="flex flex-col gap-1">

          <span className="
            text-xl
            font-black
            tracking-widest
            text-[#071A4A]
          ">
            SCANO
          </span>

          <span className="
            text-[10px]
            font-semibold
            tracking-[2px]
            text-blue-500
          ">
            ADMIN PANEL
          </span>

        </div>

      </div>


      {/* Menu Title */}

      <div className="
        relative
        mb-4
        flex
        items-center
        justify-between
        px-3
      ">

        <span className="
          text-xs
          font-bold
          text-slate-500
        ">
          مدیریت سیستم
        </span>

        <span className="
          h-1.5
          w-1.5
          rounded-full
          bg-cyan-500
        "/>

      </div>


      {/* Navigation */}

      <nav className="
        relative
        flex
        flex-col
        gap-2
      ">

        {menuItems.map((item) => {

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

          );

        })}

      </nav>


      {/* Bottom Information */}

      <div className="
        relative
        mt-auto
        pt-10
      ">

        <div className="
          rounded-2xl
          border
          border-white/80
          bg-white/50
          p-4
          shadow-sm
          backdrop-blur-md
        ">

          <div className="
            mb-3
            flex
            items-center
            gap-2
          ">

            <span className="
              h-2
              w-2
              rounded-full
              bg-emerald-500
              shadow-[0_0_8px_rgba(16,185,129,0.7)]
            "/>

            <span className="
              text-xs
              font-bold
              text-[#123B87]
            ">
              سیستم فعال است
            </span>

          </div>

          <p className="
            text-[10px]
            leading-5
            text-slate-500
          ">
            پنل مدیریت Scano
            <br/>
            نسخه مدیریتی
          </p>

        </div>

      </div>

    </aside>

  );

};

export default AdminSidbar;
