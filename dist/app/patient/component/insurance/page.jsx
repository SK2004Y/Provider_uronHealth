"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var fa_1 = require("react-icons/fa");
var InsurancePage = function () {
    return (<div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex justify-center items-center px-4 py-10">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-8">
        <div className="flex items-center space-x-3 mb-6">
          <fa_1.FaShieldAlt className="text-blue-600 text-3xl"/>
          <h1 className="text-3xl font-bold text-blue-700">
            Insurance Information
          </h1>
        </div>

        <p className="text-gray-600 mb-6">
          Upload your insurance card or policy details. This helps us verify
          your coverage and ensure a smoother experience during your visits.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="border rounded-lg p-4 flex items-center space-x-4 shadow hover:shadow-md transition">
            <fa_1.FaFileMedical className="text-4xl text-green-600"/>
            <div>
              <h3 className="font-semibold text-lg">Policy Number:</h3>
              <p className="text-sm text-gray-500">Not uploaded</p>
            </div>
          </div>

          <div className="border rounded-lg p-4 flex items-center space-x-4 shadow hover:shadow-md transition">
            <fa_1.FaFileMedical className="text-4xl text-indigo-600"/>
            <div>
              <h3 className="font-semibold text-lg">Provider Name:</h3>
              <p className="text-sm text-gray-500">Not uploaded</p>
            </div>
          </div>
        </div>

        <div className="border-2 border-dashed border-blue-400 rounded-lg p-6 flex flex-col items-center justify-center bg-blue-50">
          <fa_1.FaCloudUploadAlt className="text-5xl text-blue-500 mb-3"/>
          <p className="text-gray-600 mb-2">
            Drag & drop or click to upload your insurance document
          </p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Upload Insurance
          </button>
        </div>

        <div className="mt-6 text-sm text-gray-500 text-center">
          Your insurance information is secure and only visible to authorized
          personnel.
        </div>
      </div>
    </div>);
};
exports.default = InsurancePage;
