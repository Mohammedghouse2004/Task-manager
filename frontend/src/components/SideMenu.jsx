// import React, { useEffect, useState } from "react";
// import axiosInstance from "../utils/axioInstance";
// import { useDispatch, useSelector } from "react-redux";
// import { signOutSuccess } from "../redux/slice/userSlice";
// import { useNavigate } from "react-router-dom";
// import { SIDE_MENU_DATA, USER_SIDE_MENU_DATA } from "../utils/data";

// const SideMenu = ({ activeMenu }) => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const [sideMenuData, setSideMenuData] = useState([]);
//   const { currentUser } = useSelector((state) => state.user);

//   const handleClick = (route) => {
//     if (route === "logout") {
//       handleLogout();
//       return;
//     }
//     navigate(route);
//   };

//   const handleLogout = async () => {
//     try {
//       const res = await axiosInstance.post("/auth/sign-out");
//       if (res.data) {
//         dispatch(signOutSuccess());
//         navigate("/login");
//       }
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     if (currentUser) {
//       setSideMenuData(
//         currentUser.role === "admin"
//           ? SIDE_MENU_DATA
//           : USER_SIDE_MENU_DATA
//       );
//     }
//   }, [currentUser]);

//   return (
//     <div className="w-64 h-full p-5 flex flex-col bg-white/5 backdrop-blur-xl border-r border-white/10">
      
//       <div className="flex flex-col items-center text-center mb-8">
//         <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-blue-400 shadow-lg">
//           <img
//             src={
//               currentUser?.profileImageUrl ||
//               "https://i.pravatar.cc/150?img=12"
//             }
//             alt="profile"
//             className="w-full h-full object-cover"
//           />
//         </div>

//         {currentUser?.role === "admin" && (
//           <span className="mt-2 px-3 py-1 text-xs rounded-full bg-blue-500/20 text-blue-400 border border-blue-400/30">
//             Admin
//           </span>
//         )}

//         <h4 className="mt-3 text-lg font-semibold text-white">
//           {currentUser?.name}
//         </h4>
//         <p className="text-xs text-gray-400">{currentUser?.email}</p>
//       </div>

//       <div className="flex-1 space-y-2">
//         {sideMenuData.map((item, index) => {
//           const isActive = activeMenu === item.label;

//           return (
//             <button
//               key={index}
//               onClick={() => handleClick(item.path)}
//               className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group ${
//                 isActive
//                   ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
//                   : "text-gray-300 hover:bg-white/10 hover:text-white"
//               }`}
//             >
//               <item.icon
//                 className={`text-xl transition ${
//                   isActive ? "scale-110" : "group-hover:scale-110"
//                 }`}
//               />
//               <span className="text-sm font-medium tracking-wide">
//                 {item.label}
//               </span>
//             </button>
//           );
//         })}
//       </div>

//       <button
//         onClick={() => handleClick("logout")}
//         className="mt-6 px-4 py-3 rounded-xl bg-red-500/20 text-red-400 border border-red-400/30 hover:bg-red-500 hover:text-white transition-all duration-300"
//       >
//         Logout
//       </button>
//     </div>
//   );
// };

// export default SideMenu;
import React, { useEffect, useState } from "react";
import axiosInstance from "../utils/axioInstance";
import { useDispatch, useSelector } from "react-redux";
import { signOutSuccess } from "../redux/slice/userSlice";
import { useNavigate } from "react-router-dom";
import { SIDE_MENU_DATA, USER_SIDE_MENU_DATA } from "../utils/data";

const SideMenu = ({ activeMenu }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [sideMenuData, setSideMenuData] = useState([]);
  const { currentUser } = useSelector((state) => state.user);

  // 🔍 DEBUG (check in console)
  console.log("CURRENT USER:", currentUser);
  console.log("PROFILE IMAGE URL:", currentUser?.profileImageUrl);

  const handleClick = (route) => {
    if (route === "logout") {
      handleLogout();
      return;
    }
    navigate(route);
  };

  const handleLogout = async () => {
    try {
      const res = await axiosInstance.post("/auth/sign-out");
      if (res.data) {
        dispatch(signOutSuccess());
        navigate("/login");
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (currentUser) {
      setSideMenuData(
        currentUser.role === "admin"
          ? SIDE_MENU_DATA
          : USER_SIDE_MENU_DATA
      );
    }
  }, [currentUser]);

  // ✅ FINAL IMAGE HANDLING (ALL CASES COVERED)
  const profileImage = currentUser?.profileImageUrl
    ? currentUser.profileImageUrl.startsWith("http")
      ? `${currentUser.profileImageUrl}?t=${Date.now()}`
      : `http://localhost:3000${currentUser.profileImageUrl}?t=${Date.now()}`
    : "https://i.pravatar.cc/150?img=12";
// https://i.pravatar.cc/150?img=12
  return (
    <div className="w-64 h-full p-5 flex flex-col bg-white/5 backdrop-blur-xl border-r border-white/10">

      {/* Profile Section */}
      <div className="flex flex-col items-center text-center mb-8">
        <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-blue-400 shadow-lg">
          <img
            src={profileImage}
            alt="profile"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = "https://i.pravatar.cc/150?img=12";
            }}
          />
        </div>

        {currentUser?.role === "admin" && (
          <span className="mt-2 px-3 py-1 text-xs rounded-full bg-blue-500/20 text-blue-400 border border-blue-400/30">
            Admin
          </span>
        )}

        <h4 className="mt-3 text-lg font-semibold text-white">
          {currentUser?.name}
        </h4>
        <p className="text-xs text-gray-400">
          {currentUser?.email}
        </p>
      </div>

      {/* Menu */}
      <div className="flex-1 space-y-2">
        {sideMenuData.map((item, index) => {
          const isActive = activeMenu === item.label;

          return (
            <button
              key={index}
              onClick={() => handleClick(item.path)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group ${
                isActive
                  ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <item.icon
                className={`text-xl transition ${
                  isActive ? "scale-110" : "group-hover:scale-110"
                }`}
              />
              <span className="text-sm font-medium tracking-wide">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Logout */}
      <button
        onClick={() => handleClick("logout")}
        className="mt-6 px-4 py-3 rounded-xl bg-red-500/20 text-red-400 border border-red-400/30 hover:bg-red-500 hover:text-white transition-all duration-300"
      >
        Logout
      </button>
    </div>
  );
};

export default SideMenu;