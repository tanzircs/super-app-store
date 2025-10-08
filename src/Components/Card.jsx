import React from "react";
import downloadIcon from "../assets/icon-downloads.png";
import ratingIcon from "../assets/icon-ratings.png";
import { useNavigate } from "react-router";

const Card = ({ item }) => {

const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/appDetails/${item.id}`)}
      className="max-w-[1440px] mx-auto"
    >
      <div className="card bg-base-100 shadow-sm border border-gray-200 hover:scale-105 transition ease-in-out">
        <figure className="px-5 pt-5 h-[186px] overflow-hidden">
          <img
            src={item.image}
            alt=""
            className="rounded-xl object-cover w-full h-full"
          />
        </figure>
        <div className="card-body">
          <h2 className="text-xl font-bold">{item.title}</h2>

          <div className="flex justify-between space-x-35 w-full mt-3">
            <p className="text-green-400 flex justify-center border-0 bg-gray-100 p-1 rounded gap-1 items-center">
              <img className="h-[17px]" src={downloadIcon} alt="" />{" "}
              {item.downloads} <span>M</span>
            </p>
            <p className="text-green-500 flex justify-center items-center border-0 bg-gray-100 rounded p-1 gap-1">
              <img className="h-[17px]" src={ratingIcon} alt="" />{" "}
              {item.ratingAvg}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
