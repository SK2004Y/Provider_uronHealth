// components/SendOtpForm.tsx
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useSendOtpMutation } from "../../../../redux/features/auth/authApi";
import toast from "react-hot-toast";
const SendOtpForm = () => {
    // RTK Query mutation for sending OTP
    const [sendOtp, { isLoading, isError, error, isSuccess }] = useSendOtpMutation();
    // Formik setup with Yup validation
    const formik = useFormik({
        initialValues: { name: "", phone: "" },
        validationSchema: Yup.object({
            name: Yup.string().required("Name is required"),
            phone: Yup.string()
                .matches(/^\+\d{10,14}$/, "Use E.164 format (e.g. +1234567890)")
                .required("Phone is required"),
        }),
        onSubmit: (values) => {
            // Trigger sendOtp mutation with name and phone
            sendOtp(values);
        },
    });
    // Display toast on success or error
    useEffect(() => {
        if (isSuccess) {
            toast.success("OTP sent successfully! Check your phone.");
        }
        if (isError) {
            // @ts-ignore
            // toast.error(error?.data?.message || "Failed to send OTP");
            console.log(`something`);
        }
    }, [isSuccess, isError, error]);
    return (_jsx("div", { className: "flex items-center justify-center min-h-screen bg-gray-100 p-4", children: _jsxs("div", { className: "w-full max-w-md bg-white rounded-lg shadow-lg p-6", children: [_jsx("h2", { className: "text-2xl font-semibold text-center mb-4", children: "Enter Name & Phone to Receive OTP" }), _jsxs("form", { onSubmit: formik.handleSubmit, noValidate: true, children: [_jsxs("div", { className: "mb-4", children: [_jsx("label", { htmlFor: "name", className: "block text-gray-700 mb-1", children: "Name" }), _jsx("input", { id: "name", name: "name", type: "text", onChange: formik.handleChange, value: formik.values.name, className: "w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500", placeholder: "Your full name" }), formik.touched.name && formik.errors.name && (_jsx("p", { className: "text-red-500 text-sm mt-1", children: formik.errors.name }))] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { htmlFor: "phone", className: "block text-gray-700 mb-1", children: "Phone (E.164)" }), _jsx("input", { id: "phone", name: "phone", type: "text", onChange: formik.handleChange, value: formik.values.phone, className: "w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500", placeholder: "+1234567890" }), formik.touched.phone && formik.errors.phone && (_jsx("p", { className: "text-red-500 text-sm mt-1", children: formik.errors.phone }))] }), _jsx("button", { type: "submit", disabled: isLoading || !formik.isValid, className: `w-full py-2 mt-2 rounded-md font-semibold text-white ${isLoading || !formik.isValid
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-blue-600 hover:bg-blue-700"}`, children: isLoading ? "Sending OTP..." : "Send OTP" }), isError && error && (_jsx("p", { className: "text-red-500 text-center text-sm mt-4", children: error?.data?.message || "Failed to verify OTP" })), isSuccess && (
                        // Confirmation message (toast also appears)
                        _jsx("p", { className: "text-green-500 text-center text-sm mt-4", children: "OTP was sent. Please check your phone." }))] }), _jsx("div", { className: "text-center mt-6", children: _jsx("button", { type: "button", onClick: () => window.history.back(), className: "text-blue-600 hover:underline text-sm", children: "Change phone number" }) })] }) }));
};
export default SendOtpForm;
