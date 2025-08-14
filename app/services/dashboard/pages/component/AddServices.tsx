"use client";
//handles all addServices router like radiology,doctor,ambulance,patient

import { useSelector } from "react-redux";
import { store } from "@/redux/store";
// import DoctorNotifications from "./DoctorNotifications";
// import RadiologyNotifications from "./RadiologyNotifications";
import DoctorAddServiceForm from "../../roleSpecificPages/doctor/AddService";
import DiagnosisAddServiceForm from "../../roleSpecificPages/diagnosis/AddServices";
// import AllService from "../../roleSpecificPages/doctor/AllService"
import ServicesPage from "../../roleSpecificPages/doctor/AllServicesPage";
import HospitalServiceForm from "../../roleSpecificPages/hospital/AddService";
import PathlogyServiceForm from "../../roleSpecificPages/pathology/AddServices";

import AmbulanceServiceForm from "../../roleSpecificPages/ambulance/AddService";
import {} from "../../roleSpecificPages/diagnosis/AddServices";
import RadiologyServiceForm from "../../roleSpecificPages/radiology/AddService";
import ClinicServiceForm from "../../roleSpecificPages/clinic/ClinicAddService";
import ProfessionalServiceForm from "../../roleSpecificPages/professional/AddService";
import PharmacyServiceForm from "../../roleSpecificPages/pharmacy/AddService";
import ResortServiceForm from "../../roleSpecificPages/resort/AddServices";
import WellnessTourServiceForm from "../../roleSpecificPages/wellness/AddService";
import E_ClinicServiceForm from "../../roleSpecificPages/E_Clinic/AddService";
import GymAddServiceForm from "../../roleSpecificPages/gym/AddService";
const AddService = () => {
  const user = useSelector((state: store) => state.auth.user);
  const role = user?.role || localStorage.getItem("role");

  switch (role) {
    case "doctor":
      return (
        <>
          <ServicesPage />{" "}
        </>
      );
    case "hospital":
      return <HospitalServiceForm />;
    case "clinic":
      return <ClinicServiceForm />;

    case "practitioner":
      return <ProfessionalServiceForm />;

    case "e_clinic":
      return <E_ClinicServiceForm />;
    case "ambulance":
      return <AmbulanceServiceForm />;

    case "radiology":
      return <RadiologyServiceForm />;

    case "pathology":
      return <PathlogyServiceForm />;
    case "pharmacy":
      return <PharmacyServiceForm />;

    case "resort":
      return <ResortServiceForm />;
    case "wellness":
      return <WellnessTourServiceForm />;
    case "diagnosis":
      return <DiagnosisAddServiceForm />;

      case "gym":
        return <GymAddServiceForm/>

    default:
      return <p>No notifications available for your role.</p>;
  }
};

export default AddService;
