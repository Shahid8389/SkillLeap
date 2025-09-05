import React from "react";
import { assets } from "../assets/assets";
import { Link, useNavigate } from "react-router-dom";

const Course = ({ title, level, enrolled }) => {
  const navigate = useNavigate();

  return (
    <div
      className="border border-gray-400/60 pb-2 overflow-hidden rounded shadow"
      onClick={() => scrollTo(0, 0)}
    >
      <img
        className="w-full"
        src={assets.course_1_thumbnail}
        alt="course_thumbnail"
      />

      <div className="py-2 px-2 text-left">
        <h3 className="text-base font-semibold">
          The complete 2025 Web Development Bootcamp
        </h3>

        <div className="flex items-center gap-x-4 pt-1.5 flex-wrap">
          <div className="flex items-center gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="bi bi-briefcase"
              viewBox="0 0 16 16"
            >
              <path d="M6.5 1A1.5 1.5 0 0 0 5 2.5V3H1.5A1.5 1.5 0 0 0 0 4.5v8A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 14.5 3H11v-.5A1.5 1.5 0 0 0 9.5 1zm0 1h3a.5.5 0 0 1 .5.5V3H6v-.5a.5.5 0 0 1 .5-.5m1.886 6.914L15 7.151V12.5a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5V7.15l6.614 1.764a1.5 1.5 0 0 0 .772 0M1.5 4h13a.5.5 0 0 1 .5.5v1.616L8.129 7.948a.5.5 0 0 1-.258 0L1 6.116V4.5a.5.5 0 0 1 .5-.5" />
            </svg>

            <p className="text-gray-500">Advance</p>
          </div>

          <div className="flex items-center gap-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="bi bi-people"
              viewBox="0 0 16 16"
            >
              <path d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1zm-7.978-1L7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002-.014.002zM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4m3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6.936 9.28a6 6 0 0 0-1.23-.247A7 7 0 0 0 5 9c-4 0-5 3-5 4q0 1 1 1h4.216A2.24 2.24 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816M4.92 10A5.5 5.5 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275ZM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0m3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4" />
            </svg>

            <p className="text-gray-500">10</p>
          </div>

          <div className="flex items-center gap-1">
            <img className="w-3.5 h-3.5" src={assets.star} />
            <p className="text-gray-500">5.0</p>
          </div>
        </div>

        <div className="h-[0.5px] w-full bg-gray-300 border border-gray-300 mt-4"></div>

        <div className="flex items-center justify-between mt-2">
          <p className="text-base font-semibold text-gray-800">$50</p>

          <button
            onClick={() => navigate("/detail")}
            className="bg-blue-600 text-white px-3 py-1.5 rounded text-sm cursor-pointer"
          >
            Read More
          </button>
        </div>
      </div>
    </div>
  );
};

export default Course;
