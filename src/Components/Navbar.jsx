import React from 'react';
import { FaGithub } from "react-icons/fa";
import logo from "../assets/logo.png"
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
      <div className="navbar bg-base-100 shadow-sm lg:px-16">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <NavLink
                to={"/"}
                className={({ isActive }) =>
                  isActive ? "gradient-text !border-b-2 border-purple-500" : ""
                }
              >
                Home
              </NavLink>
              <NavLink
                to={"/all-apps"}
                className={({ isActive }) =>
                  isActive ? "gradient-text !border-b-2 border-purple-500" : ""
                }
              >
                App
              </NavLink>
              <NavLink
                to={"/installation"}
                className={({ isActive }) =>
                  isActive ? "gradient-text !border-b-2 border-purple-500" : ""
                }
              >
                Installation
              </NavLink>
            </ul>
          </div>
          <NavLink
            to={"/"}
            className="flex gap-2 justify-center items-center  lg:text-2xl uppercase lg:font-bold  
           gradient-text"
          >
            <img className="w-7 lg:w-10" src={logo} alt="" /> Nano Soft
          </NavLink>
        </div>
        <div className="navbar-center hidden lg:flex ">
          <div className="col-span-3 mt-5 justify-center order-3 flex gap-5 text-[16px] font-medium text-black md:order-2 md:col-span-1 items-center text-center ">
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                isActive ? "gradient-text !border-b-2 border-purple-500" : ""
              }
            >
              Home
            </NavLink>
            <NavLink
              to={"/all-apps"}
              className={({ isActive }) =>
                isActive ? "gradient-text !border-b-2 border-purple-500" : ""
              }
            >
              App
            </NavLink>
            <NavLink
              to={"/installation"}
              className={({ isActive }) =>
                isActive ? "gradient-text !border-b-2 border-purple-500" : ""
              }
            >
              Installation
            </NavLink>
          </div>
        </div>
        <div className="navbar-end ">
          <a
            href="https://github.com/tanzircs/"
            target="blank"
            className="btn text-white lg:font-bold text-[16px] bg-gradient-to-br from-[#632EE3] to-[#9F62F2]"
          >
            {" "}
            <FaGithub />
            Contribute
          </a>
        </div>
      </div>
    );
};

export default Navbar;