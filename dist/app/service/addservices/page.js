"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
//handles all addServices router like radiology,doctor,ambulance,patient
import { useSelector } from "react-redux";
// import DoctorNotifications from "./DoctorNotifications";
// import RadiologyNotifications from "./RadiologyNotifications";
// import DoctorAddServiceForm from "../../roleSpecificPages/doctor/AddService";
// import DiagnosisAddServiceForm from "../../roleSpecificPages/diagnosis/AddServices";
// // import AllService from "../../roleSpecificPages/doctor/AllService"
// import ServicesPage from "../../roleSpecificPages/doctor/AllServicesPage";
import DoctorAddServiceForm from "@/app/services/dashboard/roleSpecificPages/diagnosis/AddServices";
import DiagnosisAddServiceForm from "../../../app/services/dashboard/roleSpecificPages/diagnosis/AddServices";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
const AddService = () => {
    const user = useSelector((state) => state.auth.user);
    const router = useRouter();
    switch (user.role) {
        case "doctor":
            return (_jsxs(_Fragment, { children: [_jsx(DoctorAddServiceForm, {}), " ", _jsx("br", {}), _jsx("br", {}), _jsx("br", {}), _jsx("h1", { className: "text-black text-center bg-red-400", children: "AllServices" })] }));
        case "hospital":
            return _jsx(DiagnosisAddServiceForm, {});
        default:
            return (_jsxs(_Fragment, { children: [_jsx("h1", { className: "text-red-500 text-center", children: "You are not authorized to add services" }), _jsx("button", { onClick: () => {
                            toast.error("You are not authorized to add services");
                            router.push("/services");
                        }, className: "bg-blue-500 text-white px-4 py-2 rounded", children: "Go Back" })] }));
    }
};
export default AddService;
