import React, { useRef, useState } from 'react';
import dataUsers from '../../../shared/data/dataUsers';
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router';




const AdminLogin = () => {

  const navigate = useNavigate();
  
  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");
  const [getCode,setGetCode] = useState("");
  const [forget,setForget] = useState("");
  const [phone,setPhone] = useState("");
  
  const passwordRef = useRef(null);
  const usernameRef = useRef(null);
  
  
  const focusPassword = e => {
    e.preventDefault()
    passwordRef.current.focus()
  }
  
  const focusUsername = e => {
    e.preventDefault()
    usernameRef.current.focus()
  }
  
  
const handleLogin = (nameOrPhoene,pass) =>  {

    const admin = dataUsers.find(item => 
    (item.username === nameOrPhoene || item.phone === username) &&

    item.password === pass &&

    ["BOSS" && "SUPER_ADMIN" && "ADMIN"].includes(item.role)

    )
  
    if (admin) {
      console.log('sucess')
  
    } else if (!username || !password) {
      console.log("please fill all the fields")

    } else if (!admin) {
      console.log("incorrect username or password")
    }
}


const confrimPhone = async () => {

  try {

    const response = await fetch(
      "http://localhost:8000/api/admin/confirm-admin.php",
      {
        method: "POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify({phone})
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.log("شما ادمین نیستید",data.message)
      return
    }

    if (forget === "forgetUsername") {
      navigate("/admin/changeUsername")

    } else if (forget === "forgetPassword") {
      navigate("/admin/changePssword")
    }
    console.log("کد تایید را وارد کنید")

  } catch (error) {
    console.log("خطا در ارتباط با سرور : " , error)
  }

}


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
      className='
      relative
      w-full
      max-w-sm
      '
      >

      {/* circle1 */}

      <div className="
      circle1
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
      "></div>

        {/* circle2 */}
        <div className="
        circle2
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
        "></div>


        {/* Form */}

        {/*login admin*/}

        {
        forget === "" 
        ?
        <form
        onSubmit={e => e.preventDefault()}
        dir='rtl' 
        action=""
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
          ref={usernameRef} 
          value={username}
          type="text" 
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
          placeholder='نام کاربری/شماره موبایل'
          autoFocus
          onChange={e => setUsername(e.target.value)}
          onKeyDown={e => {
            if (e.keyCode === 13 || e.keyCode === 40)
              focusPassword(e);
          }}
          />

          <span
          className='
          w-[80%]
          font-medium
          cursor-pointer
          duration-200
          hover:text-blue-900
          active:text-black
          '
          onClick={() => setForget("forgetUsername")}
          >بازیابی نام کاربری</span>

          <input 
          ref={passwordRef}
          value={password}
          type="text" 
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
          "
          placeholder='رمز عبور را وارد کنید'
          onChange={e => setPassword(e.target.value)}
          onKeyDown={e => {
            if (e.keyCode === 38) focusUsername(e)
          }}
          />

          <span
          className='
          w-[80%]
          font-medium
          cursor-pointer
          duration-200
          hover:text-blue-900
          active:text-black
          '
          onClick={() => setForget("forgetPassword")}
          >بازیابی رمز عبور</span>

          <input 
          type="submit" 
          value={`ادامه و ورود`}
          onClick={e => {
            e.preventDefault();

            handleLogin(username,password)
          }}
          className='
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
          '
          />

        </form>

        :

        <form 
        onSubmit={e => e.preventDefault()}
        dir='rtl' 
        action=""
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

          <IoIosArrowRoundBack
          onClick={() => setForget("")}
          className="
          text-gray-600
          absolute
          left-3
          top-3
          text-2xl
          cursor-pointer
          "
          />

          {
            getCode === ""
            ?

            <div
            className='
            flex
            flex-col
            justify-center
            items-center
            gap-8
            '
            >
              <input 
              dir='rtl'
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder='شماره موبایل'
              type="tel" 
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
              "
              />

              <input 
              type="submit" 
              value={`دریافت کد`}
              onClick={confrimPhone}
              className='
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
              '
              />
            </div>

            :

            <div
            className='
            flex
            flex-col
            justify-center
            items-center
            gap-8
            '
            >
              <input 
              type="text" 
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
              "
              />

              <input 
              type="submit" 
              value={`تایید کد`}
              onClick={e => e.preventDefault()}
              className='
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
              '
              />
            </div>
          }

        </form>
        }


      </div>

    </div>
  )
}

export default AdminLogin