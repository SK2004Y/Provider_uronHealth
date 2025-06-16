// components/VerifyOtpForm.tsx
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useVerifyOtpMutation } from "../../../../../redux/features/auth/authApi";
import { useSelector } from "react-redux";
// import { Router } from "lucide-react";
import { useRouter } from "next/navigation";
const VerifyOtpForm = () => {
    const router = useRouter();
    // RTK Query mutation for verifying OTP
    const [verifyOtp, { isLoading, isError, error, isSuccess }] = useVerifyOtpMutation();
    // Retrieve the phone number from Redux state
    const phone = useSelector((state) => state.auth.phone);
    // Formik setup with Yup validation
    const formik = useFormik({
        initialValues: { otp: "" },
        validationSchema: Yup.object({
            otp: Yup.string()
                .matches(/^\d{6}$/, "OTP must be 6 digits")
                .required("OTP is required"),
        }),
        onSubmit: (values) => {
            // Trigger verifyOtp mutation with entered OTP
            verifyOtp(values);
            router.push("/services/complete_profile");
        },
    });
    // Show toast notifications on success or error
    // useEffect(() => {
    //   if (isSuccess) {
    //     toast.success("Login successful");
    //   }
    //   if (isError) {
    //     // @ts-ignore
    //     console.log(`error is ${isError}`)
    //     // toast.error(error?.message || "Failed to verify OTP");
    //   }
    // }, [isSuccess, isError, error]);
    // If no phone in state, prompt user to go back
    if (!phone) {
        return (_jsx("div", { className: "flex items-center justify-center min-h-screen p-4 bg-gray-100", children: _jsx("div", { className: "text-center text-red-600", children: "Please enter your phone number first." }) }));
    }
    return (_jsx("div", { className: "flex items-center justify-center min-h-screen p-4 bg-gray-100", children: _jsxs("div", { className: "w-full max-w-md bg-white rounded-lg shadow-md p-6", children: [_jsx("h2", { className: "text-2xl font-semibold mb-4 text-center", children: "Enter the 6\u2011digit OTP sent to:" }), _jsx("p", { className: "text-center text-gray-600 mb-6", children: phone }), _jsxs("form", { onSubmit: formik.handleSubmit, noValidate: true, children: [_jsxs("div", { className: "mb-4", children: [_jsx("label", { htmlFor: "otp", className: "block text-gray-700 mb-1", children: "One-Time Password" }), _jsx("input", { id: "otp", name: "otp", type: "text", onChange: formik.handleChange, value: formik.values.otp, className: "w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500", placeholder: "123456" }), formik.touched.otp && formik.errors.otp && (_jsx("p", { className: "text-red-500 text-sm mt-1", children: formik.errors.otp }))] }), _jsx("button", { type: "submit", disabled: isLoading || !formik.isValid, className: `w-full py-2 mt-2 rounded-md font-semibold text-white
              ${isLoading || !formik.isValid
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-blue-600 hover:bg-blue-700"}
            `, children: isLoading ? "Verifying..." : "Verify OTP" }), isError && error && (_jsx("p", { className: "text-red-500 text-center text-sm mt-4", children: error?.data?.message || "Failed to verify OTP" })), isSuccess && (
                        // Confirmation message (toast also appears)
                        _jsx("p", { className: "text-green-500 text-center text-sm mt-4", children: "OTP verified! You are now logged in." }))] }), _jsx("div", { className: "text-center mt-6", children: _jsx("button", { type: "button", onClick: () => window.history.back(), className: "text-blue-600 hover:underline text-sm", children: "Change phone number" }) })] }) }));
};
export default VerifyOtpForm;
