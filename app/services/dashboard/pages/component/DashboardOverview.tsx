"use client";

import React,{useEffect, useState} from "react";
import { Users, ShoppingCart, CreditCard, CheckCircle, TrendingUp } from "lucide-react";
import { useGetServiceProviderStatsQuery, } from "@/redux/features/services/booking/ServiceProvider";


interface OverviewCardProps {
  title: string;
  count: number;
  icon: React.ReactNode;
  bgColor: string;
}

 export const OverviewCard: React.FC<OverviewCardProps> = ({
  title,
  count,
  icon,
  bgColor,
}) => {
  return (
    <div
      className={`flex items-center p-6 rounded-xl shadow-lg ${bgColor} text-white transition-transform transform hover:scale-105`}
    >
      <div className="p-4 bg-white/20 rounded-full mr-4">{icon}</div>
      <div>
        <p className="text-sm opacity-80">{title}</p>
        <h2 className="text-2xl font-bold mt-1">{count}</h2>
      </div>
    </div>
  );
};

const DashboardOverview: React.FC = () => {

   const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [search, setSearch] = useState("");
  
    const { data, isLoading, isError, refetch } = useGetServiceProviderStatsQuery(
      { page, limit, startDate, endDate, search }
    );
  
   useEffect(() => {
     refetch();
   }, [page, limit, startDate, endDate, search, refetch]);


   console.log(`services dashbaord data`,data);
 const overviewData = [
   {
     title: "Total Services",
     count: data?.totalServices || 0,
     icon: <Users size={20} />,
     bgColor: "bg-blue-500",
   },
   {
     title: "Growth %",
     count: data?.growthPercentage || 0,
     icon: <TrendingUp size={20} />, // Icon for growth
     bgColor: "bg-purple-500", // Distinct color for growth metric
   },
   {
     title: "Total Bookings",
     count: data?.totalBookings || 0,
     icon: <ShoppingCart size={20} />,
     bgColor: "bg-green-500",
   },
   {
     title: "Pending Payments",
     count: data?.pendingPayments || 0,
     icon: <CreditCard size={20} />,
     bgColor: "bg-red-500", // Red for urgency
   },
 ];
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
        {overviewData.map((item, index) => (
          <OverviewCard
            key={index}
            title={item.title}
            count={item.count}
            icon={item.icon}
            bgColor={item.bgColor}
          />
        ))}
      </div>
      </>
  );
};

export default DashboardOverview;

























  