import React, { useRef, useState } from 'react';
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from 'react-router';
import { IoIosEyeOff } from "react-icons/io";
import { IoIosEye } from "react-icons/io";




const AdminLogin = () => {

  const navigate = useNavigate();
  
  const [nameOrPhone,setNameOrPhone] = useState("");
  const [showPass,setShowPass] = useState(false);
  const [password,setPassword] = useState("");
  const [forget,setForget] = useState("");
  const [phone,setPhone] = useState("");
  
  const passwordRef = useRef(null);
  const nameOrPhoneRef = useRef(null);
  
  
  const focusPassword = e => {
    e.preventDefault()
    passwordRef.current.focus()
  }
  
  const focusUsername = e => {
    e.preventDefault()
    usernameRef.current.focus()
  }
  
  
const handleLogin = async (e) =>  {

    e.preventDefault();


    if (!nameOrPhone || !password) {
      console.log("please fill all the fields")
      return
    } 

    try {

      const response = await fetch(
        "http://localhost:8000/api/admin/login-admin.php",
        {
          method: "POST",
          credentials: "include",
          headers: {"Content-Type" : "application/json"},
          body: JSON.stringify({
            identifier: nameOrPhone.trim(),
            password: password
          })
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        alert(data.message)
        return
      }

      navigate("/admin")

    } catch (error) {
      console.log("Login error: ",error),
      alert("error connection")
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
      navigate("/admin/changeUsername",{
        state: {
          phone: phone
        }
      })

    } else if (forget === "forgetPassword") {
      navigate("/admin/changePssword",{
        state: {
          phone: phone
        }
      })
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
        onSubmit={handleLogin}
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
          ref={nameOrPhoneRef} 
          value={nameOrPhone}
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
          onChange={e => setNameOrPhone(e.target.value)}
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


          <div className='relative w-full max-w-64'>

            <input 
            ref={passwordRef}
            value={password}
            type={showPass ? "text" : "password"} 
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

            <button
              type="button"
              onClick={() => setShowPass(prev => !prev)}
              className="
                absolute
                left-3
                top-1/2
                -translate-y-1/2
                text-xl
                text-gray-500
                cursor-pointer
              "
            >
              {
                showPass
                  ? <IoIosEyeOff />
                  : <IoIosEye />
              }
            </button>

          </div>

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


        </form>
        }


      </div>

    </div>
  )
}

export default AdminLogin