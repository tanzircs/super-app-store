import { FaSearch } from "react-icons/fa";
import { useSuperApp } from "../Hooks/useSuperApp";
import Card from "../Components/card";
import { useEffect, useState } from "react";
import Error from "./Error";
import AppNotFound from "../Components/AppNotFound";

const AllApps = () => {
  const { apps } = useSuperApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [searchData, setSearchData] = useState([]);
  const [isSearching, setIsSearching] = useState(true);

  useEffect(() => {
    setIsSearching(true);
    const timer = setTimeout(() => {
      const sourceApps = apps || [];
      const searchTrim = searchTerm.trim().toLowerCase();

      if (searchTrim) {
        const searchResult = sourceApps.filter((data) =>
          data.title.toLowerCase().includes(searchTrim)
        );
        setSearchData(searchResult);
      } else {
        setSearchData(sourceApps);
      }
      setIsSearching(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, apps]);

  return (
    <>
      <div className="max-w-[1440px] mx-auto">
        <div className="mt-[70px] space-y-3 mb-10 p-4 lg:p-0">
          <h1 className="font-bold text-4xl text-center">
            Our All Applications
          </h1>
          <p className="text-gray-400 text-center">
            Explore all apps on the market developed by us. We code for
            millions.
          </p>
        </div>

        <div className="mb-5 flex flex-col gap-5 justify-between items-center md:flex-row ">
          <h1 className="font-semibold text-2xl text-[#001931]">
            ({searchData.length}) Apps Found
          </h1>

          <div className="flex border ps-4 rounded-md border-[#D2D2D2] items-center justify-center min-w-[400px] text-[#627382]">
            <FaSearch />
            <input
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full min-h-[44px] ps-2 outline-none"
              type="text"
              name="search"
              placeholder="Search App"
            />
          </div>
        </div>

        {isSearching ? (
          <div className="absolute inset-0 flex justify-center items-center bg-white/70 backdrop-blur-sm z-50">
            <span className="loading loading-spinner loading-lg text-primary"></span> 
          </div>
        ) : searchData.length > 0 ? (
          <div className="grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-16 ">
            {searchData.map((item, i) => (
              <Card item={item} key={i} />
            ))}
          </div>
        ) : (
          <AppNotFound/>
        )}
      </div>
    </>
  );
};

export default AllApps;
