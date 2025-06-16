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
var react_redux_1 = require("react-redux");
var navigation_1 = require("next/navigation");
var react_select_1 = require("react-select");
var patientApi_1 = require("@/redux/features/patients/patientApi");
// Blood group options for dropdown
var bloodGroupOptions = [
    { value: "A+", label: "A+" },
    { value: "A-", label: "A-" },
    { value: "B+", label: "B+" },
    { value: "B-", label: "B-" },
    { value: "AB+", label: "AB+" },
    { value: "AB-", label: "AB-" },
    { value: "O+", label: "O+" },
    { value: "O-", label: "O-" },
];
// Reusable form field component
var FormField = function (_a) {
    var label = _a.label, name = _a.name, _b = _a.type, type = _b === void 0 ? "text" : _b, _c = _a.as, as = _c === void 0 ? "input" : _c;
    return (<div className="flex flex-col gap-1">
    <label htmlFor={name} className="text-sm font-semibold text-gray-700">
      {label}
    </label>
    <formik_1.Field id={name} name={name} type={type} as={as} className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"/>
    <formik_1.ErrorMessage name={name} component="div" className="text-red-500 text-sm"/>
  </div>);
};
exports.FormField = FormField;
var PatientProfileForm = function () {
    // Avatar preview state
    var _a = (0, react_1.useState)(null), avatarPreview = _a[0], setAvatarPreview = _a[1];
    // RTK Query mutation hook
    var _b = (0, patientApi_1.useCreatePatientMutation)(), createPatient = _b[0], _c = _b[1], isLoading = _c.isLoading, isSuccess = _c.isSuccess;
    // Get current user from Redux
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    var router = (0, navigation_1.useRouter)();
    // Geolocation state
    var _d = (0, react_1.useState)({
        lat: "",
        lon: "",
        city: "",
        state: "",
        pincode: "",
        address: "",
        landmark: "",
    }), geo = _d[0], setGeo = _d[1];
    // Fetch geolocation on mount
    (0, react_1.useEffect)(function () {
        navigator.geolocation.getCurrentPosition(function (pos) { return __awaiter(void 0, void 0, void 0, function () {
            var _a, latitude, longitude, resp, data;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = pos.coords, latitude = _a.latitude, longitude = _a.longitude;
                        return [4 /*yield*/, fetch("https://geocode.maps.co/reverse?lat=".concat(latitude, "&lon=").concat(longitude))];
                    case 1:
                        resp = _b.sent();
                        return [4 /*yield*/, resp.json()];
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
    // Redirect after successful creation
    (0, react_1.useEffect)(function () {
        if (isSuccess) {
            react_hot_toast_1.default.success("Patient profile created successfully!");
            router.push("/");
        }
    }, [isSuccess, router]);
    // Initial form values
    var initialValues = {
        userId: (user === null || user === void 0 ? void 0 : user._id) || "",
        name: "",
        bloodGroup: "",
        dob: "",
        allergies: "",
        // emergencyContacts: one or more entries
        emergencyContacts: [{ name: "", phone: "", relation: "" }],
        location: {
            coordinates: [geo.lon, geo.lat],
            city: geo.city,
            state: geo.state,
            pincode: geo.pincode,
            address: geo.address,
            landmark: geo.landmark,
        },
        avatar: null,
    };
    // Validation schema
    var validationSchema = Yup.object().shape({
        name: Yup.string().required("Name is required"),
        bloodGroup: Yup.string().required("Blood group is required"),
        dob: Yup.date().required("Date of birth is required"),
        emergencyContacts: Yup.array()
            .of(Yup.object().shape({
            name: Yup.string().required("Contact name required"),
            phone: Yup.string().required("Phone number required"),
            relation: Yup.string(),
        }))
            .min(1, "Add at least one contact"),
        location: Yup.object().shape({
            coordinates: Yup.array().of(Yup.string().required()).length(2),
            city: Yup.string(),
            state: Yup.string(),
            pincode: Yup.string(),
            address: Yup.string(),
            landmark: Yup.string(),
        }),
    });
    // Avatar change handler
    var handleAvatarChange = function (e, setFieldValue) {
        var _a, _b;
        var file = (_b = (_a = e.currentTarget.files) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : null;
        setFieldValue("avatar", file);
        if (file) {
            var reader_1 = new FileReader();
            reader_1.onloadend = function () { return setAvatarPreview(reader_1.result); };
            reader_1.readAsDataURL(file);
        }
        else {
            setAvatarPreview(null);
        }
    };
    // Form submit handler
    var handleSubmit = function (values) { return __awaiter(void 0, void 0, void 0, function () {
        var formData, err_1;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    formData = new FormData();
                    if (values.avatar)
                        formData.append("avatar", values.avatar);
                    formData.append("location", JSON.stringify({
                        coordinates: values.location.coordinates,
                        city: values.location.city,
                        state: values.location.state,
                        pincode: values.location.pincode,
                        address: values.location.address,
                        landmark: values.location.landmark,
                    }));
                    formData.append("userId", values.userId);
                    formData.append("name", values.name);
                    formData.append("bloodGroup", values.bloodGroup);
                    formData.append("dob", values.dob);
                    formData.append("allergies", values.allergies);
                    // Append each emergency contact
                    values.emergencyContacts.forEach(function (contact, idx) {
                        formData.append("emergencyContacts[".concat(idx, "][name]"), contact.name);
                        formData.append("emergencyContacts[".concat(idx, "][phone]"), contact.phone);
                        formData.append("emergencyContacts[".concat(idx, "][relation]"), contact.relation);
                    });
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, createPatient(formData).unwrap()];
                case 2:
                    _b.sent();
                    return [3 /*break*/, 4];
                case 3:
                    err_1 = _b.sent();
                    // console.error("Submission error:", err);
                    react_hot_toast_1.default.error(((_a = err_1.data) === null || _a === void 0 ? void 0 : _a.message) || "Failed to submit");
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    return (<div className="max-w-4xl mx-auto p-8 bg-white shadow-lg rounded-2xl my-10">
      <h1 className="text-3xl font-bold text-blue-600 mb-6 text-center">
        Create Patient Profile
      </h1>

      <formik_1.Formik initialValues={initialValues} enableReinitialize validationSchema={validationSchema} onSubmit={handleSubmit}>
        {function (_a) {
            var setFieldValue = _a.setFieldValue, values = _a.values;
            return (<formik_1.Form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic fields */}
            <exports.FormField label="Full Name" name="name"/>

            <div className="flex flex-col gap-1">
              <label htmlFor="bloodGroup" className="text-sm font-semibold text-gray-700">
                Blood Group
              </label>
              <react_select_1.default inputId="bloodGroup" options={bloodGroupOptions} value={bloodGroupOptions.find(function (opt) { return opt.value === values.bloodGroup; })} onChange={function (opt) { return setFieldValue("bloodGroup", opt === null || opt === void 0 ? void 0 : opt.value); }}/>
              <formik_1.ErrorMessage name="bloodGroup" component="div" className="text-red-500 text-sm"/>
            </div>

            <exports.FormField label="Date of Birth" name="dob" type="date"/>
            <exports.FormField label="Allergies (if any)" name="allergies"/>

            {/* Emergency Contacts FieldArray */}
            <div className="md:col-span-2">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Emergency Contacts
              </h2>
              <formik_1.FieldArray name="emergencyContacts">
                {function (arrayHelpers) { return (<div className="space-y-4">
                    {values.emergencyContacts.map(function (_, idx) { return (<div key={idx} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                        <div>
                          <label className="text-sm font-medium text-gray-700">
                            Name
                          </label>
                          <formik_1.Field name={"emergencyContacts[".concat(idx, "].name")} className="w-full border px-3 py-2 rounded"/>
                          <formik_1.ErrorMessage name={"emergencyContacts[".concat(idx, "].name")} component="div" className="text-red-500 text-xs"/>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">
                            Phone
                          </label>
                          <formik_1.Field name={"emergencyContacts[".concat(idx, "].phone")} className="w-full border px-3 py-2 rounded"/>
                          <formik_1.ErrorMessage name={"emergencyContacts[".concat(idx, "].phone")} component="div" className="text-red-500 text-xs"/>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">
                            Relation
                          </label>
                          <formik_1.Field name={"emergencyContacts[".concat(idx, "].relation")} className="w-full border px-3 py-2 rounded"/>
                        </div>
                        <button type="button" onClick={function () { return arrayHelpers.remove(idx); }} className="text-red-600 hover:text-red-800">
                          Remove
                        </button>
                      </div>); })}
                    <button type="button" onClick={function () {
                        return arrayHelpers.push({ name: "", phone: "", relation: "" });
                    }} className="mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                      + Add Contact
                    </button>
                  </div>); }}
              </formik_1.FieldArray>
            </div>

            {/* Location fields omitted for brevity... */}
            {/* Location share button */}
            <div className="md:col-span-2">
              <button type="button" className="text-blue-600 underline text-sm mb-2" onClick={function () { return __awaiter(void 0, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        if (!navigator.geolocation) {
                            return [2 /*return*/, react_hot_toast_1.default.error("Geolocation not supported")];
                        }
                        navigator.geolocation.getCurrentPosition(function (pos) { return __awaiter(void 0, void 0, void 0, function () {
                            var _a, latitude, longitude, resp, data, loc;
                            return __generator(this, function (_b) {
                                switch (_b.label) {
                                    case 0:
                                        _a = pos.coords, latitude = _a.latitude, longitude = _a.longitude;
                                        return [4 /*yield*/, fetch("https://geocode.maps.co/reverse?lat=".concat(latitude, "&lon=").concat(longitude))];
                                    case 1:
                                        resp = _b.sent();
                                        return [4 /*yield*/, resp.json()];
                                    case 2:
                                        data = _b.sent();
                                        loc = {
                                            coordinates: [longitude.toString(), latitude.toString()],
                                            city: data.address.city || "",
                                            state: data.address.state || "",
                                            pincode: data.address.postcode || "",
                                            address: data.display_name || "",
                                            landmark: data.address.suburb || "",
                                        };
                                        setFieldValue("location", loc);
                                        react_hot_toast_1.default.success("Location updated");
                                        return [2 /*return*/];
                                }
                            });
                        }); });
                        return [2 /*return*/];
                    });
                }); }}>
                📍 Share Current Location
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <exports.FormField label="City" name="location.city"/>
                <exports.FormField label="State" name="location.state"/>
                <exports.FormField label="Pincode" name="location.pincode"/>
                <exports.FormField label="Address" name="location.address"/>
              </div>
            </div>

            {/* Avatar upload */}
            <div className="md:col-span-2 bg-gray-50 rounded-2xl shadow-inner p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span className="text-2xl">🖼️</span> Profile Avatar
              </h2>
              <div className="flex flex-col md:flex-row items-center gap-6">
                <input type="file" accept="image/*" onChange={function (e) { return handleAvatarChange(e, setFieldValue); }}/>
                {avatarPreview && (<img src={avatarPreview} alt="Preview" className="w-24 h-24 rounded-full object-cover border-2 border-gray-300"/>)}
              </div>
            </div>
            {/* Avatar upload omitted... */}

            {/* Submit button */}
            <div className="md:col-span-2">
              <button type="submit" disabled={isLoading} className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition">
                {isLoading ? "Submitting..." : "Submit Profile"}
              </button>
            </div>
          </formik_1.Form>);
        }}
      </formik_1.Formik>
    </div>);
};
exports.default = PatientProfileForm;
