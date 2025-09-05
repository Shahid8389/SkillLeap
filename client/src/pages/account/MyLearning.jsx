import React from "react";
import UserSidebar from "../../components/UserSidebar";
import Layout from "../../components/Layout";
import CourseEnrolled from "../../components/CourseEnrolled";

const MyLearning = () => {
  return (
    <Layout>
      <div className="xl:px-12 px-10 max-sm:px-4 mt-7 flex max-md:flex-col md:gap-8 gap-6">
        {/* Left Side */}
        <div className="inline-flex flex-col gap-3">
          <UserSidebar />
        </div>

        {/* Right Side */}
        <div className="w-full">
          <div className="mt-5 grid xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 grid-cols-2 gap-y-4 gap-x-5">
            {<CourseEnrolled />}
            {<CourseEnrolled />}
            {<CourseEnrolled />}
            {<CourseEnrolled />}
            {<CourseEnrolled />}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MyLearning;
