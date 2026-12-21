import React, { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router';

const ChangeUsernameAdmin = () => {

  const navigate = useNavigate();

  const location = useLocation();
  const phone = location.state?.phone;

  const usernameRef = useRef(null);
  const codeRef = useRef(null);

  const [timeCode,setTimeCode] = useState(120);
  const [username,setUsername] = useState("");
  const [code,setCode] = useState("");


  const formatTime = period => {
    const minutes = Math.floor(period/60);
    const seconds = period % 60;

    return `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`
  }

  const handleResend = async () => {

    try {

      const response = await fetch(
        "http://localhost:8000/api/admin/confirm-admin.php",
        {
          method: "POST",
          headers: {"Content-Type" : "application/json"},
          body: JSON.stringify({phone:phone})
        },
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message)
        return
      }


      setTimeCode(120)

    } catch (error) {
      alert(error);
      console.log(error)
    }

  }

  const handleChange = async () => {

    try {

      console.log("Username state:", username);


      const response = await fetch(
        "http://localhost:8000/api/admin/change-uname-admin.php",
        {
          method: "POST",
          headers: {"Content-Type" : "application/json"},
          body: JSON.stringify({
            phone: phone,
            username: username,
            code: code
          })
        }
      );

      const data = await response.json();


      if (!response.ok) {
        alert(data.message);
        console.log("message : ",data.message);
        return
      }

      alert("username changed successfully")
      navigate("/admin/login");

    } catch (error) {
      console.log(error);
      alert(error);
    }
  }


  useEffect(() => {

    if (timeCode <= 0) return;

    const timer = setInterval(() => {
      setTimeCode(prev => prev - 1)
    },1000);

    return () => clearInterval(timer)

  },[timeCode])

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

          <div
          className='
          font-medium
          '
          >
            <span>کد را دریافت نکردید؟</span>
            {
              timeCode > 0
              ?
              <span>{formatTime(timeCode)}</span>
              :
              <span
              onClick={handleResend}
              className='
              cursor-pointer
              '
              >ارسال مجدد</span>
            }
          </div>

          <input 
          ref={usernameRef}
          value={username}
          onKeyDown={e => {
            if (e.key === "Enter" || e.key === "ArrowDown") {
              e.preventDefault();
              codeRef.current?.focus();
            }
          }}
          onChange={e => setUsername(e.target.value)}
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
          ref={codeRef}
          value={code}
          onChange={e => setCode(e.target.value)}
          onKeyDown={e => {
            if (e.key === "ArrowUp") {
              usernameRef.current?.focus()

            } else if (e.key === "Enter") {
              e.preventDefault()
              handleChange()
            }
          }}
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
          onClick={handleChange}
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