import Navbar from '../Components/Navbar';
import { Outlet, useLocation } from 'react-router';
import Footer from '../Components/Footer';
import { useEffect, useState } from 'react';
import { ToastContainer } from 'react-toastify';

const MainLayouts = () => {

 const location = useLocation();
 const [loading, setLoading] = useState(false);

 useEffect(() => {
   setLoading(true);
   const timer = setTimeout(() => {
     setLoading(false);
   }, 200);

   return () => clearTimeout(timer);
 }, [location]);


    return (
      <div className="flex flex-col min-h-screen">
        <Navbar></Navbar>
        <div className="flex-1">
          <main className="flex-grow relative  mb-10">
            {loading && (
              <div className="absolute inset-0 flex justify-center items-center bg-white/70 backdrop-blur-sm z-50">
                <span className="loading loading-spinner loading-lg text-primary"></span>
              </div>
            )}

            <Outlet />
          </main>
        </div>
        <Footer></Footer>
        <ToastContainer/>
      </div>
    );
};

export default MainLayouts;