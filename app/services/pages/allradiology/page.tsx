"use client";

import React, { useEffect, useState } from "react";
import { useFetchRadiologyQuery } from "@/redux/features/patients/patientApi";
import SearchAndFilterBar from "../component/SearchAndFilterBar";
import RadiologyServiceCard from "../component/RadiologyServiceCard";
import Loader from "../../../component/Loader/Loader";
import Pagination from "@/app/utils/common/Pagination";
import toast from "react-hot-toast";

interface SearchCriteria {
  q?: string;
  lat?: number;
  lng?: number;
}

// 🟩 Default Pagination Settings
const DEFAULT_LIMIT = 6;

export default function AllRadiologyPage() {
  // 🔹 Filter Criteria
  const [criteria, setCriteria] = useState<SearchCriteria>({});

  // 🔹 Pagination
  const [page, setPage] = useState(1);
  const limit = DEFAULT_LIMIT;

  // 🔹 Fetch data from Redux Toolkit query with pagination and filters
  const { data, error, isLoading, isError,isSuccess } = useFetchRadiologyQuery({
    ...criteria,
    page,
    limit,
  });




 console.log(`issuccess`,isSuccess)
  
  // 🔹 Fallbacks
  const services = data?.services || [];
  const totalPages = data?.totalPages || 1;
  console.log("Total Pages:", totalPages);
  console.log(`data radiology`, services);
  console.log(`data is radiology not services`,data)
  // 🔹 Handle filter/search bar submit
  const handleSearch = (newC: any) => {
    setPage(1); // Reset to page 1 on new search
    setCriteria({
      q: newC.query,
      lat: newC.latitude,
      lng: newC.longitude,
    });
  };

  // 🔹 Loading state
  if (isLoading) return <Loader />;

  // 🔹 Error state
  if (isError)
    return (
      <div className="text-center text-red-600 pt-20">
        <p>Failed to load radiology services.</p>
        <p>
          {(error as any)?.data?.message || `Status: ${(error as any)?.status}`}
        </p>
      </div>
    );

  // 🔹 UI Render
  return (
    <main className="sm:pt-20 bg-gradient-to-b from-blue-50 via-white to-gray-100 min-h-screen">
      {/* 🔍 Search Bar */}
      <SearchAndFilterBar onSearch={handleSearch} />

      {/* 🧾 Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-blue-800">Radiology Services</h2>
        <p className="text-sm text-gray-500 mt-2">
          Find the best imaging and diagnostic services near you
        </p>
      </div>

      {/* 📦 Service Cards */}
      <section className="max-w-7xl mx-auto px-6 pb-12">
        {services.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <RadiologyServiceCard
                key={service._id}
                service={service}
                onBook={() => console.log("Book", service.serviceName)}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-8">
            No radiology services found.
          </p>
        )}
      </section>

      {/* 🔢 Pagination */}
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={(newPage) => setPage(newPage)}
      />
    </main>
  );
}
