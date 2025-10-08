import { useEffect, useState } from "react";
import { FaArrowDown } from "react-icons/fa6";
import InstallCard from "../Components/InstallCard";
import { getDataFromLs } from "../utilities/LocalStorage";
import { useSuperApp } from "../Hooks/useSuperApp";

const Installation = () => {
  const { apps } = useSuperApp();
  const [installedApp, setInstalledApp] = useState([]);

  useEffect(() => {
    const storedData = getDataFromLs();
    const filteredData = apps.filter((data) => storedData.includes(data.id));
    setInstalledApp(filteredData);
  }, [apps]);

  return (
    <div className="mt-[70px] space-y-3">
      <h1 className="font-bold text-4xl text-center">Your Installed Apps</h1>
      <p className="text-gray-400 text-center max-sm:mb-3">
        Explore All Trending Apps on the Market developed by us
      </p>

      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-5">
          <h1 className="font-semibold text-[#001931] text-2xl">
            {installedApp.length} Apps Found
          </h1>
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn m-1">
              Sort By Size <FaArrowDown />
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
            >
              <li>
                <a>Item 1</a>
              </li>
              <li>
                <a>Item 2</a>
              </li>
            </ul>
          </div>
        </div>

        <div>
          {installedApp.map((app) => (
            <InstallCard
              key={app.id}
              appData={app}
              installedApp={installedApp}
              setInstalledApp={setInstalledApp}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Installation;
