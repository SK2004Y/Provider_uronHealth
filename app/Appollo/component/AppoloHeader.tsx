"use client";

import React from "react";
import { Badge } from "../../../components/ui/Bages";
import { FaHospital } from "react-icons/fa";
import { Star } from "lucide-react";

const AppoloHeader = () => {
  return (
    <header className="w-full bg-blue-50 shadow-md px-4 py-3 fixed top-0 left-0 z-50">
      {/* Top Row: Logo Left + Services Right */}
      <div className="flex items-center justify-between">
        <FaHospital className="text-blue-600 text-3xl" />
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 flex items-center ">
          + Services
        </button>
      </div>

      {/* Middle Row: Hospital Name, Location, Rating */}
      <div className="mt-3 flex flex-col sm:flex-row justify-between text-sm text-gray-700">
        <div className="flex flex-col justify-center">
          <h1 className="text-xl font-bold text-gray-800">Apollo Hospital</h1>
     
        </div>
        
      </div>

      
    </header>
  );
};

export default AppoloHeader;
  
