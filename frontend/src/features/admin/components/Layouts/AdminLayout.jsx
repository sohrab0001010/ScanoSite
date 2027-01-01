import React from 'react'
import AdminSidbar from '../common/AdminSidbar'
import AdminHeader from '../common/AdminHeader'
import { Outlet, useOutletContext } from 'react-router'

const AdminLayout = () => {

  const admin = useOutletContext();

  console.log("ADMIN LAYOUT:", admin);

  return (
    <section
    className='
    min-h-screen
    grid
    grid-cols-[17fr_3fr]
    bg-gradient-to-br
    from-[#F0FAFF]
    via-[#E4F4FF]
    to-[#D5EAFE]
    '
    >

      <div 
      className="
      left
      grid
      grid-rows-[2fr_9fr]
      "
      >
        <div className="top">
          <AdminHeader
           userName={admin.username}
          adminRole={admin.role}
          name="داشبورد مدیریت"
          notificationCount={3}
          onSearch={(value) => console.log(value)}
          onNotificationClick={() => console.log("Notifications")}
          onProfileClick={() => console.log("Profile")}
          />
        </div>
        <div 
        className="
        bottom
        ">
          {/* content */}
          <Outlet context={admin}/>
        </div>
      </div>

      <div className="
      right
      bg-blue-200
      ">
        <AdminSidbar
        adminRole={admin.role}
        />

      </div>

    </section>
  )
}

export default AdminLayout