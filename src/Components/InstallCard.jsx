import React from "react";
import downloadIcon from "../assets/icon-downloads.png";
import ratingIcon from "../assets/icon-ratings.png";
import { toast } from "react-toastify";

const InstallCard = ({ app, handleRemove }) => {
  

    const handleUninstall = (id) => {
        handleRemove(id);
        toast("App Uninstalled");
}

  return (
    <div className="p-3 bg-white flex justify-between items-center rounded mt-5 border-2 rounded-lg border-purple-800">
      <div className="flex items-center space-x-3">
        <img className="w-[80px] h-[70px]" src={app.image} alt="sdf" />
        <div className="space-y-2">
          <h1 className="font-bold">{app.title}</h1>
          <div className="flex space-x-5">
            <div className="flex items-center space-x-1 text-[#00D390]">
              <img className="h-[16px] w-[16px]" src={downloadIcon} alt="" />
              <p>{app.downloads} M</p>
            </div>
            <div className="flex items-center space-x-1 text-orange-500">
              <img className="h-[16px] w-[16px]" src={ratingIcon} alt="" />
              <p>{app.ratingAvg}</p>
            </div>
            <div>
              <p>{app.size} MB</p>
            </div>
          </div>
        </div>
      </div>
      <div>
        <button
          onClick={() => handleUninstall(app.id)}
          className="btn bg-purple-800 text-white"
        >
          Uninstall
        </button>
      </div>
    </div>
  );
};

export default InstallCard;
