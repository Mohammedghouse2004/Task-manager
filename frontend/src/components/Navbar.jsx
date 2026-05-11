import React, { useState } from "react";
import { MdClose, MdMenu } from "react-icons/md";
import SideMenu from "./SideMenu";

const Navbar = ({ activeMenu }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);

  return (
    <>
      <div className="sticky top-0 z-50 backdrop-blur-md bg-white/5 border-b border-white/10 px-6 py-4 flex items-center justify-between">

        <div className="flex items-center gap-3">
          <button
            className="lg:hidden text-gray-300 hover:text-white transition"
            onClick={() => setOpenSideMenu(true)}
          >
            <MdMenu className="text-2xl" />
          </button>

          <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            TaskFlow
          </h2>
        </div>

        <div className="text-sm text-gray-300 hidden sm:block">
          Welcome back 👋
        </div>

      </div>

      {openSideMenu && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpenSideMenu(false)}
          />

          <div className="relative z-50 w-72 h-full bg-slate-900 border-r border-white/10 shadow-xl">
            <button
              className="absolute top-4 right-4 text-gray-300 hover:text-white"
              onClick={() => setOpenSideMenu(false)}
            >
              <MdClose className="text-2xl" />
            </button>

            <div className="pt-16">
              <SideMenu activeMenu={activeMenu} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;