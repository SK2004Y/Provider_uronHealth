"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormField = void 0;
var formik_1 = require("formik");
// Reusable Form Field Component
var FormField = function (_a) {
    var label = _a.label, name = _a.name, _b = _a.type, type = _b === void 0 ? "text" : _b;
    return (<div className="flex flex-col gap-1">
    <label className="text-sm font-semibold text-gray-700">{label}</label>
    <formik_1.Field name={name} type={type} className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"/>
    <formik_1.ErrorMessage name={name} component="div" className="text-red-500 text-sm"/>
  </div>);
};
exports.FormField = FormField;
