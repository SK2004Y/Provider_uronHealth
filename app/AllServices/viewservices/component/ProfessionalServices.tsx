"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination as SwiperPagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useState } from "react";

interface ClinicServiceProps {
  service: IClinicServices;
}

const ProfessionalServiceDetails = ({ service }: ClinicServiceProps) => {
  const [showFullDescription, setShowFullDescription] = useState(false);

  const {
    serviceName,
    description,
    category,
    mode,
    estimatedPrice,
    image = [],
    homeServicePrice,
    onlineServicePrice,
    e_clinicServicePrice,
    hybridServicePrice,
    location,
    isAvailable,
  } = service;

  return (
    <section className="max-w-6xl mx-auto px-4 py-10 mt-15">
      {/* 🔹 Heading */}
      <h1 className="text-3xl sm:text-4xl font-bold text-[#05668D] mb-8  pt-10">
        Professional Service: {service?.serviceName}
      </h1>

      {/* 🔹 Two-column layout for desktop / stacked on mobile */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left: Image / Swiper */}
        <div className="w-full lg:w-1/2">
          {image.length > 1 ? (
            <Swiper
              spaceBetween={10}
              slidesPerView={1}
              navigation
              pagination={{ clickable: true }}
              modules={[Navigation, SwiperPagination]}
            >
              {image.map((img, index) => (
                <SwiperSlide key={index}>
                  <Image
                    src={img.url}
                    width={800}
                    height={400}
                    alt={`Image ${index + 1}`}
                    className="rounded-xl object-cover w-full h-64 sm:h-80 shadow"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <Image
              src={image[0]?.url || "/assests/clinic.png"}
              width={800}
              height={400}
              alt="Service"
              className="rounded-xl object-cover w-full h-64 sm:h-80 shadow"
            />
          )}
        </div>

        {/* Right: Details */}
        <div className="w-full lg:w-1/2 bg-white rounded-lg shadow-md p-6 space-y-6">
          {/* 🔸 Service Name */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Service Name
            </h2>
            <p className="text-gray-600">{serviceName}</p>
          </div>

          {/* 🔸 Description */}
          {description && (
            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                Description
              </h2>
              <p className="text-gray-600">
                {showFullDescription
                  ? description
                  : description.length > 150
                  ? `${description.slice(0, 150)}...`
                  : description}
              </p>
              {description.length > 150 && (
                <button
                  onClick={() => setShowFullDescription(!showFullDescription)}
                  className="mt-1 text-sm text-[#028090] font-medium hover:underline"
                >
                  {showFullDescription ? "Read Less" : "Read More"}
                </button>
              )}
            </div>
          )}

          {/* 🔸 Category */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Category</h2>
            <p className="text-gray-600">{category}</p>
          </div>

          {/* 🔸 Modes & Pricing */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Available Modes & Pricing
            </h2>
            <ul className="list-disc pl-5 text-gray-600 space-y-1">
              {mode?.includes("home") && <li>🏠 Home: ₹{homeServicePrice}</li>}
              {mode?.includes("hybrid") && (
                <li>🔁 Hybrid: ₹{hybridServicePrice}</li>
              )}
              {mode?.includes("e-clinic") && (
                <li>🏥 e-Clinic: ₹{e_clinicServicePrice}</li>
              )}
              {mode?.includes("online") && (
                <li>💻 Online: ₹{onlineServicePrice}</li>
              )}
            </ul>
          </div>

          {/* 🔸 Estimated Price */}
          {estimatedPrice && (
            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                Estimated Price
              </h2>
              <p className="text-gray-600">₹{estimatedPrice}</p>
            </div>
          )}

          {/* 🔸 Location */}
          {location && (
            <div>
              <h2 className="text-xl font-semibold text-gray-800">Location</h2>
              <p className="text-gray-600">
                {location.address}, {location.city}, {location.state} -{" "}
                {location.pincode}
              </p>
            </div>
          )}

          {/* 🔸 Availability */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Availability
            </h2>
            <p
              className={`font-semibold ${
                isAvailable ? "text-green-600" : "text-red-600"
              }`}
            >
              {isAvailable ? "Available" : "Not Available"}
            </p>
          </div>

          {/* 🔸 Book Button */}
          <div className="text-center pt-4">
            <button className="bg-[#02B2AF] hover:bg-[#058080] text-white px-6 py-3 rounded-lg font-medium transition">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfessionalServiceDetails;
