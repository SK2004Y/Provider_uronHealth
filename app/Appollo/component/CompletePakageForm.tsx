// Step 4: CompletePackageForm
import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const CompletePackageForm = () => {
  const formik = useFormik({
    initialValues: {
      department: "",
      mode: "",
      procedure: "",
      room: "",
      services: [],
    },
    validationSchema: Yup.object({
      department: Yup.string().required("Required"),
      mode: Yup.string().required("Required"),
      procedure: Yup.string().required("Required"),
      room: Yup.string().required("Required"),
    }),
    onSubmit: (values) => {
      console.log("Form Submitted", values);
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className="mt-4 space-y-4">
      {/* Department Dropdown */}
      <div>
        <label className="block font-medium text-sm">Department</label>
        <select
          name="department"
          onChange={formik.handleChange}
          value={formik.values.department}
          className="mt-1 w-full border px-3 py-2 rounded"
        >
          <option value="">Select</option>
          <option value="Dental">Dental</option>
          <option value="Gyane">Gyane</option>
        </select>
        {formik.errors.department && (
          <p className="text-red-500 text-sm mt-1">
            {formik.errors.department}
          </p>
        )}
      </div>

      {/* Mode Dropdown */}
      <div>
        <label className="block font-medium text-sm">Mode</label>
        <select
          name="mode"
          onChange={formik.handleChange}
          value={formik.values.mode}
          className="mt-1 w-full border px-3 py-2 rounded"
        >
          <option value="">Select</option>
          <option value="Online">Online</option>
          <option value="Offline">Offline</option>
          <option value="E-Clinic">E-Clinic</option>
        </select>
        {formik.errors.mode && (
          <p className="text-red-500 text-sm mt-1">{formik.errors.mode}</p>
        )}
      </div>

      {/* Procedure Dropdown */}
      <div>
        <label className="block font-medium text-sm">Procedure</label>
        <select
          name="procedure"
          onChange={formik.handleChange}
          value={formik.values.procedure}
          className="mt-1 w-full border px-3 py-2 rounded"
        >
          <option value="">Select</option>
          <option value="RCT">RCT</option>
          <option value="Scaling">Scaling</option>
        </select>
        {formik.errors.procedure && (
          <p className="text-red-500 text-sm mt-1">{formik.errors.procedure}</p>
        )}
      </div>

      {/* Room Dropdown */}
      <div>
        <label className="block font-medium text-sm">Room</label>
        <select
          name="room"
          onChange={formik.handleChange}
          value={formik.values.room}
          className="mt-1 w-full border px-3 py-2 rounded"
        >
          <option value="">Select</option>
          <option value="Non-Ac General">Non-Ac General</option>
          <option value="AC Deluxe">AC Deluxe</option>
        </select>
        {formik.errors.room && (
          <p className="text-red-500 text-sm mt-1">{formik.errors.room}</p>
        )}
      </div>

      {/* Ancillary Services Checkboxes */}
      <div>
        <label className="block font-medium text-sm mb-2">
          Ancillary Services
        </label>
        <label className="block">
          <input
            type="checkbox"
            name="services"
            value="Physiotherapy"
            onChange={formik.handleChange}
            className="mr-2"
          />
          Physiotherapy
        </label>
        <label className="block">
          <input
            type="checkbox"
            name="services"
            value="Dietician"
            onChange={formik.handleChange}
            className="mr-2"
          />
          Dietician
        </label>
      </div>

      <button
        type="submit"
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
      complete 
      </button>
    </form>
  );
};

export default CompletePackageForm;
