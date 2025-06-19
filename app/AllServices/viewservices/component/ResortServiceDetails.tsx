"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Image from "next/image";

interface ImageData {
  url: string;
  public_id: string;
}

interface VideoData {
  url: string;
  public_id: string;
}

interface IResortServices {
  userId: string;
  category: string;
  serviceName: string;
  price: number;
  priceDays: number;
  estimatedPrice?: number;
  image?: ImageData[];
  video?: VideoData[];
  description: string;
  reviews?: any;
  socialLink?: any[];
  isAvailable?: boolean;
  lead?: boolean;
  location?: {
    type: "Point";
    coordinates?: [number, number];
    city?: string;
    state?: string;
    pincode?: string;
    address?: string;
    landmark?: string;
  };
  serviceType?: string;
}

const ResortServiceDetails = ({ service }: { service: IResortServices }) => {
  const images = service?.image || [];
  const videos = service?.video || [];

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 mt-10 ">
      <h1 className="text-2xl font-bold text-cyan-700 mb-4 pl-10 pt-10">
        Resort Service: {service?.serviceName}
      </h1>
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10 grid md:grid-cols-2 gap-8">
        {/* 🔹 Image/Slider */}
        <div className="w-full">
          {images.length > 1 ? (
            <Swiper spaceBetween={10} slidesPerView={1}>
              {images.map((img, index) => (
                <SwiperSlide key={index}>
                  <Image
                    src={img.url}
                    width={400}
                    height={250}
                    alt={`Image ${index + 1}`}
                    className="rounded-xl object-cover shadow"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <Image
              src={images[0]?.url || "/assests/resort.jpg"}
              width={400}
              height={250}
              alt={`services`}
              className="rounded-xl object-cover shadow"
            />
          )}

          {/* 🔹 Only show if videos exist */}
          {videos.length > 1 && (
            <div className="mt-6 space-y-4">
              <h3 className="text-xl font-semibold text-gray-800">Videos</h3>
              {videos.map((vid, idx) => (
                <video
                  key={idx}
                  controls
                  className="w-full rounded-xl shadow border"
                >
                  <source src={vid.url} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              ))}
            </div>
          )}
        </div>

        {/* 🔹 Details */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-blue-700 mb-2">
              {service?.serviceName || "Unnamed Service"}
            </h1>
            <p className="text-gray-600 mb-4">
              {service?.description || "No description provided."}
            </p>

            <div className="space-y-2 text-sm text-gray-700">
              <p>
                <span className="font-semibold">Category:</span>{" "}
                {service?.category || "N/A"}
              </p>
              <p>
                <span className="font-semibold">Price (Per Day):</span> ₹
                {service?.price?.toLocaleString?.() || "N/A"}
              </p>
              <p>
                <span className="font-semibold">Days:</span>{" "}
                {service?.priceDays || "N/A"}
              </p>
              <p>
                <span className="font-semibold">Estimated Price:</span> ₹
                {service?.estimatedPrice?.toLocaleString?.() || "N/A"}
              </p>
              <p>
                <span className="font-semibold">Available:</span>{" "}
                {service?.isAvailable ? "Yes" : "No"}
              </p>
              <p>
                <span className="font-semibold">Location:</span>{" "}
                {service?.location?.address
                  ? `${service.location.address}, ${service.location.city}, ${service.location.state} - ${service.location.pincode}`
                  : "Not specified"}
              </p>
            </div>
          </div>

          {/* 🔹 Book Now */}
          <button
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow"
            onClick={() => alert(`Book Now: ${service?.serviceName}`)}
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResortServiceDetails;
