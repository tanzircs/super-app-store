// import { FaApple, FaGooglePlay } from "react-icons/fa";
import appStore from "../assets/appStore.png";
import heroBottomImg from "../assets/hero.png";
import playStore from "../assets/playStore.png";

const Banner = () => {
  return (
    <>
      <div className="flex flex-col justify-center items-center pt-20 bg-[#f5f5f5] ">
        <h1 className="text-7xl font-bold text-center">
          We Build <br />
          <span className="text-purple-600 ">Productive</span> Apps
        </h1>
        <p className="max-w-[1000px] text-center pt-4 pb-8">
          At Super App Store, we craft innovative apps designed to make everyday
          life simpler, smarter, and more exciting.Our goal is to turn your
          ideas into digital experiences that truly make an impact.
        </p>

        <div className="flex space-x-4 mb-10">
          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            className="flex items-center space-x-2 border rounded-lg px-4 py-2 hover:bg-gray-100 transition"
          >
            <img className="w-10" src={appStore} alt="" />
            <div className="text-left">
              <p className="text-xs">Download on</p>
              <p className="text-sm font-semibold">App Store</p>
            </div>
          </a>

          <a
            href="https://play.google.com/store"
            target="_blank"
            className="flex items-center space-x-2 border rounded-lg px-4 py-2 hover:bg-gray-100 transition"
          >
            <img className="w-10" src={playStore} alt="" />
            <div className="text-left">
              <p className="text-xs">Get it on</p>
              <p className="text-sm font-semibold">Play Store</p>
            </div>
          </a>
        </div>

        <div>
          <img src={heroBottomImg} alt="" />
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] w-full flex justify-center items-center flex-col text-white min-h-[300px] space-y-6 max-sm:p-5">
        <h1 className="text-2xl lg:text-[50px] font-bold text-center">
          Trusted by Millions, Built for You
        </h1>

        <div className="flex space-x-30 max-sm:space-x-0 max-sm:space-y-10  text-center max-sm:flex-col">
          <div className="space-y-1">
            <h1 className="text-sm text-gray-300">Total DOwnloads</h1>
            <h1 className="font-bold text-4xl">19.6M</h1>
            <h1 className="text-sm text-gray-300">21% More Than Last Month</h1>
          </div>
          <div className="space-y-1">
            <h1 className="text-sm text-gray-300">Total Reviews</h1>
            <h1 className="font-bold text-4xl">906K</h1>
            <h1 className="text-sm text-gray-300">46% more than last month</h1>
          </div>
          <div className="space-y-1">
            <h1 className="text-sm text-gray-300">Active Apps</h1>
            <h1 className="font-bold text-4xl">132+</h1>
            <h1 className="text-sm text-gray-300">31 more will Launch</h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;
