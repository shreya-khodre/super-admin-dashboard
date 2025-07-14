

import { useState } from "react";
import { FaUser, FaBuilding, FaHome, FaMoneyBill, FaUserPlus } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const [open, setOpen] = useState(true);

  const navItems = [
    { path: "/", label: "Dashboard", icon: <FaHome /> },
    { path: "/users", label: "Users", icon: <FaUser /> },
    { path: "/agency-centers", label: "Agency Centers", icon: <FaBuilding /> },
    { path: "#", label: "Host Center", icon: <FaHome /> },
    { path: "#", label: "Revenue Tracking", icon: <FaMoneyBill /> },
    { path: "#", label: "Create Manager", icon: <FaUserPlus /> },
  ];

  return (
    <>
      {/* Toggle Button (Mobile) */}
      <button
        onClick={() => setOpen(!open)}
        className="text-gray- bg-[#1E293B] p-2 fixed top-4 left-4 z-50 md:hidden rounded"
      >
        ☰
      </button>

      {/* Sidebar */}
      <div className={`bg-[#1E2A38]  text-center text-white p-5 h-screen fixed top-0 z-40 transition-all duration-300
          ${open ? "left-0 w-64" : "-left-64"} md:left-0 md:w-64`}>
        <h2 className="text-2xl font-bold mb-10 text-center">Super Admin</h2>

        <nav className="flex flex-col space-y-2 font-medium text-ceter">
          {navItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) => {
                const isAgencyCenter = item.label === "Agency Center";
                return `flex items-center gap-3 p-2 rounded transition-all duration-200 ${isActive && isAgencyCenter
                    ? "bg-blue-600 text-white font-semibold"
                    : "text-gray-400 hover:bg-[#2D9CDB] hover:text-white"
                  }`;
              }}
              end

            >
              <span>{item.icon}</span>
              <span className="text-sm md:text-base">{item.label}</span>
            </NavLink>
          ))}
        </nav>


      </div>
    </>
  );
};

export default Sidebar;
