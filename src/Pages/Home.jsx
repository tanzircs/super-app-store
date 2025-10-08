import React from "react";
import Banner from "../Components/Banner";
import { useSuperApp } from "../Hooks/useSuperApp";
import Card from "../Components/card";
import { Link } from "react-router";

const Home = () => {
    const { apps } = useSuperApp();
    
    const featureApp = apps.slice(0,8)

  return (
    <>
      <Banner />

      <div className="max-w-[1440px] mx-auto">
        <div className="mt-[70px] space-y-3 mb-6">
          <h1 className="font-bold text-4xl text-center">Trending Apps</h1>
          <p className="text-gray-400 text-center">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>

        <div className="grid p-4 lg:p-0 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featureApp.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>

        <div className="flex  justify-center items-center">
          <Link
            to={"/all-apps"}
            className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white w-40 mt-[40px] h-12"
          >
            Show All
          </Link>
        </div>
      </div>
    </>
  );
};

export default Home;
