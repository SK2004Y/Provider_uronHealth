"use client"; //use because clients in app folder
import React from "react"
import Heading from "./utils/Heading";

import Hero from "./services/components/Hero/Hero";
import ServicesSection from "./services/components/Hero/ServiceSection";





const Page = () => {


  return (
    <div>
   
      <Heading
        // title in header
        title="UronHealth"
        description="Elearning is a platform for students to learn and get help from teachers"
        keywords="Programming ,MERN, Redux,Machine Learning"
      />


<Hero />
    <ServicesSection/>

      
    </div>
  );
};

export default Page;
