import React, { useState } from "react";
import { FaDownload, FaStar } from "react-icons/fa6";
import { MdReviews } from "react-icons/md";
import { getDataFromLs, saveDataToLs } from "../utilities/LocalStorage";
import { toast } from "react-toastify";
const DetailsCard = ({ matchedData }) => {
  const {
    image,
    title,
    companyName,

    size,
    reviews,

    ratingAvg,
    downloads,
    id,
  } = matchedData;

  const alreadyInstalled = getDataFromLs().includes(id);
  const [isInstall, setIsInstall] = useState(alreadyInstalled);

  const addLocalStorage = (appId) => {
    saveDataToLs(appId);
      setIsInstall(true);
      toast("App Installed");
  };

  return (
    <div className="flex gap-10 items-center flex-col md:flex-row pb-12 border-b">
      <div className="rounded-tl-4xl rounded-br-4xl min-w-[320px] max-w-[450px] h-[350px] overflow-hidden">
        <img className="h-full w-full object-cover" src={image} alt={title} />
      </div>

      <div className="h-full w-full flex flex-col justify-center items-center md:items-start text-center md:text-left">
        <div className="pb-6 border-b w-full">
          <h1 className="text-[#001931] font-semibold text-3xl">{title}</h1>
          <p className="font-medium text-xl text-[#627382]">
            Developed by <span className="text-purple-500">{companyName}</span>
          </p>
        </div>

        <div className="flex gap-5 md:gap-10 lg:gap-14 my-8">
          <div>
            <FaDownload className="text-3xl text-green-600 mx-auto md:mx-0" />
            <p className="text-[16px] font-normal text-[#001931] my-2">
              Downloads
            </p>
            <h1 className="text-2xl font-black text-[#001931]">
              {downloads} <span>M</span>
            </h1>
          </div>
          <div>
            <FaStar className="text-3xl text-green-600 mx-auto md:mx-0" />
            <p className="text-[16px] font-normal text-[#001931] my-2">
              Average Ratings
            </p>
            <h1 className="text-2xl font-black text-[#001931]">{ratingAvg}</h1>
          </div>
          <div>
            <MdReviews className="text-3xl text-green-600 mx-auto md:mx-0" />
            <p className="text-[16px] font-normal text-[#001931] my-2">
              Total Reviews
            </p>
            <h1 className="text-2xl font-black text-[#001931]">{reviews}+</h1>
          </div>
        </div>

        <button
          onClick={() => addLocalStorage(id)}
          disabled={isInstall}
          className={`btn py-3 px-5 text-white font-semibold text-xl rounded-md transition-colors duration-300 ${
            isInstall
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-purple-800 hover:bg-purple-900"
          }`}
        >
          {isInstall ? "Installed" : `Install Now (${size} MB)`}
        </button>
      </div>
    </div>
  );
};

export default DetailsCard;
