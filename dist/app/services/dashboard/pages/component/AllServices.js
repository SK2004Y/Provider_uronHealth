"use client";
import { jsx as _jsx } from "react/jsx-runtime";
//handles all addServices router like radiology,doctor,ambulance,patient
import { useSelector } from "react-redux";
// import AllService from "../../roleSpecificPages/doctor/AllService"
// import ServicesPage from "../../roleSpecificPages/diagnosis/AllServicesPage";
import ServicesPage from "../../roleSpecificPages/diagnosis/AllServices";
const AllServices = () => {
    const user = useSelector((state) => state.auth.user);
    switch (user.role) {
        case "doctor":
            return;
            _jsx(ServicesPage, {});
        case "hospital":
            return _jsx(ServicesPage, {});
        default:
            return _jsx("p", { children: "No notifications available for your role." });
    }
};
export default AllServices;
