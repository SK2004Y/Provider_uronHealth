"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceDashboard = void 0;
var react_1 = require("react");
var fa_1 = require("react-icons/fa");
var md_1 = require("react-icons/md");
var si_1 = require("react-icons/si");
var gi_1 = require("react-icons/gi");
var bs_1 = require("react-icons/bs");
var react_redux_1 = require("react-redux");
var Notification_1 = require("../../context/Notification");
var ServiceDashboard = function (_a) {
    var _b = (0, react_1.useState)("DashboardKpi"), activePage = _b[0], setActivePage = _b[1];
    var _c = (0, react_1.useState)(false), mobileSidebarOpen = _c[0], setMobileSidebarOpen = _c[1];
    var _d = (0, react_1.useState)(false), sidebarMini = _d[0], setSidebarMini = _d[1];
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    console.log("userDatais Dashboard and role is ".concat(user.role, " and name is ").concat(user.name));
    var menu = [
        { name: "DashboardKpi", icon: <fa_1.FaTachometerAlt />, label: "Dashboard" },
        { name: "Availability", icon: <fa_1.FaToggleOn />, label: "Availability" },
        { name: <Notification_1.default />, icon: <fa_1.FaBell />, label: "Notifications" },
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
    var getWelcomeMessage = function () {
        switch (activePage) {
            case "DashboardKpi":
                return "Welcome to Hospital Dashboard";
            case "Availability":
                return "Welcome Doctor, manage your availability.";
            case "AddService":
                return "Welcome Admin, add new services here.";
            case "UpdateService":
                return "Update your services as needed.";
            case "DeleteService":
                return "Delete services with caution.";
            case "Lead":
                return "View and manage your leads.";
            case "Payment":
                return "Track and manage payment details.";
            case "Earning":
                return "Your earnings overview.";
            case "Growth":
                return "Analyze your growth metrics.";
            case "Notifications":
                return "All your notifications.";
            case "Settings":
                return "Manage your preferences.";
            case "Suggestion":
                return "Suggestions to improve services.";
            case "Logout":
                return "Goodbye! Logging you out.";
            default:
                return "Welcome to Hospital Panel";
        }
    };
    return (<div className="min-h-screen flex flex-col sm:flex-row ">
      {/* Mobile Top Nav */}
      <header className="sm:hidden flex items-center justify-between bg-blue-800 text-white p-4">
        <button onClick={function () { return setMobileSidebarOpen(!mobileSidebarOpen); }}>
          <fa_1.FaBars className="text-2xl"/>
        </button>
        <h1 className="text-lg font-bold">Hospital Panel</h1>
      </header>

      {/* Sidebar */}
      <aside className={"bg-blue-800 text-white p-2 sm:p-4 flex flex-col fixed sm:static z-40 max-h-screen transition-all duration-300 ease-in-out\n        ".concat(mobileSidebarOpen ? "translate-x-0" : "-translate-x-full", " sm:translate-x-0\n        ").concat(sidebarMini ? "w-20" : "w-64")}>
        {/* Toggle mini sidebar */}
        <div className="flex items-center justify-between mb-4">
          {!sidebarMini && (<h1 className="text-lg font-bold whitespace-nowrap text-center">UronHealth Welcome to {user.name}</h1>)}
          <button onClick={function () { return setSidebarMini(!sidebarMini); }} className="text-white p-2 hover:bg-blue-700 rounded">
            <fa_1.FaBars className="text-xl"/>
          </button>
        </div>
        <nav className="flex-1 space-y-2 overflow-y-auto">
          {menu.map(function (item) { return (<button key={item.name} onClick={function () {
                setActivePage(item.name);
                setMobileSidebarOpen(false);
            }} className={"flex items-center gap-2 justify-center sm:justify-start w-full p-2 rounded hover:bg-blue-700 transition-all duration-200 ".concat(activePage === item.name ? "bg-blue-700" : "")}>
              <span className="text-xl">{item.icon}</span>
              {!sidebarMini && (<span className="hidden sm:inline">{item.label}</span>)}
            </button>); })}
        </nav>
      </aside>

      {/* Sidebar overlay for mobile */}
      {mobileSidebarOpen && (<div className="fixed inset-0 bg-black bg-opacity-30 sm:hidden z-30" onClick={function () { return setMobileSidebarOpen(false); }}/>)}

      {/* Main Content */}
      <main className="flex-1 bg-gray-100 p-4 overflow-y-auto h-screen sm:p-6">
        <div className="text-2xl font-semibold mb-6 text-blue-800">
          {getWelcomeMessage()}
        </div>

        {activePage === "DashboardKpi" && <UpdateService />}
        {activePage === "Availability" && <DeleteService />}
        {activePage === "AddService" && <UpdateService />}
        {activePage === "UpdateService" && <UpdateService />}
        {activePage === "DeleteService" && <DeleteService />}
        {activePage === "Growth" && <UpdateService />}
        {activePage === "Earning" && <UpdateService />}
        {activePage === "Payment" && <UpdateService />}
        {activePage === "Lead" && <UpdateService />}
        {activePage === "Notifications" && <Notifications />}
        {activePage === "Settings" && <Settings />}
        {activePage === "Suggestion" && <UpdateService />}
        {activePage === "Logout" && <Logout />}
      </main>
    </div>);
};
exports.ServiceDashboard = ServiceDashboard;
// Placeholder Components
function UpdateService() {
    return <div className="text-black">Update Service Panel</div>;
}
function DeleteService() {
    return <div className="text-black">Delete Service Panel</div>;
}
function Notifications() {
    return <div className="text-black">Notification Center</div>;
}
function Settings() {
    return <div className="text-black">Settings Panel</div>;
}
function Logout() {
    return <div className="text-black">You have been logged out.</div>;
}
exports.default = exports.ServiceDashboard;
