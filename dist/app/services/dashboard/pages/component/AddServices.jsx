"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//handles all addServices router like radiology,doctor,ambulance,patient
var react_redux_1 = require("react-redux");
var AddServices_1 = require("../../roleSpecificPages/diagnosis/AddServices");
// import AllService from "../../roleSpecificPages/doctor/AllService"
var AllServicesPage_1 = require("../../roleSpecificPages/doctor/AllServicesPage");
var AddService = function () {
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    switch (user.role) {
        case "doctor":
            return <><AllServicesPage_1.default /> </>;
        case "hospital":
            return <AddServices_1.default />;
        case "radiology":
            return <RadiologyAddServiceForm />;
        default:
            return <p>No notifications available for your role.</p>;
    }
};
exports.default = AddService;
