
import React from 'react'

const AdminDashboard = () => {

  const stats = [
    {
      title: 'کل کاربران',
      value: '2,450',
      change: '+12%',
      icon: '👥',
      color: 'bg-blue-100 text-blue-700'
    },
    {
      title: 'کل محصولات',
      value: '384',
      change: '+8%',
      icon: '📦',
      color: 'bg-cyan-100 text-cyan-700'
    },
    {
      title: 'سفارشات',
      value: '1,280',
      change: '+18%',
      icon: '🛒',
      color: 'bg-indigo-100 text-indigo-700'
    },
    {
      title: 'درآمد کل',
      value: '185M',
      change: '+15%',
      icon: '💰',
      color: 'bg-emerald-100 text-emerald-700'
    }
  ]

  const orders = [
    {
      id: '#1024',
      customer: 'علی محمدی',
      amount: '2,500,000',
      status: 'تکمیل شده',
      color: 'bg-green-100 text-green-700'
    },
    {
      id: '#1025',
      customer: 'رضا احمدی',
      amount: '1,800,000',
      status: 'در انتظار',
      color: 'bg-yellow-100 text-yellow-700'
    },
    {
      id: '#1026',
      customer: 'محمد رضایی',
      amount: '4,200,000',
      status: 'در حال ارسال',
      color: 'bg-blue-100 text-blue-700'
    },
    {
      id: '#1027',
      customer: 'امیر حسینی',
      amount: '950,000',
      status: 'لغو شده',
      color: 'bg-red-100 text-red-700'
    }
  ]

  const chartData = [
    { day: 'شنبه', height: '40%' },
    { day: 'یکشنبه', height: '65%' },
    { day: 'دوشنبه', height: '45%' },
    { day: 'سه‌شنبه', height: '85%' },
    { day: 'چهارشنبه', height: '55%' },
    { day: 'پنجشنبه', height: '95%' },
    { day: 'جمعه', height: '70%' }
  ]

  return (
    <div
      dir="rtl"
      className="
        min-h-screen
        w-full
        p-4 md:p-7
        bg-gradient-to-br
        from-[#F0FAFF]
        via-[#E4F4FF]
        to-[#D5EAFE]
      "
    >

      {/* Header */}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">

        <div>
          <h1 className="text-2xl font-bold text-[#123B87]">
            داشبورد مدیریت
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            به پنل مدیریت اسکنو خوش آمدید
          </p>
        </div>

        <div className="
          flex items-center gap-3
          bg-white/70 backdrop-blur-xl
          border border-white
          rounded-2xl px-4 py-3
          shadow-sm
        ">
          <div className="text-2xl">👤</div>

          <div>
            <p className="text-sm font-bold text-slate-700">
              مدیر سیستم
            </p>

            <p className="text-xs text-slate-400">
              خوش آمدید!
            </p>
          </div>
        </div>

      </div>


      {/* Statistics Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

        {stats.map((item, index) => (

          <div
            key={index}
            className="
              bg-white/70 backdrop-blur-xl
              border border-white
              rounded-2xl p-5
              shadow-[0_5px_20px_rgba(30,80,150,0.07)]
              hover:-translate-y-1
              transition-all duration-300
            "
          >

            <div className="flex justify-between items-center">

              <div>
                <p className="text-sm text-slate-500 mb-3">
                  {item.title}
                </p>

                <h2 className="text-2xl font-bold text-[#123B87]">
                  {item.value}
                </h2>
              </div>

              <div className={`
                w-12 h-12 rounded-xl
                flex items-center justify-center
                text-2xl
                ${item.color}
              `}>
                {item.icon}
              </div>

            </div>

            <p className="text-xs text-green-600 mt-4">
              {item.change} نسبت به ماه گذشته
            </p>

          </div>

        ))}

      </div>


      {/* Chart and Quick Access */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

        {/* Sales Chart */}

        <div className="
          xl:col-span-2
          bg-white/75 backdrop-blur-xl
          border border-white
          rounded-2xl p-5
          shadow-sm
        ">

          <div className="flex justify-between items-center mb-8">

            <div>
              <h3 className="font-bold text-[#123B87]">
                آمار فروش
              </h3>

              <p className="text-xs text-slate-400 mt-2">
                بررسی فروش در هفته جاری
              </p>
            </div>

            <span className="
              text-xs text-blue-700
              bg-blue-50 rounded-lg
              px-3 py-2
            ">
              این هفته
            </span>

          </div>

          <div className="
            h-52 flex items-end
            justify-around gap-3
            border-b border-slate-200
            pb-2
          ">

            {chartData.map((item, index) => (

              <div
                key={index}
                className="flex-1 h-full flex flex-col justify-end items-center gap-3"
              >

                <div
                  className="
                    w-full max-w-12
                    rounded-t-lg
                    bg-gradient-to-t
                    from-[#174EA6]
                    to-[#80D5F5]
                    hover:from-[#123B87]
                    hover:to-[#42BDEB]
                    transition-all
                  "
                  style={{ height: item.height }}
                />

                <span className="text-[10px] sm:text-xs text-slate-500">
                  {item.day}
                </span>

              </div>

            ))}

          </div>

        </div>


        {/* Quick Access */}

        <div className="
          bg-white/75 backdrop-blur-xl
          border border-white
          rounded-2xl p-5
          shadow-sm
        ">

          <h3 className="font-bold text-[#123B87] mb-5">
            دسترسی سریع
          </h3>

          <div className="flex flex-col gap-3">

            {[
              ['➕', 'افزودن محصول'],
              ['👥', 'مدیریت کاربران'],
              ['🛒', 'مدیریت سفارشات'],
              ['⚙️', 'تنظیمات فروشگاه']
            ].map(([icon, title], index) => (

              <button
                key={index}
                className="
                  w-full flex items-center gap-3
                  p-3 rounded-xl
                  bg-blue-50/70
                  hover:bg-blue-100
                  text-slate-700
                  text-sm font-medium
                  transition-all
                "
              >
                <span className="text-xl">{icon}</span>
                {title}
                <span className="mr-auto text-slate-400">←</span>
              </button>

            ))}

          </div>

        </div>

      </div>


      {/* Recent Orders */}

      <div className="
        bg-white/75 backdrop-blur-xl
        border border-white
        rounded-2xl p-5
        shadow-sm
        overflow-hidden
      ">

        <div className="flex justify-between items-center mb-6">

          <div>
            <h3 className="font-bold text-[#123B87]">
              آخرین سفارشات
            </h3>

            <p className="text-xs text-slate-400 mt-2">
              آخرین تراکنش‌های ثبت شده در فروشگاه
            </p>
          </div>

          <button className="
            text-xs text-blue-700
            hover:text-blue-900
            font-bold
          ">
            مشاهده همه ←
          </button>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[600px] text-sm text-right">

            <thead>
              <tr className="text-slate-400 border-b border-slate-200">

                <th className="py-4 font-medium">شماره سفارش</th>
                <th className="py-4 font-medium">نام مشتری</th>
                <th className="py-4 font-medium">مبلغ (تومان)</th>
                <th className="py-4 font-medium">وضعیت</th>

              </tr>
            </thead>

            <tbody>

              {orders.map((order, index) => (

                <tr
                  key={index}
                  className="
                    border-b border-slate-100
                    last:border-none
                    hover:bg-blue-50/50
                    transition-colors
                  "
                >

                  <td className="py-5 font-bold text-[#174EA6]">
                    {order.id}
                  </td>

                  <td className="py-5 text-slate-700">
                    {order.customer}
                  </td>

                  <td className="py-5 text-slate-700">
                    {order.amount}
                  </td>

                  <td className="py-5">

                    <span className={`
                      px-3 py-1.5
                      rounded-lg text-xs
                      font-medium
                      ${order.color}
                    `}>
                      {order.status}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>


      {/* Footer */}

      <div className="text-center text-xs text-slate-400 mt-8">
        Scano Admin Panel © 2026
      </div>

    </div>
  )
}

export default AdminDashboard
