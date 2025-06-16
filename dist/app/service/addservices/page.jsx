"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//handles all addServices router like radiology,doctor,ambulance,patient
var react_redux_1 = require("react-redux");
// import DoctorNotifications from "./DoctorNotifications";
// import RadiologyNotifications from "./RadiologyNotifications";
// import DoctorAddServiceForm from "../../roleSpecificPages/doctor/AddService";
// import DiagnosisAddServiceForm from "../../roleSpecificPages/diagnosis/AddServices";
// // import AllService from "../../roleSpecificPages/doctor/AllService"
// import ServicesPage from "../../roleSpecificPages/doctor/AllServicesPage";
var AddServices_1 = require("@/app/services/dashboard/roleSpecificPages/diagnosis/AddServices");
var AddServices_2 = require("../../../app/services/dashboard/roleSpecificPages/diagnosis/AddServices");
var router_1 = require("next/router");
var react_hot_toast_1 = require("react-hot-toast");
var AddService = function () {
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    var router = (0, router_1.useRouter)();
    switch (user.role) {
        case "doctor":
            return (<>
          <AddServices_1.default /> <br />
          <br />
          <br />
        
          <h1 className="text-black text-center bg-red-400">AllServices</h1>
        </>);
        case "hospital":
            return <AddServices_2.default />;
        default:
            return (<>
          <h1 className="text-red-500 text-center">
            You are not authorized to add services
          </h1>
          <button onClick={function () {
                    react_hot_toast_1.default.error("You are not authorized to add services");
                    router.push("/services");
                }} className="bg-blue-500 text-white px-4 py-2 rounded">
            Go Back
          </button>
        </>);
    }
};
exports.default = AddService;
