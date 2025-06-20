"use client"
import React from "react";
import Image from "next/image";

interface Props {
  title: string;
  description: string;
  image: string;
}

const ServiceCard = ({ title, description, image }: Props) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-4">
      <Image
        src={image}
        alt={title}
        width={400}
        height={300}
        className="w-full h-48 object-cover rounded-lg"
      />
      <div className="mt-4">
        <h3 className="text-xl font-semibold text-blue-700">{title}</h3>
        <p className="text-gray-600 text-sm mt-2">{description}</p>
      </div>
    </div>
  );
};

export default ServiceCard;
