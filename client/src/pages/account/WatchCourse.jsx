import React, { useState } from "react";
import { Line } from "rc-progress";
import Layout from "../../components/Layout";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { assets } from "../../assets/assets";
import { MdSlowMotionVideo } from "react-icons/md";

const WatchCourse = () => {
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (index) => {
    setOpenSections((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <Layout>
      <div className="grid grid-cols-[2fr_1fr] gap-5 mt-10 mx-10">
        {/* Left bar - video */}
        <div className="">
          <div className="min-h-60">
            <video className="w-full h-[50dvh] object-cover" controls muted>
              <source src="movie.mp4" type="video/mp4" />
              <source src="movie.ogg" type="video/ogg" />
              Your browser does not support the video tag.
            </video>
          </div>

          <div className="flex items-center justify-between mt-3">
            <h2 className="font-semibold text-2xl">Introduction</h2>

            <button className="flex items-center gap-1 py-1 px-3 bg-emerald-600 rounded-lg text-white cursor-pointer">
              Mark as complete
              <span>
                <IoMdCheckmarkCircleOutline size={20} />
              </span>
            </button>
          </div>

          <div className="mt-6 border-t border-gray-200">
            <p className="text-sm pt-2">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illo,
              impedit?
            </p>
          </div>
        </div>

        {/* Right bar - info */}
        <div className="border border-gray-200 bg-white mb-2 rounded shadow h-fit py-6">
          <div className="px-3">
            <h2 className="font-medium text-sm">
              Web Development Crash Course
            </h2>
            {/* To show the progress bar */}
            <Line
              className="bg-gray-300 rounded-full h-[0.40rem] w-[100%] mt-3"
              strokeWidth={4}
              percent={50}
              strokeColor="#0faf37"
            />
            <p className="mt-0.5 text-sm">50% complete</p>
          </div>

          {/* For the toggle and main title */}
          <div
            onClick={() => toggleSection(0)}
            className="flex items-center justify-between px-2 pt-4 cursor-pointer select-none gap-2"
          >
            <div className="flex items-center gap-2">
              <img
                className={`transform transition-transform ${
                  openSections[0] ? "rotate-180" : ""
                }`}
                src={assets.down_arrow_icon}
                alt="arrow_icon"
              />

              <h3 className="text-sm">Web Development basics</h3>
            </div>
          </div>

          <div
            className={`overflow-hidden transition-all ease-in-out duration-100 ${
              openSections[0] ? "h-fit" : "max-h-0"
            }`}
          >
            <ul className="list-none pt-2 text-gray-600 px-1.5 text-sm flex flex-col gap-2">
              <li className="flex items-center gap-1.5 cursor-pointer">
                <span className="pt-0.5">
                  <MdSlowMotionVideo size={15} />
                </span>
                Lorem ipsum dolor sit amet.
              </li>
              <li className="flex items-center gap-1.5 cursor-pointer">
                <span className="pt-0.5">
                  <MdSlowMotionVideo size={15} />
                </span>
                Lorem ipsum dolor sit amet.
              </li>
              <li className="flex items-center gap-1.5 cursor-pointer">
                <span className="pt-0.5">
                  <MdSlowMotionVideo size={15} />
                </span>
                Lorem ipsum dolor sit amet.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default WatchCourse;
