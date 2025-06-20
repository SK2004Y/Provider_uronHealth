"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="w-full bg-blue-50 py-16 px-6 text-center mt-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-4">
          Your One-Stop Health & Wellness Service Provider
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-6">
          From diagnosis to comfort — discover the best Radiology, Pathology,
          Ambulance, Resorts, and more.
        </p>
        <Button className="text-white bg-blue-600 hover:bg-blue-700 text-lg px-6 py-3 rounded-full">
          Explore Services
        </Button>
        <div className="mt-10">
          <Image
            src="/assests/pharmacyhero.png"
            alt="Hero"
            width={640}
            height={426}
            className="mx-auto rounded-xl shadow-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
