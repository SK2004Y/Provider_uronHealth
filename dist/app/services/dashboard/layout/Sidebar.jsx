"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var Sidebar = function (_a) {
    var menu = _a.menu, activePage = _a.activePage, setActivePage = _a.setActivePage, userName = _a.userName;
    var _b = (0, react_1.useState)(false), isCollapsed = _b[0], setIsCollapsed = _b[1];
    var toggleSidebar = function () { return setIsCollapsed(function (prev) { return !prev; }); };
    return (<aside className={"h-full sticky bg-blue-50 from-gray-900 to-gray-800 text-gray-800 ".concat(isCollapsed ? "w-16" : "w-64", " transition-all duration-300 p-4 ")}>
      {/* Toggle Button */}
      <div className="flex justify-between items-center mb-6">
        {!isCollapsed && (<h2 className="text-lg font-semibold whitespace-nowrap">
            Hello, {userName}
          </h2>)}
        <button onClick={toggleSidebar} className="text-gray-500 hover:text-gray-950 focus:outline-none">
          {/* Hamburger icon or arrow */}☰
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex flex-col gap-2 ">
        {menu.map(function (item) { return (<button key={item.name} onClick={function () { return setActivePage(item.name); }} className={"flex items-center gap-3 px-3 py-2 rounded-md transition-all\n              ".concat(activePage === item.name
                ? "bg-gray-700 font-semibold"
                : "hover:bg-gray-700")}>
            <span className="text-lg text-black">{item.icon}</span>
            {!isCollapsed && (<span className="whitespace-nowrap">{item.label}</span>)}
          </button>); })}
      </nav>
    </aside>);
};
exports.default = Sidebar;
