import React from 'react';
import appNotFound from "../assets/App-Error.png";
import { Link } from "react-router";

const AppNotFound = () => {
    return (
      <div className="h-full flex flex-col justify-center items-center space-y-5 text-center mt-10">
        <img src={appNotFound} alt="" />
        <h1 className="text-4xl font-bold">OPPS, Apps not found!</h1>
        <p>The page you are looking for is not available.</p>
        <Link
          to={"/"}
          className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white w-40 h-12"
        >
          {" "}
          Go Back
        </Link>
      </div>
    );
};

export default AppNotFound;