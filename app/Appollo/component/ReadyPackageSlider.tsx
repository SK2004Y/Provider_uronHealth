// Step 3: ReadyPackageSlider
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const packages = [
  {
    title: "Basic Dental Package",
    description: "Includes Consultation + Scaling + Polishing",
    image: "/assests/resort.jpg",
  },
  {
    title: "Women Wellness Package",
    description: "Includes Gynae Checkup + Scan + Diet Consultation",
    image: "/assests/clinic.png",
  },
  {
    title: "Senior Citizen Package",
    description: "Includes General Checkup + ECG + Physiotherapy",
    image: "/images/senior.jpg",
  },
];

const ReadyPackageSlider = () => {
  return (
    <div className="relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={24}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 1 },
          1024: { slidesPerView: 2 },
        }}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop
        className="group"
      >
        {packages.map((pkg, index) => (
          <SwiperSlide key={index}>
            <div className="border rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 bg-white">
              <img
                src={pkg.image}
                alt={pkg.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold text-blue-700 mb-2">
                  {pkg.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{pkg.description}</p>
                <button className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm">
                  View Details
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Style Swiper built-in navigation arrows */}
      <style jsx global>{`
        .swiper-button-prev,
        .swiper-button-next {
          color: #2563eb; /* Tailwind blue-600 */
          width: 2rem;
          height: 2rem;
          font-weight: bold;
        }

        .swiper-button-prev::after,
        .swiper-button-next::after {
          font-size: 1.5rem;
        }
      `}</style>
    </div>
  );
};

export default ReadyPackageSlider;
