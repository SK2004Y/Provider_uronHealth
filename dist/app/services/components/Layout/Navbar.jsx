"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Navbar;
var react_1 = require("react");
var link_1 = require("next/link");
var lucide_react_1 = require("lucide-react");
var ServicesMenu_1 = require("./ServicesMenu");
var NotificationDropdown_1 = require("./NotificationDropdown");
var UserMenu_1 = require("./UserMenu");
function Navbar() {
    var _a = (0, react_1.useState)(false), openNotif = _a[0], setOpenNotif = _a[1];
    return (<nav className="bg-white border-b shadow-md sticky top-0 z-50 px-4 py-2">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <link_1.default href="/" className="text-2xl font-bold text-blue-600">
          🏥 HealthHub
        </link_1.default>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          <ServicesMenu_1.default />

          {/* Notification Bell */}
          <div className="relative">
            <button onClick={function () { return setOpenNotif(!openNotif); }}>
              <lucide_react_1.Bell className="w-6 h-6 text-gray-600 hover:text-blue-600"/>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                2
              </span>
            </button>
            {openNotif && <NotificationDropdown_1.default />}
          </div>

          {/* Avatar/UserMenu */}
          <UserMenu_1.default />
        </div>
      </div>
    </nav>);
}
