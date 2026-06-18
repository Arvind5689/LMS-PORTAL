import React from "react";
import HeroSection from "../../components/users/HeroSection";
import Categories from "../../components/Categories/Categories";
import PopularCourses from "../../components/users/PopularCourses";
import Testimonials from "../../components/users/Testimonials";


const HomePage = () => {
  return (
    <>
      <HeroSection />
      <Categories />
      <PopularCourses />
      <Testimonials />
    
    </>
  );
};



export default HomePage;