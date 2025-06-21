
"use client";

import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Modal from "react-modal";
import styles from "../../../../styles/Service.styles";
import {
  useSendotpMutation,
  useVerifyotpMutation,
  useAmbulanceServiceMutation,
} from "@/redux/features/services/ambulance/serviceApi";
import toast from "react-hot-toast";
import { CheckCircle2 } from "lucide-react";

const customStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
  },
};




const initialValues = {
  type: "",
  subType: "",
  registrationNumber: "",
  insuranceFrom: "",
  insuranceTo: "",
  declarationAccepted: false,
  declarationDate: "",
  declarationPlace: "",
  mobile: "",
  otp: "",
  isOtpSent: false,
};

const validationSchema = Yup.object({
  type: Yup.string().required("Vehicle type is required"),
  subType: Yup.string().required("Please select a vehicle category"),
  registrationNumber: Yup.string().required("Registration number required"),
  insuranceFrom: Yup.date().required("Insurance start date required"),
  insuranceTo: Yup.date()
    .required("Insurance end date required")
    .min(Yup.ref("insuranceFrom"), "End date must be after start date"),
  declarationAccepted: Yup.boolean().oneOf([true], "Declaration is required"),
  declarationDate: Yup.date().required("Declaration date required"),
  declarationPlace: Yup.string().required("Place is required"),
  mobile: Yup.string()
    .matches(/^[6-9]\d{9}$/, "Enter valid 10 digit mobile number")
    .required("Mobile number required"),
  otp: Yup.string().when("isOtpSent", (isOtpSent, schema) => {
    return isOtpSent ? schema.required("OTP required") : schema.notRequired();
  }),
  isOtpSent: Yup.boolean(),
});

