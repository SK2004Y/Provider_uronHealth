"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//handles all addServices router like radiology,doctor,ambulance,patient
var react_redux_1 = require("react-redux");
// import AllService from "../../roleSpecificPages/doctor/AllService"
var DashboardKpi_1 = require("../../roleSpecificPages/doctor/DashboardKpi");
var AllDashboardKpi = function () {
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    switch (user.role) {
        case "doctor":
            return (<>
          
        <DashboardKpi_1.default />
        </>);
        case "hospital":
            return <DashboardKpi_1.default />;
        default:
            return <p>No notifications available for your role.</p>;
    }
};
exports.default = AllDashboardKpi;
