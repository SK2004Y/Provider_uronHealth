import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Formik, FieldArray, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
const validationSchema = Yup.object({
    services: Yup.array()
        .of(Yup.string().required("Service is required"))
        .min(1, "At least one service must be provided"),
});
const initialValues = {
    services: [""],
};
const ServicesProvided = () => {
    const handleSubmit = (values) => {
        console.log("Submitted Services:", values.services);
        // You can make an API call here with the values
    };
    return (_jsxs("div", { className: "max-w-2xl mx-auto mt-10 p-6 bg-white shadow-md rounded", children: [_jsx("h1", { className: "text-2xl font-bold mb-4 text-center", children: "Services Provided" }), _jsx(Formik, { initialValues: initialValues, validationSchema: validationSchema, onSubmit: handleSubmit, children: ({ values }) => (_jsxs(Form, { className: "space-y-4", children: [_jsx(FieldArray, { name: "services", children: ({ push, remove }) => (_jsxs("div", { className: "space-y-3", children: [values.services.map((_, index) => (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Field, { name: `services.${index}`, placeholder: "Enter service (e.g., ICU Ambulance)", className: "w-full p-2 border border-gray-300 rounded" }), values.services.length > 1 && (_jsx("button", { type: "button", onClick: () => remove(index), className: "text-red-500 text-sm", children: "Remove" }))] }, index))), _jsx(ErrorMessage, { name: "services", component: "div", className: "text-red-500 text-sm" }), _jsx("button", { type: "button", onClick: () => push(""), className: "text-blue-600 text-sm", children: "+ Add another service" })] })) }), _jsx("button", { type: "submit", className: "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700", children: "Submit" })] })) })] }));
};
export default ServicesProvided;
