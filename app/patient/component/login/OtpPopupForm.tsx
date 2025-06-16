"use client";

import React, { useEffect, useRef } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useSendOtpMutation } from "../../../../redux/features/auth/authApi";

interface FormValues {
  name: string;
  phone: string;
}
interface CustomError {
  data?: {
    message?: string;
  };
}
interface Props {
  open: boolean;
  onClose: () => void;
}

const OtpPopupForm: React.FC<Props> = ({ open, onClose }) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const [sendOtp, { isLoading, isError, error }] = useSendOtpMutation();

  const formik = useFormik<FormValues>({
    initialValues: { name: "", phone: "" },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      phone: Yup.string()
        .matches(/^\+\d{10,14}$/, "Use E.164 format (e.g. +1234567890)")
        .required("Phone is required"),
    }),
    onSubmit: async (values) => {
      try {
        await sendOtp(values).unwrap();
        toast.success("OTP sent successfully!");
        onClose(); // close modal after success
      } catch (err) {
        console.error("Send OTP error:", err);
        toast.error("Failed to send OTP");
      }
    },
  });

  // Proper outside click detection
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (open) {
      document.addEventListener("mousedown", handler);
    }
    return () => document.removeEventListener("mousedown", handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999]  bg-opacity-40 flex items-center justify-center">
      <div
        ref={modalRef}
        className="bg-white w-full max-w-md p-6 rounded-lg shadow-xl relative"
      >
        <h2 className="text-xl font-semibold text-center mb-4">
          Enter Name & Phone
        </h2>

        <form onSubmit={formik.handleSubmit} noValidate>
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 mb-1">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.name}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="Your name"
            />
            {formik.touched.name && formik.errors.name && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.name}</p>
            )}
          </div>

          <div className="mb-4">
            <label htmlFor="phone" className="block text-gray-700 mb-1">
              Phone (E.164)
            </label>
            <input
              id="phone"
              name="phone"
              type="text"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.phone}
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="+1234567890"
            />
            {formik.touched.phone && formik.errors.phone && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.phone}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading || !formik.isValid}
            className={`w-full py-2 mt-2 rounded-md font-semibold text-white ${
              isLoading || !formik.isValid
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isLoading ? "Sending OTP..." : "Send OTP"}
          </button>

          {isError && (
            <p className="text-red-500 text-center text-sm mt-4">
              {(error as CustomError)?.data?.message || "Failed to send OTP"}
            </p>
          )}
        </form>

        {/* Optional close button inside */}
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-600 hover:text-red-600 text-xl"
        >
          ✖
        </button>
      </div>
    </div>
  );
};

export default OtpPopupForm;
