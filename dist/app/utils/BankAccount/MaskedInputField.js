import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const MaskedInputField = ({ label, name, value, onChange }) => {
    const handleChange = (e) => {
        onChange(name, e.target.value);
    };
    return (_jsxs("div", { className: "flex flex-col gap-1", children: [_jsx("label", { className: "text-sm font-semibold text-gray-700", children: label }), _jsx("input", { type: "text", name: name, value: value.replace(/\d(?=\d{4})/g, "*"), onChange: handleChange, className: "border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" }), _jsx("p", { className: "text-xs text-gray-500", children: "Only last 4 digits visible" })] }));
};
export default MaskedInputField;
