"use client";

import { Formik, Form, Field, ErrorMessage, FormikHelpers } from "formik";
import * as Yup from "yup";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useCreateHospitalServicesMutation } from "@/redux/features/services/clinic/serviceApi";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { store } from "@/redux/store";
// import styles from "../../../../styles/Service.styles/styles"; // CSS module exported as TS
import styles from "../../../../styles/Service.styles"
import Image from "next/image";
// Define static options
const CATEGORIES = [
  { value: "Consultancy", label: "Consultancy" },
  { value: "Procedure", label: "Procedure" },
  { value: "Ancillary", label: "Ancillary" },
  { value: "Room", label: "Room" },
];
const MODES = [
  { value: "Online", label: "Online" },
  { value: "Offline", label: "Offline" },
  { value: "Inhome", label: "Inhome" },
  { value: "Hybrid", label: "Hybrid" },
  { value: "e_clinic", label: "e-clinic" },
];


const HospitalServiceForm = () => {
  // Geolocation state
  const [geo, setGeo] = useState({
    lat: "",
    lon: "",
    city: "",
    state: "",
    pincode: "",
    address: "",
    landmark: "",
  });
  // Image upload state
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  const [createHospitalServices, { isLoading }] =
    useCreateHospitalServicesMutation();
  const user = useSelector((state: store) => state.auth.user);
  const router = useRouter();
  const [action, setAction] = useState<"save" | "save_new">("save");

  // Fetch location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      const res = await fetch(
        `https://geocode.maps.co/reverse?lat=${latitude}&lon=${longitude}`
      );
      const data = await res.json();
      setGeo({
        lat: latitude.toString(),
        lon: longitude.toString(),
        city: data.address.city || "",
        state: data.address.state || "",
        pincode: data.address.postcode || "",
        address: data.display_name || "",
        landmark: data.address.suburb || "",
      });
    });
  }, []);

  // Handle multiple image selection
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selected = Array.from(e.target.files);
    const total = [...images, ...selected].slice(0, 5); // limit to max 5 images
    setImages(total);
    const totalPreviews = total.map((file) => URL.createObjectURL(file));
    setPreviews(totalPreviews);
  };

  const removeImage = (index: number) => {
    const imgs = [...images];
    imgs.splice(index, 1);
    setImages(imgs);
    const prev = imgs.map((file) => URL.createObjectURL(file));
    setPreviews(prev);
  };

  // Initial form values
  const initialValues = {
    userId: user?._id || "",
    category: "",
    roomTypes: [],
    acRoomPrice: "",
    nonAcRoomPrice: "",
    modes: [],
    serviceName: "",
    description: "",
    offlineServicePrice: "",
    onlinePrice: "",
    homeServicePrice: "",
    hybridServicePrice: "",
    e_clinicServicePrice: "",
    address: geo.address || "",
    location: {
      coordinates: [geo.lon || "0", geo.lat || "0"],
      city: geo.city || "",
      state: geo.state || "",
      pincode: geo.pincode || "",
      landmark: geo.landmark || "",
    },
  };

  // Validation schema
  const validationSchema = Yup.object({
    category: Yup.string().required("Select a category"),
    roomTypes: Yup.array().when("category", {
      is: "Room",
      then: (schema) => schema.min(1, "Select at least one room type"),
    }),
    acRoomPrice: Yup.number().when(["category", "roomTypes"], {
      is: (cat: string, types: string[]) =>
        cat === "Room" && types.includes("AC Room"),
      then: (schema) => schema.required("AC room price is required").min(1),
    }),
    nonAcRoomPrice: Yup.number().when(["category", "roomTypes"], {
      is: (cat: string, types: string[]) =>
        cat === "Room" && types.includes("Non-AC Room"),
      then: (schema) => schema.required("Non-AC room price is required").min(1),
    }),
    modes: Yup.array().min(1, "Select at least one mode"),
    serviceName: Yup.string().required("Service name required"),
    description: Yup.string().required("Description required"),
    estimatedPrice: Yup.string(),
    homeServicePrice: Yup.number().when("modes", {
      is: (m: string[]) => m.includes("Inhome"),
      then: (s) => s.required().min(1),
    }),
    hybridServicePrice: Yup.number().when("modes", {
      is: (m: string[]) => m.includes("Hybrid"),
      then: (s) => s.required().min(1),
    }),
    e_clinicServicePrice: Yup.number().when("modes", {
      is: (m: string[]) => m.includes("e-clinic"),
      then: (s) => s.required().min(1),
    }),
    onlinePrice: Yup.number().when("modes", {
      is: (m: string[]) => m.includes("Online"),
      then: (s) => s.required().min(0),
    }),
   offlineServicePrice: Yup.number().when("modes", {
         is: (m: string[]) => m.includes("Offline"),
         then: (s) => s.required().min(0),
       }),
  });

  //handle submit

  const handleSubmit = async (
    values: typeof initialValues,
    formikHelpers: FormikHelpers<typeof initialValues>
  ) => {
    const formData = new FormData();

    console.log("Clinic service creation initiated...");
    formData.append("userId", values.userId);
    formData.append("category", values.category);

    values.roomTypes.forEach((type, i) =>
      formData.append(`roomTypes[${i}]`, type)
    );

    formData.append("acRoomPrice", values.acRoomPrice?.toString() || "0");
    formData.append("nonAcRoomPrice", values.nonAcRoomPrice?.toString() || "0");
    values.modes.forEach((mode, i) => {
      formData.append(`modes[${i}]`, mode);
    });

    formData.append("serviceName", values.serviceName);
    formData.append("description", values.description);
    formData.append("onlinePrice", values.onlinePrice?.toString() || "0");
    formData.append(
      "offlineServicePrice",
      values.offlineServicePrice?.toString() || "0"
    );

    formData.append(
      "homeServicePrice",
      values.homeServicePrice?.toString() || "0"
    );
    formData.append(
      "hybridServicePrice",
      values.hybridServicePrice?.toString() || "0"
    );
    formData.append(
      "e_clinicServicePrice",
      values.e_clinicServicePrice?.toString() || "0"
    );

    formData.append("address", values.address);
    formData.append("location", JSON.stringify(values.location));

    images.forEach((img) => formData.append("serviceImages", img));

    // Debug: Log all form data
    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }

    try {
      const res = await createHospitalServices(formData).unwrap();
      console.log("Clinic service creation response:", res);

      toast.success("Service created successfully");
      if (action === "save_new") {
        formikHelpers.resetForm();
        setImages([]);
        setPreviews([]);
      } else {
        router.push("/services/dashboard");
      }
    } catch (err: any) {
      console.error("Submission failed:", err);
      toast.error(err?.data?.message || "Service creation failed");
    }
  };

  return (
    <div className={styles.container}>
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Add Hospital Service
      </h2>
      <Formik
        initialValues={initialValues}
        enableReinitialize
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, submitForm }) => (
          <Form className={styles.formGrid}>
            {/* Category */}
            <div className={styles.fullWidth}>
              <label className={styles.label}>Category</label>
              <div className={styles.optionGroup}>
                {CATEGORIES.map((opt) => (
                  <label key={opt.value} className={styles.optionLabel}>
                    <Field
                      type="radio"
                      name="category"
                      value={opt.value}
                      className="form-radio text-blue-600"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
              <ErrorMessage
                name="category"
                component="div"
                className={styles.error}
              />
            </div>



            {/* Room Type Checkboxes */}
            {values.category === "Room" && (
              <div className={styles.fullWidth}>
                <label className={styles.label}>Room Types</label>
                <div className={styles.optionGroup}>
                  {["AC Room", "Non-AC Room"].map((roomType) => (
                    <label key={roomType} className={styles.optionLabel}>
                      <Field
                        type="checkbox"
                        name="roomTypes"
                        value={roomType}
                        className="form-checkbox text-blue-600"
                      />
                      <span>{roomType}</span>
                    </label>
                  ))}
                </div>
                <ErrorMessage
                  name="roomTypes"
                  component="div"
                  className={styles.error}
                />
              </div>
            )}
            {/* AC Room Price */}
            {values.category === "Room" &&
              values.roomTypes.includes("AC Room") && (
                <div>
                  <label className={styles.label}>AC Room Price</label>
                  <Field
                    name="acRoomPrice"
                    type="number"
                    className={styles.input}
                  />
                  <ErrorMessage
                    name="acRoomPrice"
                    component="div"
                    className={styles.error}
                  />
                </div>
              )}

            {/* Non-AC Room Price */}
            {values.category === "Room" &&
              values.roomTypes.includes("Non-AC Room") && (
                <div>
                  <label className={styles.label}>Non-AC Room Price</label>
                  <Field
                    name="nonAcRoomPrice"
                    type="number"
                    className={styles.input}
                  />
                  <ErrorMessage
                    name="nonAcRoomPrice"
                    component="div"
                    className={styles.error}
                  />
                </div>
              )}




            {/* Service Name */}
            <div className={styles.fieldWrapper}>
              <label className={styles.label}>Service Name</label>
              <Field name="serviceName" className={styles.input} />
              <ErrorMessage
                name="serviceName"
                component="div"
                className={styles.error}
              />
            </div>

            {/* Description */}
            <div className={styles.fullWidth}>
              <label className={styles.label}>Description</label>
              <Field
                as="textarea"
                name="description"
                className={styles.textarea}
                rows={6}
              />
              <ErrorMessage
                name="description"
                component="div"
                className={styles.error}
              />
            </div>

            {/* Modes */}
            <div className={styles.fieldWrapper}>
              <label className={styles.label}>Can Be Served</label>
              <div className={styles.optionGroup}>
                {MODES.map((opt) => (
                  <label key={opt.value} className={styles.optionLabel}>
                    <Field
                      type="checkbox"
                      name="modes"
                      value={opt.value}
                      className="form-checkbox text-blue-600"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
              <ErrorMessage
                name="modes"
                component="div"
                className={styles.error}
              />
            </div>

            {/* online Service Price  */}

            {values.modes.includes("Online") && (
              <div>
                <label className="block text-sm font-semibold text-gray-700">
                  Online Service Price
                </label>
                <Field
                  name="onlinePrice"
                  type="number"
                  className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"
                />
                <ErrorMessage
                  name="onlinePrice"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>
            )}

            {values.modes.includes("Inhome") && (
              <div>
                <label className="block text-sm font-semibold text-gray-700">
                  In-Home Service Price
                </label>
                <Field
                  name="homeServicePrice"
                  type="number"
                  className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"
                />
                <ErrorMessage
                  name="homeServicePrice"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>
            )}

            {/* Hybrid Service Price if inhome selected */}
            {values.modes.includes("Hybrid") && (
              <div>
                <label className="block text-sm font-semibold text-gray-700">
                  Hybrid Service Price
                </label>
                <Field
                  name="hybridServicePrice"
                  type="number"
                  className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"
                />
                <ErrorMessage
                  name="hybridServicePrice"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>
            )}

            {/* e-clinic Service Price if inhome selected */}
            {values.modes.includes("e_clinic") && (
              <div>
                <label className="block text-sm font-semibold text-gray-700">
                  e-clinic Service Price
                </label>
                <Field
                  name="e_clinicServicePrice"
                  type="number"
                  className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"
                />
                <ErrorMessage
                  name="e_clinicServicePrice"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>
            )}




             {/* OfflineservicePrice clinic Service Price if inhome selected */}
                        {values.modes.includes("Offline") && (
                          <div>
                            <label className="block text-sm font-semibold text-gray-700">
                              Offline Service Price
                            </label>
                            <Field
                              name="offlineServicePrice"
                              type="number"
                              className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"
                            />
                            <ErrorMessage
                              name="offlineServicePrice"
                              component="div"
                              className="text-red-500 text-sm mt-1"
                            />
                          </div>
                        )}
            {/* Conditional price fields... same pattern using styles.input and ErrorMessage */}

            {/* Image Upload Card */}
            <div className={styles.fullWidth}>
              <label className={styles.label}>Service Images (max 5)</label>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageChange}
                className="mt-1"
              />
              <div className="flex flex-wrap gap-4 mt-2">
                {previews.map((src, idx) => (
                  <div
                    key={idx}
                    className="relative w-24 h-24 border rounded overflow-hidden"
                  >
                    <Image
                      src={src}
                      alt={`preview-${idx}`}
                      className="object-cover w-full h-full"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 text-xs"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="md:col-span-2 flex gap-4">
              <button
                type="button"
                onClick={() => {
                  setAction("save");
                  submitForm();
                }}
                disabled={isLoading}
                className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
              >
                {isLoading && action === "save" ? "Saving..." : "Save"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAction("save_new");
                  submitForm();
                }}
                disabled={isLoading}
                className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
              >
                {isLoading && action === "save_new"
                  ? "Saving..."
                  : "Save & New"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};


export default HospitalServiceForm;
