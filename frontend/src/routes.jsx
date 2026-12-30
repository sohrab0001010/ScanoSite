
import React from 'react'
import { createBrowserRouter } from 'react-router'

// Customer components and pages
import RootLayout from './features/customer/components/layout/RootLayout'
import Home from "./features/customer/pages/Home"
import PageCourse from "./features/customer/pages/Course"
import Login from './features/customer/pages/Login'
import Register from './features/customer/pages/Register'
import AboutUs from './features/customer/pages/AboutUs'
import ContactUs from './features/customer/pages/ContactUs'
import Chapter from './features/customer/pages/Chapter'
import Buy from './features/customer/pages/Buy'
import BasketShop from './features/customer/pages/BasketShop'
import Payment from './features/customer/pages/Payment'
import FinalPayment from './features/customer/pages/FinalPayment'
import PanelUser from './features/customer/pages/PanelUser'
import Alows from './features/customer/pages/Alows'
import Regulation from './features/customer/pages/Regulation'

// Admin authentication and recovery pages
import AdminLogin from './features/admin/pages/AdminLogin'
import ChangPsswordAdmin from './features/admin/pages/ChangPsswordAdmin'
import ChangeUsernameAdmin from './features/admin/pages/ChangeUsernameAdmin'
import RecivingCode from './features/admin/pages/RecivingCode'

// Admin layout, protection and dashboard pages
import AdminGuard from './features/admin/AdminGuard'
import AdminLayout from './features/admin/components/Layouts/AdminLayout'
import AdminDashboard from './features/admin/pages/AdminDashboard'
import Users from './features/admin/pages/Users'
import Courses from './features/admin/pages/Courses'
import Books from './features/admin/pages/Books'
import Transactions from './features/admin/pages/Transactions'
import Messages from './features/admin/pages/Messages'


const router = createBrowserRouter([

    // =====================================
    // CUSTOMER ROUTES
    // =====================================

    {
        path: "/",
        element: <RootLayout />,
        children: [

            {
                index: true,
                element: <Home />
            },

            {
                path: "year/:yearId",
                element: <PageCourse />
            },

            {
                path: "login",
                element: <Login />,
                handle: { hideHeaderFooter: true }
            },

            {
                path: "register",
                element: <Register />,
                handle: { hideHeaderFooter: true }
            },

            {
                path: "aboutUs",
                element: <AboutUs />
            },

            {
                path: "contactUs",
                element: <ContactUs />
            },

            {
                path: "year/:yearId/:titleCase/:numChapter",
                element: <Chapter />
            },

            {
                path: "year/buy/:yearId",
                element: <Buy />
            },

            {
                path: "basket-shop",
                element: <BasketShop />
            },

            {
                path: "get-address",
                element: <Payment />
            },

            {
                path: "final-payment",
                element: <FinalPayment />
            },

            {
                path: "panel-user",
                element: <PanelUser />,
                handle: { hideHeaderFooter: true }
            },

            {
                path: "page-alows",
                element: <Alows />
            },

            {
                path: "regulation-site",
                element: <Regulation />
            }

        ]
    },


    // =====================================
    // ADMIN LOGIN AND RECOVERY ROUTES
    // =====================================

    {
        path: "/admin/login",
        element: <AdminLogin />
    },

    {
        path: "/admin/changePssword",
        element: <ChangPsswordAdmin />
    },

    {
        path: "/admin/changeUsername",
        element: <ChangeUsernameAdmin />
    },

    {
        path: "/recive-code",
        element: <RecivingCode />
    },


    // =====================================
    // PROTECTED ADMIN DASHBOARD ROUTES
    // =====================================

    {
        path: "/admin",
        element: <AdminGuard />,

        children: [

            {
                element: <AdminLayout />,

                children: [

                    {
                        index: true,
                        element: <AdminDashboard />
                    },

                    {
                        path: "users",
                        element: <Users />
                    },

                    {
                        path: "courses",
                        element: <Courses />
                    },

                    {
                        path: "books",
                        element: <Books />
                    },

                    {
                        path: "transactions",
                        element: <Transactions />
                    },

                    {
                        path: "messages",
                        element: <Messages/>
                    }

                ]
            }

        ]
    }

])


export default router
