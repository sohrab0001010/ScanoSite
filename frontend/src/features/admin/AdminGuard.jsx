import React, { useEffect, useState } from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router';

const AdminGuard = () => {

  const navigate = useNavigate();

  const [status,setStatus] = useState("checking");
  const [admin,setAdmin] = useState(null);

  useEffect(() => {

    let active = true;

    const checkAdmin = async () =>  {

      try {

        const response = await fetch(
          "http://localhost:8000/api/admin/check-admin.php",
          {
            method: "GET",
            credentials: "include",
          }
        );
  
        const data = await response.json();
  
        if (!active) return
        
        if (response.status === 401 || response.status === 403) {
          setStatus("unauthenticated");
          return
        } 
  
        if (!response.ok || !data.success) {
          setStatus("error");
          return
        }
  
        setStatus("authenticated");
        setAdmin(data.user)

      } catch (error) {
        console.log("dont connection to server");

        if (active) {
          setStatus("error")
        }
      }
    }

    checkAdmin();

    return () => {
      active = false;
    }

  },[])

  if (status === "checking") {
    return (
      <div
      className='
      min-h-screen
      flex
      flex-col
      items-center
      justify-center
      bg-linear-to-r from-[#F0FAFF] via-[#D6F1FF] to-[#B5E5FA]
      text-[#0E2F71]
      text-xl
      '
      >
        <p>در حال بررسی دسترسی</p>
      </div>
    )
  }

  if (status === "unauthenticated") {
    return <Navigate to={"/admin/login"} replace/>
  }

  if (status === "error") {
    return(
      <div
      className='
      min-h-screen
      flex
      flex-col
      items-center
      justify-center
      gap-4
      bg-linear-to-r from-[#F0FAFF] via-[#D6F1FF] to-[#B5E5FA]
      '
      >
        <p
        className='
        text-[#0E2F71]
        text-xl
        '
        >عدم ارتباط با سرور</p>
        <button
        onClick={() => navigate("/admin/login")}
        className='
        bg-[linear-gradient(135deg,#071A4A,#123B87,#174EA6,#0B1F55)]
        text-[rgb(0,255,210)]
        text-xl
        px-4
        py-2
        rounded-lg
        cursor-pointer
        '
        >تلاش مجدد</button>
      </div>
    )
  }

  return <Outlet context={admin}/>

}

export default AdminGuard