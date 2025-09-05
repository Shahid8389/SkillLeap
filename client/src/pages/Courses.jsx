import React from "react";
import Course from "../components/Course";
import Layout from "../components/Layout";

const Courses = () => {
  return (
    <Layout>
      <div className="xl:px-12 px-10 max-sm:px-4 mt-7 flex max-md:flex-col md:gap-8 gap-6">
        {/* Left Side */}
        <div className="inline-flex flex-col gap-3">
          <div
            className={`border border-gray-300/80 inline-block py-2 pl-4 min-w-72 pr-3.5 rounded shadow`}
          >
            <input
              className="border-gray-500 border rounded-md px-2 py-1 outline-none w-full mt-1.5 mb-2 text-sm"
              type="text"
              placeholder="Search by keyword"
            />

            <p className="pb-2 font-medium">Category</p>

            <div className="flex gap-2">
              <input
                className="cursor-pointer w-4"
                type="checkbox"
                value={"Men"}
              />
              <p>Web Development</p>
            </div>

            <div className="flex gap-2 mt-0.5">
              <input
                className="cursor-pointer w-4"
                type="checkbox"
                value={"Women"}
              />
              <p>Mobile Development</p>
            </div>

            <div className="flex gap-2 mt-0.5">
              <input
                className="cursor-pointer w-4"
                type="checkbox"
                value={"Kids"}
              />
              <p>Digital Marketing</p>
            </div>

            <div className="flex gap-2 mt-0.5">
              <input
                className="cursor-pointer w-4"
                type="checkbox"
                value={"Kids"}
              />
              <p>Graphic Design</p>
            </div>

            <div className="flex gap-2 mt-0.5">
              <input
                className="cursor-pointer w-4"
                type="checkbox"
                value={"Kids"}
              />
              <p>Software Design</p>
            </div>

            {/* Line Break */}
            <div className="h-[0.5px] w-full bg-gray-200 border border-gray-200 mt-4"></div>

            <p className="pb-2 font-medium mt-3">Level</p>

            <div className="flex gap-2">
              <input
                className="cursor-pointer w-4"
                type="checkbox"
                value={"Men"}
              />
              <p>Beginner</p>
            </div>

            <div className="flex gap-2 mt-0.5">
              <input
                className="cursor-pointer w-4"
                type="checkbox"
                value={"Women"}
              />
              <p>Intermediate</p>
            </div>

            <div className="flex gap-2 mt-0.5">
              <input
                className="cursor-pointer w-4"
                type="checkbox"
                value={"Kids"}
              />
              <p>Advance</p>
            </div>

            {/* Line Break */}
            <div className="h-[0.5px] w-full bg-gray-200 border border-gray-200 mt-4"></div>

            <p className="pb-2 font-medium mt-3">Language</p>

            <div className="flex gap-2">
              <input
                className="cursor-pointer w-4"
                type="checkbox"
                value={"Men"}
              />
              <p>English</p>
            </div>

            <div className="flex gap-2">
              <input
                className="cursor-pointer w-4"
                type="checkbox"
                value={"Men"}
              />
              <p>Hindi</p>
            </div>

            <div className="flex gap-2">
              <input
                className="cursor-pointer w-4"
                type="checkbox"
                value={"Men"}
              />
              <p>Spanish</p>
            </div>

            <div className="flex gap-2">
              <input
                className="cursor-pointer w-4"
                type="checkbox"
                value={"Men"}
              />
              <p>German</p>
            </div>

            <div className="flex gap-2">
              <input
                className="cursor-pointer w-4"
                type="checkbox"
                value={"Men"}
              />
              <p>Italian</p>
            </div>

            {/* Line Break */}
            <div className="h-[0.5px] w-full bg-gray-200 border border-gray-200 mt-4"></div>

            <div className="mt-1">
              <button className="cursor-pointer">Clear All Filters</button>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full">
          <div className="flex justify-end">
            <select className="border border-slate-500 text-sm max-sm:text-xs px-1 py-1 rounded-sm text-black outline-none shadow">
              <option value="0">Newest First</option>
              <option value="1">Oldest First</option>
            </select>
          </div>

          <div className="mt-5 grid xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 grid-cols-2 gap-y-4 gap-x-5">
            {<Course />}
            {<Course />}
            {<Course />}
            {<Course />}
            {<Course />}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Courses;
