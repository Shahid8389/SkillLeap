import React from "react";
import Layout from "../../components/Layout";
import UserSidebar from "../../components/UserSidebar";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="xl:px-12 px-10 max-sm:px-4 mt-7 flex max-md:flex-col md:gap-6 gap-6">
        {/* Left Side */}
        <div className="inline-flex flex-col gap-3">
          <UserSidebar />
        </div>

        {/* Right Side */}
        <div className="w-full flex flex-wrap gap-5 items-center">
          <div className="flex items-center gap-3 shadow border border-gray-500 p-4 w-56 rounded-md">
            <div>
              <p className="text-2xl font-medium text-gray-700">0</p>

              <p className="text-base text-gray-900">Sales</p>
            </div>
          </div>

          <div className="flex items-center gap-3 shadow border border-gray-500 p-4 w-56 rounded-md">
            <div>
              <p className="text-2xl font-medium text-gray-700">0</p>

              <p className="text-base text-gray-900">Enrolled Users</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 shadow border border-gray-500 p-4 w-56 rounded-md">
            <div>
              <p className="text-2xl font-medium text-gray-700">0</p>

              <p className="text-base text-gray-900">Active Courses</p>
            </div>

            <button
              onClick={() => navigate("/courses")}
              className="cursor-pointer text-left font-medium"
            >
              View Courses
            </button>

          </div>
          
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
