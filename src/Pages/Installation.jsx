import { useEffect, useState } from "react";
import { FaArrowDown } from "react-icons/fa6";
import InstallCard from "../Components/InstallCard";
import { getDataFromLs, removeFromLs } from "../utilities/LocalStorage";
import { useSuperApp } from "../Hooks/useSuperApp";

const Installation = () => {
  const { apps } = useSuperApp();
  const [installedApp, setInstalledApp] = useState([]);


  useEffect(() => {

    const storedData = getDataFromLs();

    const filteredData = apps.filter((data) => storedData.includes(data.id));

    setInstalledApp(filteredData);
  }, [apps]); 

     const [sortItem, setSortItem] = useState("");
    
    const data = getDataFromLs();
    
     const matchedData = apps?.filter((item) => data.includes(item.id)) || [];

    
    
    const sortOrder = () => {
 
  if (sortItem === "asc") {
    return [...matchedData].sort((a, b) => a.downloads - b.downloads);
  } else if (sortItem === "dsc") {
    return [...matchedData].sort((a, b) => b.downloads - a.downloads);
  } else {
    return matchedData;
  }
    };
    
       console.log(sortOrder);
    
  const handleRemove = (id) => {

    removeFromLs(id);

   
    const remainingApps = installedApp.filter(
      (currentApp) => currentApp.id !== id
    );


    setInstalledApp(remainingApps);
  };

  return (
    <div className="mt-[70px] space-y-3">
      <h1 className="font-bold text-4xl text-center">Your Installed Apps</h1>
      <p className="text-gray-400 text-center max-sm:mb-3 p-4 lg:p-0">
        Explore All Trending Apps on the Market developed by us
      </p>

      <div className="max-w-[1440px] mx-auto ">
        <div className="flex items-center justify-between mb-5">
          <h1 className="font-semibold text-[#001931] text-2xl p-4 lg:p-0">
            {installedApp.length} Apps Found
          </h1>
          <div className="dropdown dropdown-end p-4 lg:p-0">
            <label className="form-control w-full max-w-xs">
              <select
                className="select select-bordered font-semibold"
                value={sortItem}
                onChange={(e) => setSortItem(e.target.value)}
              >
                <option value="none">Sort by Size</option>
                <option value="asc">Low to High</option>
                <option value="dsc">High to Low</option>
              </select>
            </label>
          </div>
        </div>

        <div>
          {sortOrder().map((app) => (
            <InstallCard key={app.id} app={app} handleRemove={handleRemove} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Installation;
