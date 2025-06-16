import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ErrorMessage, Field } from 'formik';
// Reusable Form Field Component
export const FormField = ({ label, name, type = "text" }) => (_jsxs("div", { className: "flex flex-col gap-1", children: [_jsx("label", { className: "text-sm font-semibold text-gray-700", children: label }), _jsx(Field, { name: name, type: type, className: "border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" }), _jsx(ErrorMessage, { name: name, component: "div", className: "text-red-500 text-sm" })] }));