const AmbulanceVehicleForm = () => {
  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  const [sendotp] = useSendotpMutation();
  const [verifyotp] = useVerifyotpMutation();
  const [ambulanceService, { isLoading: ambLoading }] =
    useAmbulanceServiceMutation();

  const handleSendOTP = async (mobile, setFieldValue) => {
    if (!mobile.match(/^[6-9]\d{9}$/)) {
      alert("Enter valid mobile first.");
      return;
    }

    try {
      const res = await sendotp({ mobile }).unwrap();
      toast.success(res.message || "OTP sent successfully!");
      setOtpModalOpen(true);
      setIsOtpSent(true);
      setFieldValue("isOtpSent", true);
    } catch (err) {
      const message = err?.data?.message || "Failed to send OTP";
      toast.error(message);
    }
  };

  const handleVerifyOtp = async (values) => {
    try {
      const res = await verifyotp({
        mobile: values.mobile,
        otp: values.otp,
      }).unwrap();
      toast.success(res.message || "OTP verified successfully");
      setOtpVerified(true);
      setOtpModalOpen(false);
    } catch (err) {
      const message = err?.data?.message || "OTP verification failed";
      toast.error(message);
    }
  };

  const handleSubmit = async (values) => {
    console.log("🚀 Submit called with values:", values);
    if (!otpVerified) {
      toast.error("Please verify OTP before submitting");
      return;
    }

    try {
      const response = await ambulanceService(values).unwrap();
      toast.success(
        response.message || "Ambulance Vehicle Added Successfully!"
      );
      setOtpVerified(false);
      setIsOtpSent(false);
    } catch (err) {
      const errorMsg = err?.data?.message || "Failed to add ambulance vehicle";
      toast.error(errorMsg);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className="text-2xl font-bold text-center">Add Ambulance Vehicle</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue }) => (
          <Form className="space-y-4">
            <div>
              <label className={styles.label}>Select Type</label>
              <div className="flex gap-4 mt-2 ">
                <label className="flex items-center gap-1">
                  <Field type="radio" name="type" value="ambulance" /> Ambulance
                </label>
                <label className="flex items-center gap-1">
                  <Field type="radio" name="type" value="non-ambulance" />
                  Non-Ambulance
                </label>
              </div>
              <ErrorMessage
                name="type"
                component="div"
                className="text-red-500 text-xs"
              />
            </div>

            {values.type && (
              <div>
                <label className={`block  mb-1 ${styles.label}`}>
                  Select Sub Category
                </label>
                <Field
                  as="select"
                  name="subType"
                  className="w-full border px-3 py-2 rounded"
                >
                  <option value="">-- Select --</option>
                  {values.type === "ambulance" ? (
                    <>
                      <option value="Category A">Category A Patient</option>
                      <option value="with ac">With AC</option>
                      <option value="without ac">Without AC</option>
                    </>
                  ) : (
                    <>
                      <option value="hatchback ac">Hatchback (AC)</option>
                      <option value="hatchback non-ac">
                        Hatchback (Non-AC)
                      </option>
                    </>
                  )}
                </Field>
                <ErrorMessage
                  name="subType"
                  component="div"
                  className="text-red-500 text-xs"
                />
              </div>
            )}

            <div>
              <label className={`block mb-1 ${styles.label}`}>
                Vehicle Registration Number
              </label>
              <Field
                name="registrationNumber"
                placeholder="e.g. BR01AB1234"
                className="w-full border px-3 py-2 rounded"
              />
              <ErrorMessage
                name="registrationNumber"
                component="div"
                className="text-red-500 text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={`block mb-1 ${styles.label}`}>
                  Insurance Valid From
                </label>
                <Field
                  type="date"
                  name="insuranceFrom"
                  className="w-full border px-3 py-2 rounded"
                />
                <ErrorMessage
                  name="insuranceFrom"
                  component="div"
                  className="text-red-500 text-xs"
                />
              </div>
              <div>
                <label className={`block mb-1 ${styles.label}`}>
                  Insurance Valid To
                </label>
                <Field
                  type="date"
                  name="insuranceTo"
                  className="w-full border px-3 py-2 rounded"
                />
                <ErrorMessage
                  name="insuranceTo"
                  component="div"
                  className="text-red-500 text-xs"
                />
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded border space-y-2">
              <label className={`block mb-1 ${styles.label}`}>
                Self Declaration
              </label>
              <p className="text-gray-600 text-sm">
                I hereby declare that I or the driver of the above vehicle is
                competent enough and will follow the safety and emergency rules
                set by the authority.
              </p>
              <label className="flex items-center gap-2 mt-2">
                <Field type="checkbox" name="declarationAccepted" />I agree
              </label>
              <ErrorMessage
                name="declarationAccepted"
                component="div"
                className="text-red-500 text-xs"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                <div>
                  <label className={`block mb-1 ${styles.label}`}>Date</label>
                  <Field
                    type="date"
                    name="declarationDate"
                    className="w-full border px-3 py-2 rounded"
                  />
                  <ErrorMessage
                    name="declarationDate"
                    component="div"
                    className="text-red-500 text-xs"
                  />
                </div>
                <div>
                  <label className={`block mb-1 ${styles.label}`}>Place</label>
                  <Field
                    name="declarationPlace"
                    className="w-full border px-3 py-2 rounded"
                  />
                  <ErrorMessage
                    name="declarationPlace"
                    component="div"
                    className="text-red-500 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Mobile & OTP */}
            <div className="space-y-2">
              <label className={`block mb-1 ${styles.label}`}>
                Mobile Number
              </label>
              <div className="flex gap-2 items-center">
                <Field
                  name="mobile"
                  className="flex-1 border px-3 py-2 rounded"
                  placeholder="Enter mobile number"
                  disabled={otpVerified}
                />
                {otpVerified ? (
                  <div className="text-green-600 flex items-center gap-1">
                    <CheckCircle2 size={20} />
                    <span className="text-sm">Verified</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="bg-blue-500 text-white px-3 py-2 rounded"
                    onClick={() => handleSendOTP(values.mobile, setFieldValue)}
                  >
                    Send OTP
                  </button>
                )}
              </div>
              <ErrorMessage
                name="mobile"
                component="div"
                className="text-red-500 text-xs"
              />
            </div>

            {/* OTP Modal  */}
            <Modal
              isOpen={otpModalOpen}
              onRequestClose={() => setOtpModalOpen(false)}
              style={customStyles}
              contentLabel="OTP Modal"
              ariaHideApp={false}
            >
              <h2 className="text-xl font-bold mb-4">Enter OTP</h2>
              <Field
                name="otp"
                placeholder="Enter 6-digit OTP"
                className="border px-4 py-2 rounded w-full"
              />
              <ErrorMessage
                name="otp"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
              <div className="flex justify-end mt-4">
                <button
                  type="button"
                  className="bg-green-600 text-white px-4 py-2 rounded"
                  onClick={() => handleVerifyOtp(values)}
                >
                  Verify OTP
                </button>
              </div>
            </Modal>

            <div className="text-center pt-4">
              <button
                type="submit"
                disabled={ambLoading}
                className={`bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600 ${
                  ambLoading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {ambLoading ? "Submitting..." : "Add Vehicle"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default AmbulanceVehicleForm;
