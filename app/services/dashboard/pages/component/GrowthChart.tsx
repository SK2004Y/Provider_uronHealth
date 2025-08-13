"use client";

import React, { useState, useEffect } from "react";
import { useGetServiceProviderStatsQuery } from "@/redux/features/services/booking/ServiceProvider";
import StatsHeader from "./StatsHeader";
import StatsTable from "./StatsTable";
import GrowthChart from "./GrowthChart";
import Loader from "./Loader";
import EmptyState from "./EmptyState";

const ServiceProviderDashboard = () => {
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    startDate: "",
    endDate: "",
    search: "",
    month: "",
  });

  const { data, isLoading, isError, refetch } =
    useGetServiceProviderStatsQuery(filters);

  // Handle filter change
  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  if (isLoading) return <Loader />;

  if (!data || data.services.length === 0) return <EmptyState />;

  return (
    <div className="w-full px-4 md:px-8 lg:px-16 py-6 bg-gray-50">
      {/* Header with KPIs and filters */}
      <StatsHeader
        data={data}
        filters={filters}
        onFilterChange={handleFilterChange}
      />

      {/* Growth Chart */}
      <div className="mt-6">
        <GrowthChart data={data} />
      </div>

      {/* Services Table */}
      <div className="mt-6">
        <StatsTable
          data={data}
          filters={filters}
          onPageChange={(page) => handleFilterChange({ page })}
        />
      </div>
    </div>
  );
};

export default ServiceProviderDashboard;
