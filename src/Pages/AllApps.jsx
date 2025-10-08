import { FaSearch } from "react-icons/fa";
import { useSuperApp } from "../Hooks/useSuperApp";
import Card from "../Components/card";
import { useState } from "react";

const AllApps = () => {


  const { apps } = useSuperApp();



  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = apps.filter((item) =>
    item.title.toLowerCase().trim().includes(searchTerm.toLowerCase().trim())
  );

  return (
    <>

      <div className="mt-[70px] space-y-3">
        <h1 className="font-bold text-4xl text-center">Our All Applications</h1>
        <p className="text-gray-400 text-center">
          Explore all apps on the market developed by us. We code for millions.
        </p>
      </div>


      <div className="mb-5 flex flex-col gap-5 justify-between items-center md:flex-row">
        <h1 className="font-semibold text-2xl text-[#001931]">
          ({filteredData.length}) Apps Found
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


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {
          apps.map((item, i) => (

            <Card item={item} key={i} />
          ))
        }
      </div>



    </>
  );
};

export default AllApps;
