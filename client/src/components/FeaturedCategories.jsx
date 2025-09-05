import React from "react";

const FeaturedCategories = () => {
  return (
    <section className="mt-16 xl:px-12 px-10 max-sm:px-4">
      <div>
        <h1 className="font-semibold text-2xl">Explore Categories</h1>
        <p className="text-sm">
          Discover categories designed to help you excel in your professional
          and personal growth.
        </p>
      </div>

      <div className="mt-6 grid lg:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-y-4 gap-x-5">
        <h3 className="bg-white shadow-[1px_2px_8px_rgba(0,0,0,0.2)] py-2 px-3 rounded">
          <a href="#">Web Development</a>
        </h3>
        <h3 className="bg-white shadow-[1px_2px_8px_rgba(0,0,0,0.2)] py-2 px-3 rounded">
          <a href="#">Mobile Development</a>
        </h3>
        <h3 className="bg-white shadow-[1px_2px_8px_rgba(0,0,0,0.2)] py-2 px-3 rounded">
          <a href="#">Digital Marketing</a>
        </h3>
        <h3 className="bg-white shadow-[1px_2px_8px_rgba(0,0,0,0.2)] py-2 px-3 rounded">
          <a href="#">Graphic Design</a>
        </h3>
        <h3 className="bg-white shadow-[1px_2px_8px_rgba(0,0,0,0.2)] py-2 px-3 rounded">
          <a href="#">Software Design</a>
        </h3>
        <h3 className="bg-white shadow-[1px_2px_8px_rgba(0,0,0,0.2)] py-2 px-3 rounded">
          <a href="#">Content Writing</a>
        </h3>
        <h3 className="bg-white shadow-[1px_2px_8px_rgba(0,0,0,0.2)] py-2 px-3 rounded">
          <a href="#">Fiance</a>
        </h3>
        <h3 className="bg-white shadow-[1px_2px_8px_rgba(0,0,0,0.2)] py-2 px-3 rounded">
          <a href="#">Graphic Design</a>
        </h3>
      </div>
    </section>
  );
};

export default FeaturedCategories;
