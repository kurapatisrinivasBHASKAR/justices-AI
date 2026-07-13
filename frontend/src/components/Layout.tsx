import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout = () => {
  return (
    <div className="flex min-h-screen bg-dark-900 font-sans text-gray-100">
      <Sidebar />
      <div className="flex-grow ml-64 flex flex-col h-screen overflow-hidden">
        {/* Main Content Area */}
        <main className="flex-grow overflow-y-auto no-scrollbar">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
