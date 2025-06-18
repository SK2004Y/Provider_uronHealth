"use client";

import React, { useState } from "react";
import { useFetchRadiologyQuery } from "@/redux/features/patients/patientApi"; // <-- replace with your actual query
import SearchAndFilterBar from "../component/SearchAndFilterBar";
import RadiologyServiceCard from "../component/RadiologyServiceCard"; // <-- your custom card
import Loader from "../../../component/Loader/Loader";

interface SearchCriteria {
  q?: string;
  lat?: number;
  lng?: number;
}

export default function AllRadiologyPage() {
  const [criteria, setCriteria] = useState<SearchCriteria>({});

  const {
    data: services = [],
    error,
    isLoading,
    isError,
  } = useFetchRadiologyQuery(criteria); // <-- change this line to match your API

  const handleSearch = (newC: any) => {
    setCriteria({
      q: newC.query,
      lat: newC.latitude,
      lng: newC.longitude,
    });
  };

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <div className="text-center text-red-600 pt-20">
        <p>Failed to load radiology services.</p>
        <p>
          {(error as any)?.data?.message || `Status: ${(error as any)?.status}`}
        </p>
      </div>
    );

  return (
    <main className="sm:pt-20 bg-red-400 bg-gradient-to-b from-blue-50 via-white to-gray-100 ">
      {/* Search Bar */}
      <SearchAndFilterBar onSearch={handleSearch} />

      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-blue-800">Radiology Services</h2>
        <p className="text-sm text-gray-500 mt-2">
          Find the best imaging and diagnostic services near you
        </p>
        
      </div>

      {/* Service Cards */}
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
    </main>
  );
}
