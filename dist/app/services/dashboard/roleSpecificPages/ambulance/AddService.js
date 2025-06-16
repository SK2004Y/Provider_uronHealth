"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaEdit } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useCreateAmbulanceServiceMutation } from "../../../../../redux/features/services/ambulance/serviceApi";
const DoctorAddServiceForm = () => {
    const [imagePreview, setImagePreview] = useState(null);
    const [editMode, setEditMode] = useState(true);
    const [discountAmount, setDiscountAmount] = useState(null);
    const [showAddMore, setShowAddMore] = useState(true);
    const [createAmbulanceService, { isLoading, isError }] = useCreateAmbulanceServiceMutation();
    const user = useSelector((state) => state.auth.user);
    const formik = useFormik({
        initialValues: {
            userId: user?._id,
            serviceName: "",
            description: "",
            fee: "",
            estimatedPrice: "",
            mode: "",
            duration: "",
            customDoctorType: "",
            availability: "",
            image: null,
        },
        validationSchema: Yup.object({
            serviceName: Yup.string().required("Service Name is required"),
            description: Yup.string().required("Description is required"),
            fee: Yup.number()
                .typeError("Fee must be a number")
                .required("Fee is required"),
            estimatedPrice: Yup.number()
                .typeError("Estimated price must be a number")
                .required("Estimated price is required"),
            duration: Yup.string().required("Duration is required"),
            customDoctorType: Yup.string().when("duration", {
                is: "custom",
                then: (schema) => schema.required("Doctor Type is required for custom duration"),
            }),
            availability: Yup.string().required("Availability is required"),
            image: Yup.mixed().nullable(),
        }),
        onSubmit: async (values) => {
            try {
                const formData = new FormData();
                formData.append("userId", values.userId);
                formData.append("serviceName", values.serviceName);
                formData.append("description", values.description);
                formData.append("fee", values.fee.toString());
                formData.append("estimatedPrice", values.estimatedPrice.toString());
                formData.append("mode", values.mode);
                formData.append("duration", values.duration);
                formData.append("customDoctorType", values.customDoctorType);
                formData.append("availability", values.availability);
                if (values.image) {
                    formData.append("image", values.image);
                }
                const res = await createAmbulanceService(formData).unwrap();
                console.log("response", res);
                alert("Service submitted successfully!");
                setEditMode(false);
            }
            catch (error) {
                console.error("Error submitting service:", error);
                alert("Failed to submit service.");
            }
        }
    });
    useEffect(() => {
        const fee = parseFloat(formik.values.fee);
        const est = parseFloat(formik.values.estimatedPrice);
        if (!isNaN(fee) && !isNaN(est) && est > fee) {
            const discount = est - fee;
            setDiscountAmount(discount);
        }
        else {
            setDiscountAmount(null);
        }
    }, [formik.values.fee, formik.values.estimatedPrice]);
    const handleImageChange = (e) => {
        const file = e.currentTarget.files?.[0];
        if (file) {
            formik.setFieldValue("image", file);
            const reader = new FileReader();
            reader.onloadend = () => setImagePreview(reader.result);
            reader.readAsDataURL(file);
        }
    };
    return (_jsx("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: _jsxs("div", { className: "flex flex-col sm:flex-col md:flex-row gap-6 md:gap-8", children: [_jsxs("div", { className: "w-full md:w-1/2 bg-white p-6 shadow-lg rounded-xl", children: [_jsxs("div", { className: "flex justify-between items-center mb-4", children: [_jsx("h2", { className: "text-xl font-bold text-blue-700", children: "Ambulance Service Form" }), !editMode && (_jsx("button", { onClick: () => setEditMode(true), className: "text-gray-500 hover:text-blue-600 transition", children: _jsx(FaEdit, {}) }))] }), _jsxs("form", { onSubmit: formik.handleSubmit, className: "space-y-4", children: [_jsx("input", { disabled: !editMode, type: "text", name: "serviceName", placeholder: "Service Name", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.serviceName, className: "w-full border px-4 py-2 rounded" }), _jsx("textarea", { disabled: !editMode, name: "description", placeholder: "Service Description", rows: 3, onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.description, className: "w-full border px-4 py-2 rounded" }), _jsxs("div", { className: "flex gap-4", children: [_jsx("input", { disabled: !editMode, type: "text", name: "fee", placeholder: "Fee (\u20B9)", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.fee, className: "w-full border px-4 py-2 rounded" }), _jsx("input", { disabled: !editMode, type: "text", name: "estimatedPrice", placeholder: "Estimated Price (\u20B9)", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.estimatedPrice, className: "w-full border px-4 py-2 rounded" })] }), _jsxs("select", { disabled: !editMode, name: "duration", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.duration, className: "w-full border px-4 py-2 rounded", children: [_jsx("option", { value: "", children: "Select Duration" }), _jsx("option", { value: "15", children: "15 Minutes" }), _jsx("option", { value: "30", children: "30 Minutes" }), _jsx("option", { value: "45", children: "45 Minutes" }), _jsx("option", { value: "custom", children: "Custom" })] }), formik.values.duration === "custom" && (_jsx("input", { disabled: !editMode, type: "text", name: "customDoctorType", placeholder: "Doctor Type", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.customDoctorType, className: "w-full border px-4 py-2 rounded" })), _jsxs("select", { disabled: !editMode, name: "availability", onChange: formik.handleChange, onBlur: formik.handleBlur, value: formik.values.availability, className: "w-full border px-4 py-2 rounded", children: [_jsx("option", { value: "", children: "Select Availability" }), _jsx("option", { value: "weekdays", children: "Weekdays" }), _jsx("option", { value: "weekends", children: "Weekends" }), _jsx("option", { value: "both", children: "Both" })] }), _jsxs("div", { className: "flex items-center gap-4", children: [_jsx("input", { disabled: !editMode, type: "file", accept: "image/*", onChange: handleImageChange, className: "border p-2 rounded" }), imagePreview && (_jsx("img", { src: imagePreview, alt: "Preview", className: "w-14 h-14 object-cover rounded shadow" }))] }), editMode && (_jsx("button", { type: "submit", className: "bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700", children: "Submit Service" }))] })] }), _jsxs("div", { className: "w-full md:w-1/2 bg-white p-6 shadow-xl rounded-xl flex flex-col items-center justify-center text-center", children: [imagePreview && (_jsx("img", { src: imagePreview, alt: "Service", className: "w-full max-w-sm h-40 object-cover rounded-lg mb-4 shadow-md" })), _jsx("h3", { className: "text-lg font-bold text-gray-700 mb-1", children: formik.values.serviceName || "Service Name" }), _jsx("p", { className: "text-sm text-gray-500 mb-3", children: formik.values.description || "Description..." }), _jsxs("div", { className: "text-gray-600", children: [_jsxs("p", { children: [_jsx("strong", { children: "Fee:" }), " \u20B9", formik.values.fee || "0"] }), _jsxs("p", { children: [_jsx("strong", { children: "Estimated:" }), " \u20B9", formik.values.estimatedPrice || "0"] }), discountAmount !== null && (_jsxs("p", { className: "text-green-600 font-semibold", children: ["You save: \u20B9", discountAmount.toFixed(2)] }))] }), _jsxs("p", { className: "text-sm mt-2 text-gray-500", children: [_jsx("strong", { children: "Duration:" }), " ", formik.values.duration || "-", " ", formik.values.customDoctorType &&
                                    `(${formik.values.customDoctorType})`] }), _jsxs("p", { className: "text-sm text-gray-500", children: [_jsx("strong", { children: "Availability:" }), " ", formik.values.availability || "-"] })] })] }) }));
};
export default DoctorAddServiceForm;
function createDoctorService(values) {
    throw new Error("Function not implemented.");
}
