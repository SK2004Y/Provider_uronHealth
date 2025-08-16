


//2nd 
"use client";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { store } from "../../../redux/store";
import { useRouter } from "next/navigation";

// Import all profile components...
import GymProfile from "./component/GymProfile";
import DiagnosisProfile from "./component/DiagnosisProfile";
import HospitalProfile from "./component/HospitalProfile";
import RadiologyProfile from "./component/RadiologyProfile";
import ResortProfile from "./component/ResortProfile";
import PatientProfile from "./component/PatientProfile";
import MedicineShopProfile from "./component/MedicineProfile";
import PathologyProfile from "../selling/component/complete_profile/component/PathologyProfile";
import WellnessTourProfile from "../selling/component/complete_profile/component/WellNessTourProfile";
import ClinicProfile from "../selling/component/complete_profile/component/ClinicProfile";
import E_ClinicProfile from "../selling/component/complete_profile/component/E_ClinicProfile";
import PractitionerProfile from "../selling/component/complete_profile/component/PractitionerProfile";
import AmbulanceProfile from "../selling/component/complete_profile/component/AmbulanceProfile";

const Page = () => {
  const user = useSelector((state: store) => state.auth.user);
  const router = useRouter();

  const [role, setRole] = useState<string | null>(null);

  // ✅ Load role from localStorage only in browser
  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    setRole(storedRole||user?.role );
  }, []);

  const renderProfileComponent = () => {
    switch (role) {
      case "gym":
        return <GymProfile />;
      case "ambulance":
        return <AmbulanceProfile/>;
      case "pharmacy":
        return <MedicineShopProfile />;
      case "diagnostic":
        return <DiagnosisProfile />;
      case "hospital":
        return <HospitalProfile />;
      case "clinic":
        return <ClinicProfile />;
      case "E_Clinic":
        return <E_ClinicProfile />;
      case "practitioner":
        return <PractitionerProfile />;
      case "radiology":
        return <RadiologyProfile />;
      case "pathology":
        return <PathologyProfile />;
      case "resort":
        return <ResortProfile />;
      case "wellnessCenter":
        return <WellnessTourProfile />;
      case "patient":
        return (
          <>
            <h1>patient profile</h1>
            <br />
            <PatientProfile />
          </>
        );
      default:
        if (user?.role === "patient") {
          router.push("/");
        } else {
          router.push("/services");
        }
    }
  };

  return (
    <div className="min-h-screen px-4 py-8 bg-gray-50">
      {role ? renderProfileComponent() : <p>Loading...</p>}
    </div>
  );
};

export default Page;