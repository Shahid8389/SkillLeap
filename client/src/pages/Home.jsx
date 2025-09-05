import React from "react";
import Layout from "../components/Layout";
import Hero from "../components/Hero";
import FeaturedCategories from "../components/FeaturedCategories";
import FeaturedCourses from "../components/FeaturedCourses";

const Home = () => {
  return (
    <Layout>
      <Hero />
      <FeaturedCategories />
      <FeaturedCourses />
    </Layout>
  );
};

export default Home;
