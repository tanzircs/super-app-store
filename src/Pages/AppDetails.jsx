import { FaDownload, FaStar } from "react-icons/fa6";
import { MdReviews } from "react-icons/md";
import { useParams } from "react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useSuperApp } from "../Hooks/useSuperApp";
import DetailsCard from "../Components/DetailsCard";
import AppNotFound from "../Components/AppNotFound";

const AppDetails = () => {
  const { id: paramId } = useParams();
  const { apps } = useSuperApp();

  const matchedData = apps.find((data) => data.id === Number(paramId));

  if (!matchedData) {
    return (
    //   <div className="flex justify-center items-center h-screen">
    //     <span className="loading loading-spinner loading-lg"></span>
        //   </div>
        <AppNotFound/>
    );
  }

  const {
    description,

    ratings,
  } = matchedData;

  return (
    <div>
      <div className="py-20 max-w-7xl mx-auto ">
        <DetailsCard matchedData={matchedData}></DetailsCard>

        <div className="mx-auto mt-10 pb-12 border-b">
          <h1 className="text-2xl font-semibold text-[#001931] mb-5">
            Ratings
          </h1>
          <div className="w-full h-[340px]">
            <ResponsiveContainer>
              <BarChart data={ratings} layout="vertical">
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={80} />
                <Tooltip />
                <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
                <Bar dataKey="count" fill="#8884d8" barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-10">
          <h1 className="font-semibold text-2xl text-[#001931]">Description</h1>
          <p className="text-xl mt-3 font-normal text-gray-500">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;
