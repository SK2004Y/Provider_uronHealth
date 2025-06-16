// components/VerifyOtpForm.tsx
"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var formik_1 = require("formik");
var Yup = require("yup");
var authApi_1 = require("../../../../../redux/features/auth/authApi");
var react_redux_1 = require("react-redux");
// import { Router } from "lucide-react";
var navigation_1 = require("next/navigation");
var VerifyOtpForm = function () {
    var _a;
    var router = (0, navigation_1.useRouter)();
    // RTK Query mutation for verifying OTP
    var _b = (0, authApi_1.useVerifyOtpMutation)(), verifyOtp = _b[0], _c = _b[1], isLoading = _c.isLoading, isError = _c.isError, error = _c.error, isSuccess = _c.isSuccess;
    // Retrieve the phone number from Redux state
    var phone = (0, react_redux_1.useSelector)(function (state) { return state.auth.phone; });
    // Formik setup with Yup validation
    var formik = (0, formik_1.useFormik)({
        initialValues: { otp: "" },
        validationSchema: Yup.object({
            otp: Yup.string()
                .matches(/^\d{6}$/, "OTP must be 6 digits")
                .required("OTP is required"),
        }),
        onSubmit: function (values) {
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
        return (<div className="flex items-center justify-center min-h-screen p-4 bg-gray-100">
        <div className="text-center text-red-600">
          Please enter your phone number first.
        </div>
      </div>);
    }
    return (<div className="flex items-center justify-center min-h-screen p-4 bg-gray-100">
      {/* Container */}
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
        {/* Heading */}
        <h2 className="text-2xl font-semibold mb-4 text-center">
          Enter the 6‑digit OTP sent to:
        </h2>
        <p className="text-center text-gray-600 mb-6">{phone}</p>

        {/* Form */}
        <form onSubmit={formik.handleSubmit} noValidate>
          {/* OTP Input Field */}
          <div className="mb-4">
            <label htmlFor="otp" className="block text-gray-700 mb-1">
              One-Time Password
            </label>
            <input id="otp" name="otp" type="text" onChange={formik.handleChange} value={formik.values.otp} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="123456"/>
            {formik.touched.otp && formik.errors.otp && (<p className="text-red-500 text-sm mt-1">{formik.errors.otp}</p>)}
          </div>

          {/* Submit Button */}
          <button type="submit" disabled={isLoading || !formik.isValid} className={"w-full py-2 mt-2 rounded-md font-semibold text-white\n              ".concat(isLoading || !formik.isValid
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700", "\n            ")}>
            {isLoading ? "Verifying..." : "Verify OTP"}
          </button>

          {/* Status Messages */}
          {isError && error && (<p className="text-red-500 text-center text-sm mt-4">
              {((_a = error === null || error === void 0 ? void 0 : error.data) === null || _a === void 0 ? void 0 : _a.message) || "Failed to verify OTP"}
            </p>)}
          {isSuccess && (
        // Confirmation message (toast also appears)
        <p className="text-green-500 text-center text-sm mt-4">
              OTP verified! You are now logged in.
            </p>)}
        </form>

        {/* Optional: Back to phone input */}
        <div className="text-center mt-6">
          <button type="button" onClick={function () { return window.history.back(); }} className="text-blue-600 hover:underline text-sm">
            Change phone number
          </button>
        </div>
      </div>
    </div>);
};
exports.default = VerifyOtpForm;
