"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import DoctorAddServiceForm from "@/app/services/dashboard/roleSpecificPages/diagnosis/AddServices";
import DiagnosisAddServiceForm from "../../dashboard/roleSpecificPages/diagnosis/AddServices";
import { useSelector } from "react-redux";
const AddService = () => {
    const user = useSelector((state) => state.auth.user);
    switch (user.role) {
        case "doctor":
            return (_jsxs(_Fragment, { children: [_jsx("br", {}), _jsx("br", {}), _jsx("br", {}), _jsx("br", {}), _jsx("br", {}), _jsx(DoctorAddServiceForm, {}), " ", _jsx("br", {})] }));
        case "hospital":
            return _jsx(DiagnosisAddServiceForm, {});
        default:
            return (_jsx(_Fragment, { children: _jsx("h1", { className: "text-red-500 text-center h-full mt-30", children: "Please login to add services" }) }));
    }
};
export default AddService;
