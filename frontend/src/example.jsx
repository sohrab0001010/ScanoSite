
import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router";

const AdminGuard = () => {

  const [status, setStatus] = useState("checking");
  const [admin, setAdmin] = useState(null);

  useEffect(() => {

    let active = true;

    const checkAdmin = async () => {

      try {

        const response = await fetch(
          "http://localhost:8000/api/admin/check-admin.php",
          {
            method: "GET",
            credentials: "include"
          }
        );

        const data = await response.json();

        if (!active) return;

        if (response.status === 401 || response.status === 403) {
          setStatus("unauthenticated");
          return;
        }

        if (!response.ok || !data.success) {
          setStatus("error");
          return;
        }

        setAdmin(data.user);
        setStatus("authenticated");

      } catch (error) {

        console.log("Admin authentication error:", error);

        if (active) {
          setStatus("error");
        }

      }

    };

    checkAdmin();

    return () => {
      active = false;
    };

  }, []);

  if (status === "checking") {
    return (
      <div className="
      min-h-screen 
      flex 
      items-center 
      justify-center
      text-[rgb(0,255,210)]
      ">
        در حال بررسی دسترسی...
      </div>
    );
  }

  if (status === "unauthenticated") {
    return <Navigate to="/admin/login" replace />;
  }

  if (status === "error") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3">
        <p>ارتباط با سرور برقرار نشد.</p>
        <button
          onClick={() => window.location.reload()}
          className="rounded-lg bg-blue-800 px-4 py-2 text-white"
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  return <Outlet context={admin} />;
};

export default AdminGuard;
