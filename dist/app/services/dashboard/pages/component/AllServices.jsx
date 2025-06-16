"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//handles all addServices router like radiology,doctor,ambulance,patient
var react_redux_1 = require("react-redux");
// import AllService from "../../roleSpecificPages/doctor/AllService"
// import ServicesPage from "../../roleSpecificPages/diagnosis/AllServicesPage";
var AllServices_1 = require("../../roleSpecificPages/diagnosis/AllServices");
var AllServices = function () {
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    switch (user.role) {
        case "doctor":
            return;
            <AllServices_1.default />;
        case "hospital":
            return <AllServices_1.default />;
        default:
            return <p>No notifications available for your role.</p>;
    }
};
exports.default = AllServices;
