
import React, { useState } from 'react'

const RecivingCode = () => {

    const [phone, setPhone] = useState("");
    const [code, setCode] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {

        // بررسی خالی نبودن شماره تلفن
        if (!phone.trim()) {
            setMessage("لطفاً شماره تلفن را وارد کنید");
            return;
        }

        try {

            setLoading(true);
            setMessage("");
            setCode("");

            const response = await fetch(
                "http://localhost:8000/api/admin/show-code.php",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        phone: phone.trim()
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(
                    response.status === 404
                        ? "کدی دریافت نشده یا کد منقضی شده است"
                        : data.message || "خطا در دریافت کد"
                );
                return;
            }

            setCode(data.code);

        } catch (error) {

            console.log("Connection error:", error);
            setMessage("ارتباط با سرور برقرار نشد");

        } finally {

            setLoading(false);

        }
    };

    return (
        <div
            className="
                relative min-h-screen overflow-hidden
                flex flex-col items-center justify-center
                gap-6 px-4 py-8
                bg-[linear-gradient(235deg,rgba(0,221,255,0.381),rgba(255,255,255),rgba(0,217,255,0.221))]
            "
        >

            <h1 className="text-2xl font-bold text-[#0C2965]">
                دریافت کد تأیید
            </h1>

            <input
                dir="ltr"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        handleLogin();
                    }
                }}
                placeholder="09123456789"
                maxLength={11}
                className="
                    w-full max-w-64 bg-white
                    text-[1.1rem] text-black outline-none
                    py-2 px-4 border border-gray-300 rounded-lg
                    focus:border-[#0C2965] transition-colors duration-200
                    placeholder:text-gray-400
                "
            />

            <button
                type="button"
                onClick={handleLogin}
                disabled={loading}
                className="
                    w-full max-w-64 py-2 rounded-lg
                    bg-[#0C2965] text-white
                    hover:bg-blue-900 transition-colors
                    disabled:opacity-50 disabled:cursor-not-allowed
                "
            >
                {loading ? "در حال بررسی..." : "دریافت کد"}
            </button>

            {message && (
                <p className="text-red-600 text-sm text-center">
                    {message}
                </p>
            )}

            {code && (
                <div className="
                    w-full max-w-64 p-5
                    bg-white border border-green-400
                    rounded-xl text-center shadow-md
                ">
                    <p className="text-gray-600 mb-2">
                        کد تأیید شما:
                    </p>

                    <p
                        dir="ltr"
                        className="text-3xl font-bold tracking-[0.4em] text-green-700"
                    >
                        {code}
                    </p>
                </div>
            )}

        </div>
    )
}

export default RecivingCode
