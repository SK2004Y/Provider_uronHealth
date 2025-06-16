"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var navigation_1 = require("next/navigation");
// Define roles you want to show
var roles = [
    "pharmacy",
    "doctor",
    "practitioner",
    "clinic",
    "pathology",
    "radiology",
    "resort",
    "e_clinic",
    "wellness Tour Operator",
    "hospital",
];
var Page = function () {
    var router = (0, navigation_1.useRouter)();
    // Handle selection of a role
    var handleSelectRole = function (role) {
        // Optional: Cache the selected role for later use
        localStorage.setItem("selectedRole", role);
        // Redirect with query param (e.g., /register?role=Doctor)
        router.push("/services/selling/register/".concat(encodeURIComponent(role)));
    };
    return (<div className="min-h-screen  py-10 px-4 ">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Register as a</h1>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {roles.map(function (role) { return (<div key={role} className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer transition duration-300 text-center" onClick={function () { return handleSelectRole(role); }}>
              <h2 className="text-xl font-semibold">
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </h2>
            </div>); })}
        </div>
      </div>
    </div>);
};
exports.default = Page;
