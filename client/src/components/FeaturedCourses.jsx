import React from "react";
import Course from "./Course";

const FeaturedCourses = () => {
  return (
    <section className="mt-16 xl:px-12 px-10 max-sm:px-4">
      <div>
        <h1 className="font-semibold text-2xl">Featured Courses</h1>
        <p className="text-sm">
          Discover courses designed to help you excel in your professional and
          personal growth.
        </p>
      </div>

      <div className="mt-5 grid lg:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-y-4 gap-x-5">
        {<Course />}
        {<Course />}
        {<Course />}
        {<Course />}
        {<Course />}
      </div>
    </section>
  );
};

export default FeaturedCourses;
