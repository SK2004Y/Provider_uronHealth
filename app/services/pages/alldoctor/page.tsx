//6th
// app/services/pages/alldoctor/page.tsx
"use client";

import React, { useState } from "react";
import { useFetchDoctorsQuery } from "@/redux/features/patients/patientApi";
import SearchAndFilterBar from "../component/SearchAndFilterBar";
import DoctorServiceCard from "../component/DoctorServiceCard";
import Loader from "../../../component/Loader/Loader";

interface SearchCriteria {
  q?: string;
  lat?: number;
  lng?: number;
}

export default function AllDoctorPage() {
  // Local search criteria state
  const [criteria, setCriteria] = useState<SearchCriteria>({});

  // Fetch doctors; `data` is an array (defaulted to `[]` if not yet loaded)
  const {
    data: services = [],
    error,
    isLoading,
    isError,
  } = useFetchDoctorsQuery(criteria);

  // Handler passed to your SearchAndFilterBar
  console.log(`get doctor services`, services);
  const handleSearch = (newC: any) => {
    setCriteria({
      q: newC.query,
      lat: newC.latitude,
      lng: newC.longitude,
    });
  };
  // Loading and error states
  if (isLoading) return <Loader />;
  if (isError)
    return (
      <div className="text-center text-red-600">
        <p>Failed to load services.</p>
        <p>{(error as any)?.data?.message || `Status: ${(error as any)?.status}`}</p>
      </div>
    );

  return (
    <main className="pt-20 bg-gray-100 min-h-screen">
      {/* --- Search & Filter --- */}
      <SearchAndFilterBar onSearch={handleSearch} />

      <h2 className="text-center bg-white shadow ">Doctor Services</h2>
      <section className="max-w-7xl mx-auto px-6 pb-12">
        {/* --- Doctor Cards Grid --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map((service) => (

            console.log(`service is`, service.serviceName),
            <DoctorServiceCard
              key={service._id}

              // map your API's `serviceName` into the `name` prop your card expects
              service={{ ...service, name: service.serviceName }}
              serviceType={service.serviceType}
              onViewDetails={() => console.log("View", service.serviceType)}
              onBook={() => console.log("Book", service.serviceName)}
            />
          ))}
        </div>

        {/* --- No Results Message --- */}
        {services.length === 0 && (
          <p className="text-center text-gray-500 mt-8">
            No services found.
          </p>
        )}
      </section>
    </main>
  );
}

