import React from "react";

const Footer = () => {
  return (
    <footer className="pt-20 xl:px-12 px-10 max-sm:px-4">
      <div className="sm:grid sm:grid-cols-[2fr_1fr_1fr] sm:gap-4 max-sm:flex flex-col gap-10 max-sm:text-center pb-8">
        <div className="lg:pr-40 md:pr-16 sm-pr-6 pr-4 max-sm:flex flex-col items-center max-sm:text-center">
          <h1 className="text-3xl font-bold text-blue-500 cursor-pointer">
            SkillLeap
          </h1>
          <p className="pt-3 text-sm">
            We bring together world-class instructors, interactive content, and
            a supportive community to help you achieve your personal and
            professional goals.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-lg">Popular Categories</h3>

          <ul className="pt-2 flex flex-col gap-1">
            <li>
              <a href="#">Digital Marketing</a>
            </li>
            <li>
              <a href="#">Web Development</a>
            </li>
            <li>
              <a href="#">Machine Learning</a>
            </li>
            <li>
              <a href="#">Web Design</a>
            </li>
            <li>
              <a href="#">Logo Design</a>
            </li>
            <li>
              <a href="#">Graphic Design</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-lg">Quick Links</h3>

          <ul className="pt-2 flex flex-col gap-1">
            <li>
              <a href="#">Login</a>
            </li>
            <li>
              <a href="#">Register</a>
            </li>
            <li>
              <a href="#">My Account</a>
            </li>
            <li>
              <a href="#">Courses</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-2 border-t-2 border-gray-400">
        <p className="text-center pb-3">
          Copyright@SkillLeap.com - All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
