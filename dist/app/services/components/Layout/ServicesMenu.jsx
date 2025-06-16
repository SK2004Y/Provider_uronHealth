"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ServicesMenu;
var react_1 = require("react");
var lucide_react_1 = require("lucide-react");
var link_1 = require("next/link");
var services = [
    { name: "Ambulance", path: "/dashboard/ambulance" },
    { name: "Pharmacy", path: "/dashboard/pharmacy" },
    { name: "Radiology", path: "/dashboard/radiology" },
    { name: "Doctor", path: "/dashboard/doctor" },
    { name: "Gym", path: "/dashboard/gym" },
];
function ServicesMenu() {
    var _a = (0, react_1.useState)(false), open = _a[0], setOpen = _a[1];
    return (<div className="relative">
      <button onClick={function () { return setOpen(!open); }} className="flex items-center font-medium text-gray-700 hover:text-blue-600">
        Services <lucide_react_1.ChevronDown className="ml-1 w-4 h-4"/>
      </button>

      {open && (<div className="absolute right-0 mt-2 bg-white border rounded-md shadow-lg w-48 z-50">
          {services.map(function (s) { return (<link_1.default key={s.name} href={s.path} className="block px-4 py-2 text-sm hover:bg-blue-50 text-gray-700">
              {s.name}
            </link_1.default>); })}
        </div>)}
    </div>);
}
