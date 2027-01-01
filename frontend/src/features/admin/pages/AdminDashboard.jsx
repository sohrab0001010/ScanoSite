import React from 'react'
import Header from '../components/Dashbord/Header'
import Statistics from '../components/Dashbord/Statistics'



const AdminDashboard = () => {

  const listStatistics = [
    {
      title:"کل کاربران",
      number: '2450',
      icon: "👨‍🎓",
      color: "bg-blue-100 text-blue-700"
    },

    {
      title:"کل محصولات",
      number: '384',
      icon: "📦",
      color: "bg-cyan-100 text-cyan-700"
    },

    {
      title:"سفارشات",
      number: '1280',
      icon: "🛒",
      color: "bg-indigo-100 text-indigo-700"
    },

    {
      title:"درآمد کل",
      number: "385M",
      icon: "💰",
      color: "bg-emerald-100 text-emerald-700"
    },
  ]

  return (
    <div
    className='
    h-full
    '
    >

      <div 
      className="
      header
      p-4
      w-full
      ">
        <Header/>
      </div>

      <div className="
      statistics
      py-2
      px-4
      flex
      items-center
      justify-between
      ">
        {
          listStatistics.map((item,index) => (
            <Statistics
            key={index}
            title={item.title}
            number={item.number}
            color={item.color}
            icon={item.icon}
            />
          ))
        }
      </div>
      
    </div>
  )
}

export default AdminDashboard