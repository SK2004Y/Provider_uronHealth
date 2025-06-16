// components/SendOtpForm.tsx
"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var formik_1 = require("formik");
var Yup = require("yup");
var authApi_1 = require("../../../../redux/features/auth/authApi");
var react_hot_toast_1 = require("react-hot-toast");
var SendOtpForm = function () {
    var _a;
    // RTK Query mutation for sending OTP
    var _b = (0, authApi_1.useSendOtpMutation)(), sendOtp = _b[0], _c = _b[1], isLoading = _c.isLoading, isError = _c.isError, error = _c.error, isSuccess = _c.isSuccess;
    // Formik setup with Yup validation
    var formik = (0, formik_1.useFormik)({
        initialValues: { name: "", phone: "" },
        validationSchema: Yup.object({
            name: Yup.string().required("Name is required"),
            phone: Yup.string()
                .matches(/^\+\d{10,14}$/, "Use E.164 format (e.g. +1234567890)")
                .required("Phone is required"),
        }),
        onSubmit: function (values) {
            // Trigger sendOtp mutation with name and phone
            sendOtp(values);
        },
    });
    // Display toast on success or error
    (0, react_1.useEffect)(function () {
        if (isSuccess) {
            react_hot_toast_1.default.success("OTP sent successfully! Check your phone.");
        }
        if (isError) {
            // @ts-ignore
            // toast.error(error?.data?.message || "Failed to send OTP");
            console.log("something");
        }
    }, [isSuccess, isError, error]);
    return (<div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      {/* Card Container */}
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
        {/* Heading */}
        <h2 className="text-2xl font-semibold text-center mb-4">
          Enter Name & Phone to Receive OTP
        </h2>

        {/* Form */}
        <form onSubmit={formik.handleSubmit} noValidate>
          {/* Name Field */}
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 mb-1">
              Name
            </label>
            <input id="name" name="name" type="text" onChange={formik.handleChange} value={formik.values.name} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Your full name"/>
            {formik.touched.name && formik.errors.name && (<p className="text-red-500 text-sm mt-1">{formik.errors.name}</p>)}
          </div>

          {/* Phone Field */}
          <div className="mb-4">
            <label htmlFor="phone" className="block text-gray-700 mb-1">
              Phone (E.164)
            </label>
            <input id="phone" name="phone" type="text" onChange={formik.handleChange} value={formik.values.phone} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="+1234567890"/>
            {formik.touched.phone && formik.errors.phone && (<p className="text-red-500 text-sm mt-1">{formik.errors.phone}</p>)}
          </div>

          {/* Submit Button */}
          <button type="submit" disabled={isLoading || !formik.isValid} className={"w-full py-2 mt-2 rounded-md font-semibold text-white ".concat(isLoading || !formik.isValid
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700")}>
            {isLoading ? "Sending OTP..." : "Send OTP"}
          </button>

          {/* Status Messages */}
          {isError && error && (<p className="text-red-500 text-center text-sm mt-4">
              {((_a = error === null || error === void 0 ? void 0 : error.data) === null || _a === void 0 ? void 0 : _a.message) || "Failed to verify OTP"}
            </p>)}
          {isSuccess && (
        // Confirmation message (toast also appears)
        <p className="text-green-500 text-center text-sm mt-4">
              OTP was sent. Please check your phone.
            </p>)}
        </form>

        {/* Optional: Link to change phone number */}
        <div className="text-center mt-6">
          <button type="button" onClick={function () { return window.history.back(); }} className="text-blue-600 hover:underline text-sm">
            Change phone number
          </button>
        </div>
      </div>
    </div>);
};
exports.default = SendOtpForm;
