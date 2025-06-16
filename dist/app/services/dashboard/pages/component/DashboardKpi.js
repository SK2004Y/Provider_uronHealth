"use client";
import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
//handles all addServices router like radiology,doctor,ambulance,patient
import { useSelector } from "react-redux";
// import AllService from "../../roleSpecificPages/doctor/AllService"
import DoctorServiceStats from "../../roleSpecificPages/doctor/DashboardKpi";
const AllDashboardKpi = () => {
    const user = useSelector((state) => state.auth.user);
    switch (user.role) {
        case "doctor":
            return (_jsx(_Fragment, { children: _jsx(DoctorServiceStats, {}) }));
        case "hospital":
            return _jsx(DoctorServiceStats, {});
        default:
            return _jsx("p", { children: "No notifications available for your role." });
    }
};
export default AllDashboardKpi;
