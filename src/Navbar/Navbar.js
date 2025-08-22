import React from "react";
import { GoHome } from "react-icons/go";
import { PiChartPieSlice } from "react-icons/pi";
import { LuWalletMinimal } from "react-icons/lu";
import { FaListCheck } from "react-icons/fa6";
import { PiHandCoins } from "react-icons/pi";
import { IoIosNotificationsOutline } from "react-icons/io";
import { PiBasketLight } from "react-icons/pi";
import { CiSquarePlus } from "react-icons/ci";
import { FiSearch } from "react-icons/fi";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import './../output.css';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <>
    <nav
      className="w-full bg-white shadow-sm px-6 py-2 flex items-center justify-center font-poppins"
      style={{ height: "134px" }}
    >
      <div className="w-full max-w-[1920px] flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-4 h-full">
          {/* Logo */}
          <div
            className="text-blue-600 text-2xl font-bold cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img src={require('./Images/logo.png')} alt="logo" className="w-8 h-8 " />
          </div>

          {/* Search Bar */}
          <div className="relative flex items-center">
            <FiSearch className="absolute right-3 text-gray-400 text-lg pointer-events-none" />
            <input
              type="text"
              placeholder="Search"
              className="w-60 px-3 py-1 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-none"
            />
          </div>
        </div>

        {/* Middle Menu */}
        <div className="flex items-center gap-8 ml-72 text-gray-600 text-sm h-full">
          {/* Increased ml-16 to ml-32 to shift right */}
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 hover:text-blue-600 ${isActive ? "text-blue-600" : ""}`
            }
          >
            <GoHome className="text-xl" />
            <span className="text-xs mt-1">Home</span>
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 hover:text-blue-600 ${isActive ? "text-blue-600" : ""}`
            }
          >
            <PiChartPieSlice className="text-xl" />
            <span className="text-xs mt-1">Dashboard</span>
          </NavLink>
          <NavLink
            to="/wallet"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 hover:text-blue-600 ${isActive ? "text-blue-600" : ""}`
            }
          >
            <LuWalletMinimal className="text-xl" />
            <span className="text-xs mt-1">Wallet</span>
          </NavLink>
          <NavLink
            to="/plan"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 hover:text-blue-600 ${isActive ? "text-blue-600" : ""}`
            }
          >
            <FaListCheck className="text-xl" />
            <span className="text-xs mt-1">Plan a trip</span>
          </NavLink>
          <NavLink
            to="/commission"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 hover:text-blue-600 ${isActive ? "text-blue-600" : ""}`
            }
          >
            <PiHandCoins className="text-xl" />
            <span className="text-xs mt-1">Commission for life</span>
          </NavLink>
        </div>

        {/* Divider */}
        <div className="mx-4 h-[60px] w-px bg-gray-200" />
        {/* Reduced mx-10 or mx-8 to mx-4 for less space */}

        {/* Right Section */}
        <div className="flex items-center gap-8 h-full pl-2">
          <button className="bg-blue-600 h-[40px] text-white px-4 py-1 rounded-md hover:bg-blue-700 transition">
            Subscribe
          </button>
          <NavLink
            to="/notification"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 hover:text-blue-600 ${isActive ? "text-blue-600" : ""}`
            }
          >
            <IoIosNotificationsOutline className="text-gray-600 text-lg cursor-pointer hover:text-blue-600" />
            <span className="text-xs mt-1">Notification</span>
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 hover:text-blue-600 ${isActive ? "text-blue-600" : ""}`
            }
          >
            <PiBasketLight className="text-gray-600 text-lg cursor-pointer hover:text-blue-600" />
            <span className="text-xs mt-1">cart</span>
          </NavLink>
          <NavLink
            to="/create"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 hover:text-blue-600 ${isActive ? "text-blue-600" : ""}`
            }
          >
            <CiSquarePlus className="text-gray-600 text-lg cursor-pointer hover:text-blue-600" />
            <span className="text-xs mt-1">create</span>
          </NavLink>
          {/* Profile Avatar */}
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="w-8 h-8 rounded-full cursor-pointer"
          />
        </div>
      </div>
    </nav>
    <Outlet /> {/* This renders nested routes */}
    </>
  );
};

export default Navbar;
