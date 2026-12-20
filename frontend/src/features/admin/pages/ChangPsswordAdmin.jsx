import React, { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router';
import { IoIosEyeOff } from "react-icons/io";
import { IoIosEye } from "react-icons/io";

const ChangPsswordAdmin = () => {

  const navigate = useNavigate();

  const location = useLocation();
  const phone = location.state?.phone;

  const [showConfirmPass,setShowConfirmPass] = useState(false);
  const [confirmPass, SetConfrimPass] = useState("");
  const [showPass,setShowPass] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120);
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  const confirmRef = useRef(null);
  const passRef = useRef(null);
  const codeRef = useRef(null);


  // Format timer
  const formatTime = (second) => {
    const minutes = Math.floor(second / 60);
    const remainingSeconds = second % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  };


  // Change password
  const handleChange = async () => {

    if (!password || !confirmPass || !code) {

      alert("please fill in all the fields");

    } else if (password.length < 8) {

      alert("the password must be at least 8 characters long");

    } else if (/\s/.test(password)) {

      alert("the password must not contain spaces");

    } else if (password !== confirmPass) {

      alert("the password and the password confirmation do not match");

    } else {

      try {

        const response = await fetch(
          "http://localhost:8000/api/admin/change-pass-admin.php",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              phone,
              password,
              confirmPass,
              code
            })
          }
        );

        const data = await response.json();

        if (!response.ok) {

          console.log("Backend response:", data);

          alert(data.debug || data.message);

          return;
        }

        alert("password changed successfully");

        navigate("/admin/login");

      } catch (error) {

        console.log("خطا در ارتباط با سرور:", error);

      }
    }
  };


  // Resend verification code
  const handleResend = async () => {

    try {

      const response = await fetch(
        "http://localhost:8000/api/admin/confirm-admin.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            phone
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {

        alert(data.message);
        console.log("Backend error:", data.message);

        return;
      }

      // Reset code and timer after successful resend
      setCode("");
      setTimeLeft(120);

      alert("verification code sent successfully");

    } catch (error) {

      console.log("خطا در ارتباط با سرور:", error);

    }
  };


  // Focus the first input when the page loads
  useEffect(() => {

    passRef.current?.focus();

  }, []);


  // Countdown timer
  useEffect(() => {

    if (timeLeft <= 0) return;

    const timer = setInterval(() => {

      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);

    }, 1000);

    return () => clearInterval(timer);

  }, [timeLeft]);


  return (

    <div
      className="
        relative min-h-screen overflow-hidden
        flex flex-col items-center justify-center
        gap-6 px-4 py-8
        bg-[linear-gradient(235deg,rgba(0,221,255,0.381),rgba(255,255,255),rgba(0,217,255,0.221))]
      "
    >

      <div className="relative w-full max-w-sm">

        {/* Circle 1 */}

        <div
          className="
            absolute -top-12 -left-10 sm:-left-14
            h-28 w-28 sm:h-32 sm:w-32
            rounded-full
            bg-[linear-gradient(135deg,#071A4A,#123B87,#174EA6,#0B1F55)]
          "
        />

        {/* Circle 2 */}

        <div
          className="
            absolute -bottom-12 -right-10 sm:-right-14
            h-28 w-28 sm:h-32 sm:w-32
            rounded-full
            bg-[linear-gradient(135deg,#071A4A,#123B87,#174EA6,#0B1F55)]
          "
        />


        {/* Form */}

        <form
          dir="rtl"
          onSubmit={e => {
            e.preventDefault();
            handleChange();
          }}
          className="
            relative z-10 w-full min-h-80
            flex flex-col items-center justify-center
            gap-7 px-6 py-8 sm:px-8
            rounded-lg
            bg-[rgba(0,114,244,0.05)]
            backdrop-blur-xl select-none
            border border-white/20
          "
        >

          {/* Resend Code */}

          <div className="font-medium">

            <span>کد را دریافت نکردید؟ </span>

            {
              timeLeft === 0

                ?

                <span
                  className="cursor-pointer"
                  onClick={handleResend}
                >
                  ارسال مجدد
                </span>

                :

                <span>
                  {formatTime(timeLeft)}
                </span>
            }

          </div>


          {/* New Password */}

          <div
          className='
          relative
          w-full
          max-w-64
          '
          >

          <input
            onKeyDown={e => {

              if (e.key === "ArrowDown" || e.key === "Enter") {

                e.preventDefault();
                confirmRef.current?.focus();

              }

            }}
            value={password}
            ref={passRef}
            onChange={e => setPassword(e.target.value)}
            type={showPass ? "text":"password"}
            placeholder="رمز عبور جدید"
            className="
              w-full max-w-64 bg-white
              text-[1.1rem] text-black outline-none
              py-2 px-4 border border-gray-300 rounded-lg
              focus:border-[#0C2965] transition-colors duration-200
              placeholder:text-gray-400
            "
          />

          <button
          type='button'
          onClick={() => setShowPass(prev => !prev)}
          className='
          absolute
          left-3
          top-1/2
          -translate-y-1/2
          text-xl
          text-gray-500
          cursor-pointer
          '
          >
            {
              showPass
              ?<IoIosEye/>
              :<IoIosEyeOff/> 
            }
          </button>

          </div>


          {/* Confirm Password */}

          <div
          className='
          relative
          w-full
          max-w-64
          '
          >

          <input
            value={confirmPass}
            onKeyDown={e => {

              if (e.key === "ArrowUp") {

                e.preventDefault();
                passRef.current?.focus();

              } else if (e.key === "Enter" || e.key === "ArrowDown") {

                e.preventDefault();
                codeRef.current?.focus();

              }

            }}
            ref={confirmRef}
            onChange={e => SetConfrimPass(e.target.value)}
            type={showConfirmPass ? "text":"password"}
            placeholder="تایید رمز"
            className="
              w-full max-w-64 bg-white
              text-[1.1rem] text-black outline-none
              py-2 px-4 border border-gray-300 rounded-lg
              focus:border-[#0C2965] transition-colors duration-200
              placeholder:text-gray-400
            "
          />

          <button
          type='button'
          onClick={() => setShowConfirmPass(prev => !prev)}
          className='
          absolute
          left-3
          top-1/2
          -translate-y-1/2
          text-xl
          text-gray-500
          cursor-pointer
          '
          >
            {
              showConfirmPass
              ?<IoIosEye/>
              :<IoIosEyeOff/> 
            }
          </button>
          </div>


          {/* Verification Code */}

          <input
            onKeyDown={e => {

              if (e.key === "ArrowUp") {

                e.preventDefault();
                confirmRef.current?.focus();

              } else if (e.key === "Enter") {

                e.preventDefault();
                handleChange();

              }

            }}
            value={code}
            ref={codeRef}
            onChange={e => setCode(e.target.value)}
            type="text"
            inputMode="numeric"
            maxLength={4}
            placeholder="کد تأیید"
            className="
              w-full max-w-64 bg-white
              text-[1.1rem] text-black outline-none
              py-2 px-4 border border-gray-300 rounded-lg
              focus:border-[#0C2965] transition-colors duration-200
              placeholder:text-gray-400
            "
          />


          {/* Submit */}

          <input
            type="submit"
            value="تغییر"
            className="
              w-full max-w-64 py-2
              text-[1.1rem] text-white
              bg-[linear-gradient(135deg,#000000,#232526,#414345,#000000)]
              cursor-pointer rounded-lg
              transition-all duration-200
              hover:scale-[1.02] active:scale-[0.98]
            "
          />

        </form>

      </div>

    </div>

  )
}

export default ChangPsswordAdmin;