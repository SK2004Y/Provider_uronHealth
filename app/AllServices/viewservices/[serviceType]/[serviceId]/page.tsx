"use client"
import React  from "react";
import { useParams } from "next/navigation";
import ServiceDetailView from "../../component/ServiceDetailView";
import { useGetServicByTypeAndIdQuery } from "@/redux/features/patients/patientApi";
import Loader from "@/app/component/Loader/Loader";
import { string } from "yup";

import RadiologyServiceDetails from "../../component/RadiologyServiceDetails";
import ResortServiceDetails from "../../component/ResortServiceDetails";
import ClinicServiceDetails from "../../component/ClinicServiceDetails";
import HospitalServiceDetails from "../../component/HospitalServiceCard";
import ProfessionalServiceDetails from "../../component/ProfessionalServices";
import PathlogyServiceForm from "@/app/services/dashboard/roleSpecificPages/pathology/AddServices";




 const Page = () => {


    const { serviceType , serviceId} = useParams();


    const id=serviceId as string;
    console.log(`viewdetails services `,id,serviceType)

    const { data, isLoading, isError } = useGetServicByTypeAndIdQuery({
      serviceType,
      id,
    });


    console.log(`services details `,data);

    if(isLoading) return <Loader/>
    if(isError||!data?.service) return <div>Service not found</div>
    return (
      <div>
        {serviceType === "radiology" && (
          <RadiologyServiceDetails service={data.service} />
        )}

        {serviceType === "resort" && (
          <ResortServiceDetails service={data.service} />
        )}

        {serviceType === "clinic" && (
          <ClinicServiceDetails service={data.service} />
        )}

        {serviceType === "hospital" && (
          <HospitalServiceDetails service={data.service} />
        )}
        {serviceType === "professional" && (
          <ProfessionalServiceDetails service={data.service} />
        )}
        {serviceType === "pathology" && (
          <PathlogyServiceForm service={data.service} />
        )}
      </div>
    );
}

export default Page;