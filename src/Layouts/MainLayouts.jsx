import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';

const MainLayouts = () => {
    return (
      <div className='flex flex-col min-h-screen'>
        <Navbar></Navbar>
        <div className='flex-1'>
          <Outlet />
        </div>
        <Footer></Footer>
      </div>
    );
};

export default MainLayouts;