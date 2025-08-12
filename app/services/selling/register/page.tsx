"use client";
import React from "react";
import { useRouter } from "next/navigation";

const roles = [
  { display: "Pharmacy", value: "pharmacy" },
  { display: "Practitioner", value: "practitioner" },
  { display: "Clinic", value: "clinic" },
  { display: "E_Clinic", value: "E_Clinic" },
  { display: "Pathology", value: "pathology" },
  { display: "Radiology", value: "radiology" },
  { display: "Resort", value: "resort" },
  { display: "Wellness Tour Operator", value: "wellnessCenter" }, // only this stored in localStorage
  { display: "Hospital", value: "hospital" },
  { display: "Gym", value: "gym" },
  { display: "Diagnosis", value: "diagnosis" },
  { display: "Ambulance", value: "ambulance" },
];

const Page = () => {
  const router = useRouter();

  const handleSelectRole = (roleValue: string) => {
    localStorage.setItem("selectedRole", roleValue);
    router.push(`/services/selling/register/${encodeURIComponent(roleValue)}`);
  };

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Register as a</h1>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {roles.map((role) => (
            <div
              key={role.value}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer transition duration-300 text-center"
              onClick={() => handleSelectRole(role.value)}
            >
              <h2 className="text-xl font-semibold">{role.display}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page;
