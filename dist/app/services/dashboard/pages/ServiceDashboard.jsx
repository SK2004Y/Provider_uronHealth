"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var fa_1 = require("react-icons/fa");
var md_1 = require("react-icons/md");
var si_1 = require("react-icons/si");
var gi_1 = require("react-icons/gi");
var bs_1 = require("react-icons/bs");
var react_redux_1 = require("react-redux");
var Sidebar_1 = require("./../layout/Sidebar");
var dynamic_1 = require("next/dynamic");
var DashboardLayout_1 = require("./../layout/DashboardLayout");
// Dynamically import NotificationIcon to disable SSR (avoids hydration mismatch)
var NotificationIcon = (0, dynamic_1.default)(function () { return Promise.resolve().then(function () { return require("../../../context/Notification"); }).then(function (mod) { return mod.NotificationIcon; }); }, { ssr: false });
// Page Components
var DashboardKpi_1 = require("./component/DashboardKpi");
// import Notifications from "./component/Notifications";
var PaymentDetails_1 = require("./component/PaymentDetails");
var AddServices_1 = require("./component/AddServices");
var AllServices_1 = require("./component/AllServices");
var doctorMenu = [
    { name: "DashboardKpi", icon: <fa_1.FaTachometerAlt />, label: "Dashboard" },
    { name: "Availability", icon: <fa_1.FaToggleOn />, label: "Availability" },
    // { name: "Notifications", icon: <FaBell />, label: "Notifications icons " },
    { name: "Earning", icon: <si_1.SiGreatlearning />, label: "Earning" },
    { name: "Growth", icon: <gi_1.GiGrowth />, label: "Growth" },
    { name: "Lead", icon: <md_1.MdLeaderboard />, label: "Lead Manager" },
    { name: "Payment", icon: <bs_1.BsCashStack />, label: "Payment Details" },
    { name: "AddService", icon: <fa_1.FaPlus />, label: "Add Service" },
    { name: "UpdateService", icon: <fa_1.FaEdit />, label: "Update Service" },
    { name: "DeleteService", icon: <fa_1.FaTrash />, label: "Delete Service" },
    { name: "Suggestion", icon: <fa_1.FaCog />, label: "Suggestion" },
    { name: "Settings", icon: <fa_1.FaCog />, label: "Settings" },
    { name: "Logout", icon: <fa_1.FaSignOutAlt />, label: "Logout" },
];
var hospitalMenu = [
    { name: "DashboardKpi", icon: <fa_1.FaTachometerAlt />, label: "Dashboard" },
    { name: "Notifications", icon: <fa_1.FaBell />, label: "Notifications" },
    { name: "Payment", icon: <bs_1.BsCashStack />, label: "Payment Details" },
    { name: "AllService", icon: <fa_1.FaPlus />, label: "Add Service" },
    { name: "Suggestion", icon: <fa_1.FaCog />, label: "Suggestion" },
    { name: "Settings", icon: <fa_1.FaCog />, label: "Settings" },
    { name: "Logout", icon: <fa_1.FaSignOutAlt />, label: "Logout" },
];
var radiologyMenu = [
    { name: "DashboardKpi", label: "Dashboard KPI" },
    { name: "Notifications", label: "Notifications" },
    { name: "Payment", label: "Payment Details" },
];
var ServiceDashboard = function () {
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    var _a = (0, react_1.useState)("DashboardKpi"), activePage = _a[0], setActivePage = _a[1];
    var getMenuByRole = function (role) {
        switch (role) {
            case "doctor":
                return doctorMenu;
            case "radiology":
                return radiologyMenu;
            case "hospital":
                return hospitalMenu;
            default:
                return [];
        }
    };
    var renderPage = function () {
        switch (activePage) {
            case "DashboardKpi":
                return <DashboardKpi_1.default />;
            case "Notifications":
                return <NotificationIcon />;
            case "Payment":
                return <PaymentDetails_1.default />;
            case "AddService":
                return <AddServices_1.default />;
            case "AllService":
                return <AllServices_1.default />;
            default:
                return <div>Page Not Found</div>;
        }
    };
    var menu = getMenuByRole(user.role);
    return (<DashboardLayout_1.default sidebar={<Sidebar_1.default menu={menu} activePage={activePage} setActivePage={setActivePage} userName={user.name}/>}>
      {renderPage()}
    </DashboardLayout_1.default>);
};
exports.default = ServiceDashboard;
