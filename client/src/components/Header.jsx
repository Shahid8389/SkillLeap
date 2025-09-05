import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  return (
    <nav className="flex items-center justify-between border-b border-gray-200 shadow xl:px-12 px-10 max-sm:px-4 xl:py-3 py-2.5">
      <div className="flex items-center gap-10">
        <h1
          onClick={() => navigate("/")}
          className="text-3xl max-sm:text-2xl font-bold text-blue-500 cursor-pointer"
        >
          SkillLeap
        </h1>

        <ul className="md:flex hidden flex-row gap-4">
          <NavLink to="/courses" className="flex flex-col items-center">
            <p>All Courses</p>
            <span className="border-b-2 border-slate-900 w-2/4 hidden"></span>
          </NavLink>
        </ul>
      </div>

      <button className="bg-blue-600 text-white px-5 py-2 rounded-lg cursor-pointer">
        My Account
      </button>

    </nav>
  );
};

export default Header;
