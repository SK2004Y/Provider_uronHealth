"use client";

import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";

import { setCurrentStep } from "@/redux/features/onboarding/onboardingSlice";
import { useCreateClinicMutation } from "../../../../../../redux/features/services/hospital/profileApi";

// --- Small reusable form field that forwards any extra props to Formik's Field ---
export const FormField = ({ label, name, type = "text", ...rest }: any) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-semibold text-gray-700">{label}</label>
    <Field
      name={name}
      type={type}
      {...rest}
      className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
    <ErrorMessage name={name} component="div" className="text-red-500 text-sm" />
  </div>
);

const ClinicProfile = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const user = useSelector((state: any) => state.auth?.user);

  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [createClinic, { isLoading, isSuccess }] = useCreateClinicMutation();

  // If mutation succeeded, navigate to next step
  useEffect(() => {
    if (isSuccess) {
      dispatch(setCurrentStep(3));
      router.push("/services/selling/profile");
    }
  }, [isSuccess, router, dispatch]);

  // --- Important: keep initial values typed consistently with the schema ---
  const initialValues = {
    userId: user?._id || "",
    registrationNumber: "",
    experience: 0, // number (was "" before which will cause Yup.number() to fail validation)
    gstNumber: "",
    address: "",
    location: {
      // Keep coordinates as strings but present as an array of two items
      coordinates: ["", ""],
      city: "",
      state: "",
      pincode: "",
      address: "",
      landmark: "",
    },
    accountDetails: {
      HolderName: "",
      Ifsc: "",
      accountNumber: "",
      bankName: "",
    },
    avatar: null,
  };

  // --- Validation: make location optional or relax strict requirements if you want to allow submission without location ---
  const validationSchema = Yup.object().shape({
    userId: Yup.string(),
    registrationNumber: Yup.string().required("Required"),
    experience: Yup.number().min(0, "Must be >= 0").required("Required"),
    gstNumber: Yup.string()
      .matches(
        /^([0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1})$/,
        "Invalid GST Number"
      )
      .required("GST Number is required"),
    // Make location not strictly required — change to `.nullable()` or remove nested required checks
    location: Yup.object().shape({
      coordinates: Yup.array().of(Yup.string()).length(2),
      city: Yup.string(),
      state: Yup.string(),
      pincode: Yup.string(),
      address: Yup.string(),
      landmark: Yup.string(),
    }),
    accountDetails: Yup.object().shape({
      HolderName: Yup.string().required("Required"),
      Ifsc: Yup.string()
        .matches(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Invalid IFSC code")
        .required("Required"),
      accountNumber: Yup.string().required("Account Number is required"),
      bankName: Yup.string().required("Required"),
    }),
  });

  // Helper to mark all fields as touched so errors show up after a submit attempt
  const touchAll = (obj: any) => {
    if (Array.isArray(obj)) return obj.map(() => true);
    if (obj && typeof obj === "object") {
      const res: any = {};
      Object.keys(obj).forEach((k) => (res[k] = touchAll(obj[k])));
      return res;
    }
    return true;
  };

  // Centralized submit wrapper: validates first, marks touched, shows toast, then calls the real submit
  const onSubmitWrapper = async (values: any, formikHelpers: any) => {
    // force validation and get errors
    const errors = await formikHelpers.validateForm();
    if (Object.keys(errors).length > 0) {
      // make sure errors are visible in UI
      formikHelpers.setTouched(touchAll(values), false);
      toast.error("Please fix the highlighted errors before submitting.");
      // Also log errors in console for debugging
      console.warn("Validation prevented submit. Errors:", errors);
      return;
    }

    // If validation passed, call the actual submit
    try {
      // Build FormData
      const formData = new FormData();
      if (values.avatar) formData.append("avatar", values.avatar);

      // Append complex objects as JSON
      formData.append("location", JSON.stringify(values.location || {}));
      formData.append("accountDetails", JSON.stringify(values.accountDetails || {}));

      // Append primitive fields
      const exclude = ["avatar", "location", "accountDetails"];
      Object.keys(values).forEach((key) => {
        if (!exclude.includes(key)) formData.append(key, values[key]);
      });

      // Debug log before calling the mutation
      console.log("Calling createClinic with FormData (preview):", values);

      // IMPORTANT: Do NOT set Content-Type header manually in your RTK Query endpoint if you send FormData.
      // The browser will set the proper multipart boundary for you. If your baseQuery or endpoint forces
      // 'application/json' you'll need to special-case this endpoint to allow multipart/form-data.

      const res = await createClinic(formData).unwrap();
      toast.success("Thanks for completing your profile!");
      console.log("Submitted successfully:", res);
    } catch (err: any) {
      console.error("Error from createClinic:", err);
      toast.error(err?.data?.message || "Failed to submit profile.");
    }
  };

  const handleAvatarChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setFieldValue: any
  ) => {
    const file = e.currentTarget.files?.[0];
    if (file) {
      setFieldValue("avatar", file);
      const reader = new FileReader();
      reader.onloadend = () => setAvatarPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setFieldValue("avatar", null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-2xl my-10">
      <h1 className="text-2xl font-bold text-blue-500 mb-6 text-center">
        Complete your Clinic Profile
      </h1>

      <Formik
        initialValues={initialValues}
        enableReinitialize
        validationSchema={validationSchema}
        onSubmit={onSubmitWrapper}
      >
        {({ setFieldValue, values, errors, touched }) => (
          <Form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Info */}
            <FormField label="NABH accreditation Number" name="registrationNumber" />
            <FormField label="Experience (in years)" name="experience" type="number" />
            <FormField label="GST Number" name="gstNumber" />

            {/* Geo Fields (Auto-Filled) */}
            <div className="md:col-span-2">
              <div className="flex items-center justify-between mb-2">
                <button
                  type="button"
                  className="text-blue-600 underline text-sm cursor-pointer"
                  onClick={async () => {
                    if (navigator.geolocation) {
                      navigator.geolocation.getCurrentPosition(async (pos) => {
                        const { latitude, longitude } = pos.coords;
                        try {
                          const res = await fetch(
                            `https://geocode.maps.co/reverse?lat=${latitude}&lon=${longitude}`
                          );
                          const data = await res.json();
                          const locData = {
                            coordinates: [longitude.toString(), latitude.toString()],
                            city: data.address.city || data.address.town || "",
                            state: data.address.state || "",
                            pincode: data.address.postcode || "",
                            address: data.display_name || "",
                            landmark: data.address.suburb || data.address.neighbourhood || "",
                          };

                          setFieldValue("location", locData);
                          toast.success("Location fetched successfully!");
                        } catch (e) {
                          console.error("Reverse geocoding failed", e);
                          toast.error("Failed to fetch address from coordinates.");
                        }
                      });
                    } else {
                      toast.error("Geolocation is not supported by this browser.");
                    }
                  }}
                >
                  📍Share Location
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField label="City" name="location.city" />
                <FormField label="State" name="location.state" />
                <FormField label="Pincode" name="location.pincode" />
                <FormField label="Full Address" name="location.address" />
              </div>
            </div>

            {/* Account Information Section */}
            <div className="md:col-span-2 bg-white rounded-2xl shadow-md px-8 py-6 mb-5 w-full">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-6 border-b-2 border-gray-300 pb-3">
                <span className="text-2xl">💳</span>
                <span>Account Details</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-8 gap-y-6">
                <FormField label="Account Holder Name" name="accountDetails.HolderName" />
                <FormField label="Bank Name" name="accountDetails.bankName" />
                <FormField label="IFSC Code" name="accountDetails.Ifsc" />
                <FormField label="Account Number" name="accountDetails.accountNumber" />
              </div>
            </div>

            {/* Avatar Upload Section */}
            <div className="md:col-span-2 bg-white rounded-2xl shadow-md px-8 py-6 w-full">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-6 border-b-2 border-gray-300 pb-3">
                <span className="text-2xl">🖼️</span>
                <span>Profile Avatar</span>
              </h2>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                <div className="w-full md:w-1/2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleAvatarChange(e, setFieldValue)}
                    className="file-input file-input-bordered w-full"
                  />
                </div>
                {avatarPreview && (
                  <div className="flex justify-center md:justify-start">
                    <img
                      src={avatarPreview}
                      alt="Avatar Preview"
                      className="w-32 h-32 rounded-full object-cover border-2 border-gray-300 shadow"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="md:col-span-2">
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg w-full hover:bg-blue-700 transition"
                disabled={isLoading}
                onClick={() => console.log("Submit button clicked (ui)")}
              >
                {isLoading ? "Submitting..." : "Submit Profile"}
              </button>
            </div>

    
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ClinicProfile;
