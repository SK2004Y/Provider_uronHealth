"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
//handles all addServices router like radiology,doctor,ambulance,patient
import { useSelector } from "react-redux";
import DiagnosisAddServiceForm from "../../roleSpecificPages/diagnosis/AddServices";
// import AllService from "../../roleSpecificPages/doctor/AllService"
import ServicesPage from "../../roleSpecificPages/doctor/AllServicesPage";
const AddService = () => {
    const user = useSelector((state) => state.auth.user);
    switch (user.role) {
        case "doctor":
            return _jsxs(_Fragment, { children: [_jsx(ServicesPage, {}), " "] });
        case "hospital":
            return _jsx(DiagnosisAddServiceForm, {});
        case "radiology":
            return _jsx(RadiologyAddServiceForm, {});
        default:
            return _jsx("p", { children: "No notifications available for your role." });
    }
};
export default AddService;
