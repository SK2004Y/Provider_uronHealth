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
exports.FormField = void 0;
var formik_1 = require("formik");
var Yup = require("yup");
var react_1 = require("react");
var react_hot_toast_1 = require("react-hot-toast");
var profileApi_1 = require("../../../../../../redux/features/services/dprofile/profileApi");
var react_redux_1 = require("react-redux");
var navigation_1 = require("next/navigation");
var react_select_1 = require("react-select");
var onboardingSlice_1 = require("../../../../../../redux/features/onboarding/onboardingSlice");
var react_redux_2 = require("react-redux");
// Reusable Form Field Component
var FormField = function (_a) {
    var label = _a.label, name = _a.name, _b = _a.type, type = _b === void 0 ? "text" : _b;
    return (<div className="flex flex-col gap-1">
    <label className="text-sm font-semibold text-gray-700">{label}</label>
    <formik_1.Field name={name} type={type} className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"/>
    <formik_1.ErrorMessage name={name} component="div" className="text-red-500 text-sm"/>
  </div>);
};
exports.FormField = FormField;
var specializationOptions = [
    { value: "Cardiologist", label: "Cardiologist" },
    { value: "Dermatologist", label: "Dermatologist" },
    { value: "Neurologist", label: "Neurologist" },
    { value: "Orthopedic", label: "Orthopedic" },
    { value: "Pediatrician", label: "Pediatrician" },
    // add more as needed
];
var DoctorProfileForm = function () {
    var _a = (0, react_1.useState)(null), avatarPreview = _a[0], setAvatarPreview = _a[1];
    var _b = (0, profileApi_1.useCreateDoctorMutation)(), createDoctor = _b[0], _c = _b[1], isLoading = _c.isLoading, isSuccess = _c.isSuccess;
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    var router = (0, navigation_1.useRouter)();
    var dispatch = (0, react_redux_2.useDispatch)();
    var _d = (0, react_1.useState)({
        lat: "",
        lon: "",
        city: "",
        state: "",
        pincode: "",
        address: "",
        landmark: "",
    }), geo = _d[0], setGeo = _d[1];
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
    (0, react_1.useEffect)(function () {
        if (isSuccess) {
            dispatch((0, onboardingSlice_1.setCurrentStep)(3));
            router.push("/services/selling/profile");
        }
    }, [isSuccess, router]);
    var initialValues = {
        userId: user === null || user === void 0 ? void 0 : user._id,
        specialization: [""],
        registrationNumber: "",
        experience: "",
        gstNumber: "",
        licenceNumber: "",
        address: "",
        location: {
            coordinates: [geo.lon, geo.lat],
            city: geo.city,
            state: geo.state,
            pincode: geo.pincode,
            address: geo.address,
            landmark: geo.landmark,
        },
        accountDetails: {
            HolderName: "",
            Ifsc: "",
            accountNumber: "",
            bankName: "",
        },
        avatar: null,
    };
    var validationSchema = Yup.object().shape({
        userId: Yup.string(),
        specialization: Yup.array().of(Yup.string().required("Required")),
        experience: Yup.number().min(0),
        gstNumber: Yup.string()
            .matches(/^([0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1})$/, "Invalid GST Number")
            .required("GST Number is required"),
        licenceNumber: Yup.string(),
        address: Yup.string(),
        location: Yup.object().shape({
            coordinates: Yup.array().of(Yup.string().required("Required")).length(2),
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
    var handleAvatarChange = function (e, setFieldValue) {
        var _a;
        var file = (_a = e.currentTarget.files) === null || _a === void 0 ? void 0 : _a[0];
        if (file) {
            setFieldValue("avatar", file);
            var reader_1 = new FileReader();
            reader_1.onloadend = function () { return setAvatarPreview(reader_1.result); };
            reader_1.readAsDataURL(file);
        }
        else {
            setFieldValue("avatar", null);
        }
    };
    var handleSubmit = function (values) { return __awaiter(void 0, void 0, void 0, function () {
        var formData, exclude, res, err_1;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    formData = new FormData();
                    if (values.avatar)
                        formData.append("avatar", values.avatar);
                    values.specialization.forEach(function (spec, i) {
                        return formData.append("specialization[".concat(i, "]"), spec);
                    });
                    formData.append("location", JSON.stringify(values.location));
                    formData.append("accountDetails", JSON.stringify(values.accountDetails));
                    exclude = ["avatar", "specialization", "location", "accountDetails"];
                    Object.keys(values).forEach(function (key) {
                        if (!exclude.includes(key))
                            formData.append(key, values[key]);
                    });
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, createDoctor(formData).unwrap()];
                case 2:
                    res = _b.sent();
                    react_hot_toast_1.default.success("Thanks  for completing your profile!");
                    console.log("Submitted:", res);
                    return [3 /*break*/, 4];
                case 3:
                    err_1 = _b.sent();
                    console.error("Error:", err_1);
                    react_hot_toast_1.default.error(((_a = err_1 === null || err_1 === void 0 ? void 0 : err_1.data) === null || _a === void 0 ? void 0 : _a.message) || "Failed to submit profile.");
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    return (<>
      <div className="max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-2xl my-10">
        <h3 className="text-3xl font-bold text-blue-400 mb-6 text-center">
          Complete Your Doctor Profile
        </h3>

        <formik_1.Formik initialValues={initialValues} enableReinitialize validationSchema={validationSchema} onSubmit={handleSubmit}>
          {function (_a) {
            var setFieldValue = _a.setFieldValue, values = _a.values;
            return (<formik_1.Form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-1">
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Specializations
                </label>
                <react_select_1.default isMulti name="specialization" options={specializationOptions} className="basic-multi-select" classNamePrefix="select" onChange={function (selectedOptions) {
                    return setFieldValue("specialization", selectedOptions.map(function (opt) { return opt.value; }));
                }} value={specializationOptions.filter(function (opt) {
                    return values.specialization.includes(opt.value);
                })}/>
                <formik_1.ErrorMessage name="specialization" component="div" className="text-red-500 text-sm mt-1"/>
              </div>

              {/* Basic Info */}
              <exports.FormField label="Licence Number" name="registrationNumber"/>
              <exports.FormField label="Experience (in years)" name="experience" type="number"/>
              <exports.FormField label="GST Number" name="gstNumber"/>

              {/* <FormField label="Clinic Address" name="address" /> */}

              {/* Geo Fields (Auto-Filled) */}
              <div className="md:col-span-2">
                <div className="flex items-center justify-between mb-2">
                  {/* <h2 className="text-sm font-semibold text-gray-700">
                Professional Location
              </h2> */}
                  <button type="button" className="text-blue-600 underline text-sm cursor-pointer" onClick={function () { return __awaiter(void 0, void 0, void 0, function () {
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
                                                coordinates: [
                                                    longitude.toString(),
                                                    latitude.toString(),
                                                ],
                                                city: data.address.city || "",
                                                state: data.address.state || "",
                                                pincode: data.address.postcode || "",
                                                address: data.display_name || "",
                                                landmark: data.address.suburb ||
                                                    data.address.neighbourhood ||
                                                    "",
                                            };
                                            // Update Formik fields
                                            setFieldValue("location", locData);
                                            react_hot_toast_1.default.success("Location fetched successfully!");
                                            return [2 /*return*/];
                                    }
                                });
                            }); });
                        }
                        else {
                            react_hot_toast_1.default.error("Geolocation is not supported by this browser.");
                        }
                        return [2 /*return*/];
                    });
                }); }}>
                    📍Share Location
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <exports.FormField label="City" name="location.city"/>
                  <exports.FormField label="State" name="location.state"/>
                  <exports.FormField label="Pincode" name="location.pincode"/>
                  <exports.FormField label="Full Address" name="location.address"/>
                </div>
              </div>

              {/* Account Information Section */}
              <div className="md:col-span-2 bg-white rounded-2xl shadow-md px-8 py-6 mb-5 w-full">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-6 border-b-2 border-gray-300 pb-3">
                  <span className="text-2xl">💳</span>
                  <span>Account Details</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-8 gap-y-6">
                  <exports.FormField label="Account Holder Name" name="accountDetails.HolderName"/>
                  <exports.FormField label="Bank Name" name="accountDetails.bankName"/>
                  <exports.FormField label="IFSC Code" name="accountDetails.Ifsc"/>
                  <exports.FormField label="Account Number" name="accountDetails.accountNumber" value={values.accountDetails.accountNumber} onChange={setFieldValue}/>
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
                    <input type="file" accept="image/*" onChange={function (e) { return handleAvatarChange(e, setFieldValue); }} className="file-input file-input-bordered w-full"/>
                  </div>
                  {avatarPreview && (<div className="flex justify-center md:justify-start">
                      <img src={avatarPreview} alt="Avatar Preview" className="w-32 h-32 rounded-full object-cover border-2 border-gray-300 shadow"/>
                    </div>)}
                </div>
              </div>

              {/* Submit Button */}
              <div className="md:col-span-2">
                <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-lg w-full hover:bg-blue-700 transition" disabled={isLoading}>
                  {isLoading ? "Submitting..." : "Submit Profile"}
                </button>
              </div>
            </formik_1.Form>);
        }}
        </formik_1.Formik>
      </div>



     
        
   
    </>);
};
exports.default = DoctorProfileForm;
