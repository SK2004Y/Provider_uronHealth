"use client"
import React from "react";
import ServiceCard from "./ServiceCard";

const services = [
  {
    title: "Radiology",
    description: "CT, MRI, X-ray scans with AI-enhanced reports.",
    image: "/assests/radiology.jpg",
  },
  {
    title: "Pathology",
    description: "Accurate lab test reports within 24 hours.",
    image: "/assests/pathology.png",
  },
  {
    title: "Ambulance",
    description: "Book 24/7 emergency and ICU-equipped ambulances.",
    image: "/assests/ambulance.png",
  },
  {
    title: "Resort Stay",
    description: "Relaxing wellness resorts for post-recovery stays.",
    image: "/assests/resort.jpg",
  },
  {
    title: "Diagnosis",
    description: "Get preliminary checks & symptom-based advice.",
    image: "/assests/diagnosis.png",
  },
  {
    title: "Home Healthcare",
    description: "Nursing, physiotherapy, and eldercare at your doorstep.",
    image: "/assests/homeservice.png",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-700 text-center mb-10">
          Our Key Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <ServiceCard key={idx} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
