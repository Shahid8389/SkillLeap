import React from "react";

const Hero = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 pt-20 space-y-5 text-center bg-gradient-to-b from-cyan-50">

      <h1 className="text-xl md:text-3xl text-blue-700/90 font-bold">
        Learn Anything, Anytime, Anywhere
      </h1>

      <p className="text-gray-600 sm:text-sm">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus, id?
        Lorem ipsum dolor sit amet.
      </p>

      <div className="flex items-center font-medium gap-6 mt-2">
        <button className="px-8 py-3 rounded-md text-white bg-blue-600 cursor-pointer">
          Explore Courses
        </button>
      </div>
    </div>
  );
};

export default Hero;
