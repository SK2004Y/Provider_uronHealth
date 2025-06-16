"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useCheckProfileQuery } from "../../../../../redux/features/services/dprofile/profileApi";
import { useRouter } from "next/navigation";
import DoctorProfile from "./component/DoctorProfile";
import GymProfile from "./component/GymProfile";
import DiagnosisProfile from "./component/DiagnosisProfile";
import HospitalProfile from "./component/HospitalProfile";
import RadiologyProfile from "./component/RadiologyProfile";
import ResortProfile from "./component/ResortProfile";
import PatientProfile from "./component/PatientProfile";
import AmbulanceProfile from "./component/AmbulanceProfile";
import MedicineShopProfile from "./component/MedicineProfile";
// ... other imports
const Page = () => {
    const user = useSelector((state) => state.auth.user);
    const router = useRouter();
    //checking profile completed or not 
    const { data, isLoading, isError, refetch } = useCheckProfileQuery({ userId: user?._id, role: user?.role }, { skip: !user?._id || !user?.role } // ✅ wait until user ID and role are present
    );
    console.log(`data is `, data);
    useEffect(() => {
        if (data?.profileCompleted) {
            router.push("/services");
        }
    }, [data]);
    if (isLoading)
        return _jsx("div", { children: "Loading..." });
    if (isError)
        return _jsx("div", { children: "Something went wrong..." });
    console.log(`user is  error`, isError);
    console.log(user?.role, `user role check`);
    const renderProfileComponent = () => {
        switch (user?.role) {
            case "doctor":
                return _jsx(DoctorProfile, {});
            // ... add other role-based forms
            case "gym":
                return _jsx(GymProfile, {});
            case "ambulance":
                return _jsx(AmbulanceProfile, {});
            case "pharmacy":
                return _jsx(MedicineShopProfile, {});
            case "diagnosis":
                return _jsx(DiagnosisProfile, {});
            case "hospital":
                return _jsx(HospitalProfile, {});
            case "radiology":
                return _jsx(RadiologyProfile, {});
            case "resort":
                return _jsx(ResortProfile, {});
            case "patient":
                return (_jsxs(_Fragment, { children: [_jsx("h1", { children: "patient profile" }), _jsx("br", {}), " ", _jsx(PatientProfile, {})] }));
            default:
                if (user?.role === "patient") {
                    router.push("/");
                }
                else {
                    router.push("/services");
                }
        }
    };
    return (_jsx("div", { className: "min-h-screen px-4 py-8 bg-gray-50", children: renderProfileComponent() }));
};
export default Page;
