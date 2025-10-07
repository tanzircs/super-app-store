import React from "react";
import Banner from "../Components/Banner";
import { useSuperApp } from "../Hooks/useSuperApp";
import Card from "../Components/card";

const Home = () => {
    const { apps } = useSuperApp();
    
    const featureApp = apps.slice(0,8)

  return (
    <>
      <Banner />


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-5">
        {featureApp.map((item) => (
          <div key={item.id} className="border p-4 rounded shadow">
            <img
              src={item.image}
              alt={item.title}
              className="w-[300px] h-[300px] object-cover mb-2"
            />
            <h2 className="font-bold text-lg">{item.title}</h2>
            <p className="text-gray-600">{item.description}</p>
            <p className="text-sm mt-1">
              Downloads: {item.downloads.toLocaleString()}
            </p>
            <p className="text-sm">Rating: {item.ratingAvg}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Home;
