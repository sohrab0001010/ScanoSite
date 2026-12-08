import React from 'react'
import AdminSidbar from '../common/AdminSidbar'
import AdminHeader from '../common/AdminHeader'
import { Outlet } from 'react-router'

const AdminLayout = () => {
  return (
    <section
    className='
    min-h-screen
    grid
    grid-cols-[17fr_3fr]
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
          <AdminHeader/>
        </div>
        <div className="bottom">
          {/* content */}
          <Outlet/>
        </div>
      </div>

      <div className="
      right
      bg-blue-200
      ">
        <AdminSidbar/>

      </div>

    </section>
  )
}

export default AdminLayout