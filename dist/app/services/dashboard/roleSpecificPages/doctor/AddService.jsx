"use client";
"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var formik_1 = require("formik");
var Yup = require("yup");
var react_redux_1 = require("react-redux");
var ServiceApi_1 = require("@/redux/features/services/dprofile/ServiceApi");
var react_hot_toast_1 = require("react-hot-toast");
var AddService_1 = require("../radiology/AddService");
var ClinicAddService_1 = require("../clinic/ClinicAddService");
var AddServices_1 = require("../resort/AddServices");
var AddService_2 = require("../touroperator/AddService");
var DoctorAddServiceForm = function () {
    // For image preview
    var _a = (0, react_1.useState)(null), imagePreview = _a[0], setImagePreview = _a[1];
    // Edit mode toggle for the form
    var _b = (0, react_1.useState)(true), editMode = _b[0], setEditMode = _b[1];
    // Discount calculation
    var _c = (0, react_1.useState)(null), discountAmount = _c[0], setDiscountAmount = _c[1];
    // Mutation to submit the doctor service
    var _d = (0, ServiceApi_1.useCreateDoctorServiceMutation)(), createDoctorService = _d[0], _e = _d[1], isLoading = _e.isLoading, isError = _e.isError;
    // Get user from redux store
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    // Geolocation state for location fields
    var _f = (0, react_1.useState)({
        lat: "",
        lon: "",
        city: "",
        state: "",
        pincode: "",
        address: "",
        landmark: "",
    }), geo = _f[0], setGeo = _f[1];
    // Fetch user's current location using Geolocation API on component mount
    (0, react_1.useEffect)(function () {
        navigator.geolocation.getCurrentPosition(function (pos) { return __awaiter(void 0, void 0, void 0, function () {
            var _a, latitude, longitude, response, data;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = pos.coords, latitude = _a.latitude, longitude = _a.longitude;
                        return [4 /*yield*/, fetch("https://geocode.maps.co/reverse?lat=".concat(latitude, "&lon=").concat(longitude))];
                    case 1:
                        response = _b.sent();
                        return [4 /*yield*/, response.json()];
                    case 2:
                        data = _b.sent();
                        // Fill geo fields with API data
                        setGeo({
                            lat: latitude.toString(),
                            lon: longitude.toString(),
                            city: data.address.city || "",
                            state: data.address.state || "",
                            pincode: data.address.postcode || "",
                            address: data.display_name || "",
                            landmark: data.address.suburb || "",
                        });
                        return [2 /*return*/];
                }
            });
        }); });
    }, []);
    // Formik setup for form state and validation
    var formik = (0, formik_1.useFormik)({
        initialValues: {
            userId: user === null || user === void 0 ? void 0 : user._id,
            serviceName: "",
            description: "",
            fee: "",
            estimatedPrice: "",
            mode: "",
            duration: "",
            customDoctorType: "",
            availability: "",
            location: {
                coordinates: [geo.lon, geo.lat],
                city: geo.city,
                state: geo.state,
                pincode: geo.pincode,
                address: geo.address,
                landmark: geo.landmark,
            },
            image: null,
        },
        // Yup validation rules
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
                then: function (schema) {
                    return schema.required("Doctor Type is required for custom duration");
                },
            }),
            availability: Yup.string().required("Availability is required"),
            location: Yup.object().shape({
                coordinates: Yup.array()
                    .of(Yup.string().required("Required"))
                    .length(2),
                city: Yup.string(),
                state: Yup.string(),
                pincode: Yup.string(),
                address: Yup.string(),
                landmark: Yup.string(),
            }),
            image: Yup.mixed().nullable(),
        }),
        // Form submit handler
        onSubmit: function (values_1, _a) { return __awaiter(void 0, [values_1, _a], void 0, function (values, _b) {
            var formData, res, error_1;
            var resetForm = _b.resetForm;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _c.trys.push([0, 2, , 3]);
                        formData = new FormData();
                        formData.append("userId", values.userId);
                        formData.append("serviceName", values.serviceName);
                        formData.append("description", values.description);
                        formData.append("fee", values.fee.toString());
                        formData.append("estimatedPrice", values.estimatedPrice.toString());
                        formData.append("mode", values.mode);
                        formData.append("duration", values.duration);
                        formData.append("customDoctorType", values.customDoctorType);
                        formData.append("availability", values.availability);
                        formData.append("location", JSON.stringify(values.location));
                        if (values.image) {
                            formData.append("image", values.image);
                        }
                        return [4 /*yield*/, createDoctorService(formData).unwrap()];
                    case 1:
                        res = _c.sent();
                        react_hot_toast_1.default.success("Service submitted successfully!");
                        console.log("Service created:", res);
                        resetForm(); // ✅ Clear form
                        return [3 /*break*/, 3];
                    case 2:
                        error_1 = _c.sent();
                        console.error("Error submitting service:", error_1);
                        alert("Failed to submit service.");
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); },
    });
    // Calculate discount when fee or estimate changes
    (0, react_1.useEffect)(function () {
        var fee = parseFloat(formik.values.fee);
        var est = parseFloat(formik.values.estimatedPrice);
        if (!isNaN(fee) && !isNaN(est) && est > fee) {
            var discount = est - fee;
            setDiscountAmount(discount);
        }
        else {
            setDiscountAmount(null);
        }
    }, [formik.values.fee, formik.values.estimatedPrice]);
    // Handle image file selection and preview
    var handleImageChange = function (e) {
        var _a;
        var file = (_a = e.currentTarget.files) === null || _a === void 0 ? void 0 : _a[0];
        if (file) {
            formik.setFieldValue("image", file);
            var reader_1 = new FileReader();
            reader_1.onloadend = function () { return setImagePreview(reader_1.result); };
            reader_1.readAsDataURL(file);
        }
    };
    // 🧾 UI STARTS HERE
    return (<>
       <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Left Side: Form */}
        <div className="w-full md:w-1/2 bg-white p-6 shadow-lg rounded-xl">
          <h2 className="text-xl font-bold text-blue-700 mb-4">
            Doctor Service Form
          </h2>

          <form onSubmit={formik.handleSubmit} className="space-y-4">
            <input type="text" name="serviceName" placeholder="Service Name" onChange={formik.handleChange} value={formik.values.serviceName} className="w-full border px-4 py-2 rounded"/>

            <textarea name="description" placeholder="Service Description" rows={3} onChange={formik.handleChange} value={formik.values.description} className="w-full border px-4 py-2 rounded"/>

            {/* Fee and Estimate */}
            <div className="flex gap-4">
              <input type="text" name="fee" placeholder="Fee (₹)" onChange={formik.handleChange} value={formik.values.fee} className="w-full border px-4 py-2 rounded"/>
              <input type="text" name="estimatedPrice" placeholder="Estimated Price (₹)" onChange={formik.handleChange} value={formik.values.estimatedPrice} className="w-full border px-4 py-2 rounded"/>
            </div>

            {/* Duration Select */}
            <select name="duration" onChange={formik.handleChange} value={formik.values.duration} className="w-full border px-4 py-2 rounded">
              <option value="">Select Duration</option>
              <option value="15">15 Minutes</option>
              <option value="30">30 Minutes</option>
              <option value="45">45 Minutes</option>
              <option value="custom">Custom</option>
            </select>

            {/* Show doctor type input only if duration = custom */}
            {formik.values.duration === "custom" && (<input type="text" name="customDoctorType" placeholder="Doctor Type" onChange={formik.handleChange} value={formik.values.customDoctorType} className="w-full border px-4 py-2 rounded"/>)}

            {/* Availability Dropdown */}
            <select name="availability" onChange={formik.handleChange} value={formik.values.availability} className="w-full border px-4 py-2 rounded">
              <option value="">Select Availability</option>
              <option value="weekdays">Weekdays</option>
              <option value="weekends">Weekends</option>
              <option value="both">Both</option>
            </select>

            {/* Image Upload */}
            <div className="flex items-center gap-4">
              <input type="file" accept="image/*" onChange={handleImageChange} className="border p-2 rounded"/>
              {imagePreview && (<img src={imagePreview} alt="Preview" className="w-14 h-14 object-cover rounded shadow"/>)}
            </div>

            {/* Share Location Button */}
            <button type="button" className="text-blue-600 underline text-sm" onClick={function () { return __awaiter(void 0, void 0, void 0, function () {
            return __generator(this, function (_a) {
                if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(function (pos) { return __awaiter(void 0, void 0, void 0, function () {
                        var _a, latitude, longitude, res, data, locData;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    _a = pos.coords, latitude = _a.latitude, longitude = _a.longitude;
                                    return [4 /*yield*/, fetch("https://geocode.maps.co/reverse?lat=".concat(latitude, "&lon=").concat(longitude))];
                                case 1:
                                    res = _b.sent();
                                    return [4 /*yield*/, res.json()];
                                case 2:
                                    data = _b.sent();
                                    locData = {
                                        coordinates: [longitude.toString(), latitude.toString()],
                                        city: data.address.city || "",
                                        state: data.address.state || "",
                                        pincode: data.address.postcode || "",
                                        address: data.display_name || "",
                                        landmark: data.address.suburb || data.address.neighbourhood || "",
                                    };
                                    formik.setFieldValue("location", locData);
                                    react_hot_toast_1.default.success("Location fetched successfully!");
                                    return [2 /*return*/];
                            }
                        });
                    }); });
                }
                else {
                    react_hot_toast_1.default.error("Geolocation is not supported.");
                }
                return [2 /*return*/];
            });
        }); }}>
              📍Share Location
            </button>

            {/* Submit Button */}
            {/* <button
          type="submit"
          className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
        >
          Submit Service
        </button> */}

            <div className="flex gap-6">
              <button type="submit" className="bg-blue-500 text-white w-[90%] py-2 rounded hover:bg-blue-700 ">
                Submit Service
              </button>

              <button type="button" onClick={function () {
            formik.handleSubmit(); // Trigger same form submission
            // resetForm is already called inside onSubmit after success
        }} className="bg-green-500 text-white w-[90%] py-2 rounded hover:bg-green-700">
                Save and Add New
              </button>
            </div>
          </form>
        </div>

        {/* Right Side: Preview Card */}
        <div className="w-full md:w-1/2 bg-white p-6 shadow-xl rounded-xl flex flex-col items-center text-center">
          {imagePreview && (<img src={imagePreview} alt="Service" className="w-full max-w-sm h-40 object-cover rounded-lg mb-4"/>)}
          <h3 className="text-lg font-bold">{formik.values.serviceName}</h3>
          <p className="text-sm text-gray-600">
            {formik.values.description || "No description yet"}
          </p>
          <div className="text-gray-600 mt-2">
            <p>
              <strong>Fee:</strong> ₹{formik.values.fee || "0"}
            </p>
            <p>
              <strong>Estimated:</strong> ₹{formik.values.estimatedPrice || "0"}
            </p>
            {discountAmount !== null && (<p className="text-green-600 font-semibold">
                You save ₹{discountAmount.toFixed(2)}
              </p>)}
          </div>
          <p className="text-sm mt-2 text-gray-500">
            <strong>Duration:</strong> {formik.values.duration}
            {formik.values.customDoctorType &&
            " (".concat(formik.values.customDoctorType, ")")}
          </p>
          <p className="text-sm text-gray-500">
            <strong>Availability:</strong> {formik.values.availability}
          </p>
        </div>
      </div>
    </div>


    <div>
      <AddService_1.default />
    </div>

    <div>
      <ClinicAddService_1.default />
    </div>




    <div>
      <AddServices_1.default />
    </div>


    <div>
      <AddService_2.default />
    </div>
    </>);
};
exports.default = DoctorAddServiceForm;
