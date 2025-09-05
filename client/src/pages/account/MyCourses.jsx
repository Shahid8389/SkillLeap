import React from "react";
import Layout from "../../components/Layout";
import EditCourse from "../../components/EditCourse";
import UserSidebar from "../../components/UserSidebar";

const MyCourses = () => {
  return (
    <Layout>
      <div className="xl:px-12 px-10 max-sm:px-4 mt-7 flex max-md:flex-col md:gap-8 gap-6">
        {/* Left Side */}
        <div className="inline-flex flex-col gap-3">
          <UserSidebar />
        </div>

        {/* Right Side */}
        <div className="w-full">
          <div className="flex justify-end">
            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg cursor-pointer">
              Create
            </button>
          </div>

          <div className="mt-5 grid xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 grid-cols-2 gap-y-4 gap-x-5">
            {<EditCourse />}
            {<EditCourse />}
            {<EditCourse />}
            {<EditCourse />}
            {<EditCourse />}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MyCourses;
