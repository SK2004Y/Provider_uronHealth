"use client";
import Link from "next/link";
import React from "react";
import { VscWorkspaceTrusted } from "react-icons/vsc";

const WelcomeAfterProfile = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-2xl shadow-lg border border-gray-200 sm:px-8 lg:px-12">
      <div className="flex items-center justify-center w-20 h-20 mb-6 rounded-full bg-green-100 text-green-600 shadow-inner">
        <VscWorkspaceTrusted className="text-4xl" />
      </div>
      <h2 className="text-3xl font-bold text-gray-800 sm:text-4xl">
        Welcome to <span className="text-green-600">UronHealth</span>
      </h2>
      <p className="mt-3 text-gray-600 text-lg max-w-2xl">
        Your profile information has been successfully submitted. 🎉
      </p>
      <p className="mt-2 text-gray-500 text-sm sm:text-base max-w-lg">
        Our team is currently verifying your details. Once verified, your data
        will appear in the dashboard.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <button
          disabled
          className="bg-green-500 text-white px-6 py-2 rounded-full text-sm font-medium shadow hover:bg-green-600 transition disabled:opacity-70"
        >
          Awaiting Verification...
        </button>
        <Link href="/services/dashboard">
          <button className="bg-white text-blue-600 border border-blue-600 hover:bg-blue-50 font-semibold py-2 px-6 rounded-full shadow-sm transition duration-300">
            Go to Dashboard
          </button>
        </Link>
      </div>
    </div>
  );
};

export default WelcomeAfterProfile;
