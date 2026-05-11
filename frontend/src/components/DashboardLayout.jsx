import React from "react";
import { useSelector } from "react-redux";
import Navbar from "./Navbar";
import SideMenu from "./SideMenu";

const DashboardLayout = ({ children, activeMenu }) => {
  const { currentUser } = useSelector((state) => state.user);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">

      <div className="sticky top-0 z-50 backdrop-blur-md bg-white/5 border-b border-white/10">
        <Navbar activeMenu={activeMenu} />
      </div>

      <div className="flex h-[calc(100vh-64px)] overflow-hidden">

        {currentUser && (
          <div className="hidden lg:block w-64 border-r border-white/10 bg-white/5 backdrop-blur-xl">
            <SideMenu activeMenu={activeMenu} />
          </div>
        )}

        {/* FIXED CONTENT AREA */}
        <div className="flex-1 overflow-y-auto px-6 py-6 lg:px-10 lg:py-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardLayout;