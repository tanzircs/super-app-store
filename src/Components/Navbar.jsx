import React from 'react';
import { FaGithub } from "react-icons/fa";
import logo from "../assets/logo.png"
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
      <div className="navbar bg-base-100 shadow-sm">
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
              <li>
                <a>Home</a>
              </li>
              <li>
                <a>Apps</a>
              </li>
              <li>
                <a>Installation</a>
              </li>
            </ul>
          </div>
          <a className="btn btn-ghost text-xl">
            <img className="w-8 h-8" src={logo} alt="" />{" "}
            <span>Super App Store</span>
          </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <div className="col-span-3 mt-5 justify-center order-3 flex gap-5 text-[16px] font-medium text-black md:order-2 md:col-span-1 ">
            <NavLink
              className={({ isActive }) =>
                isActive ? "gradient-text !border-b-2 border-purple-500" : ""
              }
            >
              Home
            </NavLink>
            <NavLink>App</NavLink>
            <NavLink>Installation</NavLink>
          </div>
        </div>
        <div className="navbar-end ">
          <a className="btn text-white font-bold text-[16px] bg-gradient-to-br from-[#632EE3] to-[#9F62F2]">
            {" "}
            <FaGithub />
            Contribute
          </a>
        </div>
      </div>
    );
};

export default Navbar;