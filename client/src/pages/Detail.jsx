import React from "react";
import Layout from "../components/Layout";
import { assets } from "../assets/assets";

const Detail = () => {
  return (
    <Layout>
      <div className="flex md:flex-row flex-col-reverse gap-10 relative items-start justify-between xl:px-12 px-10 max-sm:px-4 pt-12 text-left">
        <div className="absolute top-0 left-0 w-full h-section-height -z-10 bg-gradient-to-b from-cyan-50"></div>

        {/* left column */}
        <div className="max-w-xl z-10 text-gray-700">
          <h1 className="text-2xl font-semibold text-gray-800">
            Web Development Bootcamp 2025
          </h1>

          <div className="flex items-center gap-6 mt-3">
            <p className="pt-0.5 pb-1 px-3 bg-blue-600 font-semibold rounded-lg text-white text-sm">Programming</p>

            {/* review and ratings */}
            <div className="flex items-center space-x-1 text-sm">
              <div className="flex">
                {[...Array(5)].map((_, index) => (
                  <img
                    className="w-3.5 h-3.5"
                    key={index}
                    src={assets.star}
                    alt="star"
                  />
                ))}
              </div>

              <p className="text-blue-600">5.0</p>
            </div>
          </div>

          <div className="flex items-center gap-12 lg:gap-16 mt-6">
            <div className="flex flex-col">
              <h3>Level</h3>
              <h4 className="font-bold">Advance</h4>
            </div>

            <div className="flex flex-col">
              <h3>Students</h3>
              <h4 className="font-bold">150,000</h4>
            </div>

            <div className="flex flex-col">
              <h3>Language</h3>
              <h4 className="font-bold">English</h4>
            </div>
          </div>

          <div className="mt-12 text-sm md:text-default">
            <h3 className="text-xl font-semibold text-gray-900">Overview</h3>

            <p className="pt-3">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Distinctio unde commodi dolore amet impedit dolorem eveniet nihil,
              architecto sint voluptatum, doloremque cumque delectus esse
              ratione.
            </p>

            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Voluptatum iure repellendus dolor laboriosam veniam dolores
              assumenda explicabo culpa amet molestias.
            </p>
          </div>

          <div className="pt-10 text-sm md:text-default">
            <h2 className="text-xl font-semibold text-gray-900">
              What you will learn
            </h2>

            <ul className="pt-2 text-sm md:text-default list-none text-gray-500">
              <li>
                <span className="text-green-600 font-bold mr-1">&#10003;</span>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Est,
                vero!.
              </li>
              <li>
                <span className="text-green-600 font-bold mr-1">&#10003;</span>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Est,
                vero!.
              </li>
              <li>
                <span className="text-green-600 font-bold mr-1">&#10003;</span>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Est,
                vero!.
              </li>
            </ul>
          </div>
        </div>

        {/* right column */}
        <div className="max-w-course-card z-10 shadow-custom-card rounded-t md:rounded-none overflow-hidden bg-white min-w-[300px] lg:min-w-[400px] md:min-w-[300px] sm:min-w-[250px] border border-gray-100 shadow-lg">
          <div className="p-5">
            <div className="flex gap-3 items-center pt-2">
              <p className="text-gray-800 md:text-3xl text-2xl font-semibold">
                $100
              </p>

              <p className="md:text-lg text-gray-500 line-through">$200</p>

              <p className="md:text-lg text-gray-500">5% off</p>
            </div>

            <button className="md:mt-6 mt-4 w-full py-2.5 rounded bg-blue-600 text-white font-medium">
              Buy Now
            </button>

            <div className="pt-6">
              <p className="md:text-xl text-lg font-medium text-gray-800">
                This course includes
              </p>

              <ul className="ml-4 pt-2 text-sm md:text-default list-disc text-gray-800">
                <li>Full Lifetime access.</li>
                <li>Access on mobile and TV.</li>
                <li>Certificate of completion.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Detail;
