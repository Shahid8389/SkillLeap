import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaChartBar, FaDesktop, FaUserLock } from "react-icons/fa";
import { BsMortarboardFill } from "react-icons/bs";
import { MdLogout } from "react-icons/md";
import { AuthContext } from "../context/Auth";

const UserSidebar = ({ width = 'min-w-72' }) => {
  const { logout } = useContext(AuthContext);

  return (
    <div
      className={`border border-gray-300/80 inline-block py-5 pl-4 ${width} pr-3.5 rounded shadow`}
    >
      <Link to="/account/dashboard" className="flex items-center gap-0.5">
        <FaChartBar size={16} className="me-2 " />
        <p className="font-semibold">Dashboard</p>
      </Link>

      <Link
        to="/account/courses-enrolled"
        className="flex items-center gap-0.5 mt-3.5"
      >
        <BsMortarboardFill size={16} className="me-2" />
        <p className="font-semibold">My Learning</p>
      </Link>

      <Link
        to="/account/my-courses"
        className="flex items-center gap-0.5 mt-3.5"
      >
        <FaDesktop size={16} className="me-2" />
        <p className="font-semibold">My Courses</p>
      </Link>

      <Link to="#" className="flex items-center gap-0.52 mt-3.5">
        <FaUserLock size={16} className="me-2" />
        <p className="font-semibold">Change Password</p>
      </Link>

      <Link
        onClick={logout}
        className="flex items-center gap-0.5 mt-3.5 text-red-500"
      >
        <MdLogout size={16} className="me-2" />
        <button className="font-semibold cursor-pointer">Logout</button>
      </Link>
    </div>
  );
};

export default UserSidebar;
