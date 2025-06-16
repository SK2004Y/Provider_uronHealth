//5th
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
var formik_1 = require("formik");
var Yup = require("yup");
var react_1 = require("react");
var react_hot_toast_1 = require("react-hot-toast");
var serviceApi_1 = require("../../../../../redux/features/services/radiology/serviceApi");
var react_redux_1 = require("react-redux");
var navigation_1 = require("next/navigation");
// Define static options
var CATEGORIES = [
    { value: "X-Ray", label: "X-Ray" },
    { value: "MRI", label: "MRI" },
    { value: "CT-Scan", label: "CT-Scan" },
];
var MODES = [
    { value: "online", label: "Online" },
    { value: "inhome", label: "Inhome" },
];
var REPORTS = [
    { value: "center", label: "Collected from Center" },
    { value: "whatsapp", label: "Sent by WhatsApp" },
    { value: "courier", label: "Delivered by Courier" },
    { value: "person", label: "Delivered by Person" },
];
var RadiologyServiceForm = function () {
    // Local state for geolocation and preview
    var _a = (0, react_1.useState)({
        lat: "",
        lon: "",
        city: "",
        state: "",
        pincode: "",
        address: "",
        landmark: "",
    }), geo = _a[0], setGeo = _a[1];
    var _b = (0, react_1.useState)(null), avatarPreview = _b[0], setAvatarPreview = _b[1];
    // Redux mutation hook + loading state
    var _c = (0, serviceApi_1.useCreateRadiologyServiceMutation)(), createRadiologyService = _c[0], isLoading = _c[1].isLoading;
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    var router = (0, navigation_1.useRouter)();
    var _d = (0, react_1.useState)("save"), action = _d[0], setAction = _d[1];
    // Fetch user address via geolocation
    (0, react_1.useEffect)(function () {
        navigator.geolocation.getCurrentPosition(function (pos) { return __awaiter(void 0, void 0, void 0, function () {
            var _a, latitude, longitude, res, data;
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
                        setGeo({
                            lat: String(latitude),
                            lon: String(longitude),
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
    // Initial form values
    var initialValues = {
        userId: (user === null || user === void 0 ? void 0 : user._id) || "",
        category: "",
        modes: [],
        reports: [],
        serviceName: "",
        description: "",
        fee: "",
        estimatedPrice: "",
        homeServicePrice: "",
        courierFee: "",
        personFee: "",
        address: geo.address,
        location: {
            coordinates: [geo.lon, geo.lat],
            city: geo.city,
            state: geo.state,
            pincode: geo.pincode,
            landmark: geo.landmark,
        },
        avatar: null,
    };
    // Validation schema
    var validationSchema = Yup.object({
        category: Yup.string().required("Select a category"),
        modes: Yup.array().min(1, "Select at least one mode"),
        homeServicePrice: Yup.number().when("modes", {
            is: function (m) { return m.includes("inhome"); },
            then: function (s) { return s.required("Required").min(1); },
            otherwise: function (s) { return s.notRequired(); },
        }),
        reports: Yup.array().min(1, "Select at least one report type"),
        serviceName: Yup.string().required("Service name required"),
        description: Yup.string().required("Description required"),
        fee: Yup.number().required("Fee required").min(0),
        estimatedPrice: Yup.string(),
        courierFee: Yup.number().when("reports", {
            is: function (r) { return r.includes("courier"); },
            then: function (s) { return s.required("Required").min(0); },
            otherwise: function (s) { return s.notRequired(); },
        }),
        personFee: Yup.number().when("reports", {
            is: function (r) { return r.includes("person"); },
            then: function (s) { return s.required("Required").min(0); },
            otherwise: function (s) { return s.notRequired(); },
        }),
    });
    // Handle image upload preview
    var handleAvatarChange = function (e, setFieldValue) {
        var _a;
        var file = ((_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0]) || null;
        setFieldValue("avatar", file);
        if (file) {
            var reader_1 = new FileReader();
            reader_1.onloadend = function () { return setAvatarPreview(reader_1.result); };
            reader_1.readAsDataURL(file);
        }
    };
    // Form submit logic
    var handleSubmit = function (values, formikHelpers) { return __awaiter(void 0, void 0, void 0, function () {
        var formData, reportsPayload, err_1;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    formData = new FormData();
                    if (values.avatar)
                        formData.append("avatar", values.avatar);
                    values.modes.forEach(function (m, i) { return formData.append("modes[".concat(i, "]"), m); });
                    reportsPayload = values.reports.map(function (r) { return ({
                        reportsname: r,
                        courierFee: values.courierFee || 0,
                        personFee: values.personFee || 0,
                    }); });
                    formData.append("reports", JSON.stringify(reportsPayload));
                    if (values.modes.includes("inhome"))
                        formData.append("homeServicePrice", values.homeServicePrice);
                    [
                        "category",
                        "serviceName",
                        "description",
                        "fee",
                        "estimatedPrice",
                        "address",
                        "userId",
                    ].forEach(function (key) {
                        formData.append(key, values[key]);
                    });
                    formData.append("location", JSON.stringify(values.location));
                    formData.append("courierFee", values.courierFee || "0");
                    formData.append("personFee", values.personFee || "0");
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, createRadiologyService(formData).unwrap()];
                case 2:
                    _b.sent();
                    react_hot_toast_1.default.success("Service added!");
                    action === "save_new"
                        ? formikHelpers.resetForm()
                        : router.push("/services/dashboard");
                    return [3 /*break*/, 4];
                case 3:
                    err_1 = _b.sent();
                    react_hot_toast_1.default.error(((_a = err_1 === null || err_1 === void 0 ? void 0 : err_1.data) === null || _a === void 0 ? void 0 : _a.message) || "Failed");
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    return (<div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Add Radiology Service
      </h2>
      <formik_1.Formik initialValues={initialValues} enableReinitialize validationSchema={validationSchema} onSubmit={handleSubmit}>
        {function (_a) {
            var values = _a.values, setFieldValue = _a.setFieldValue, submitForm = _a.submitForm;
            return (<formik_1.Form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category: Radio Buttons */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Category
              </label>
              <div className="flex gap-4">
                {CATEGORIES.map(function (opt) { return (<label key={opt.value} className="flex items-center gap-2">
                    <formik_1.Field type="radio" name="category" value={opt.value} className="form-radio text-blue-600"/>
                    <span>{opt.label}</span>
                  </label>); })}
              </div>
              <formik_1.ErrorMessage name="category" component="div" className="text-red-500 text-sm mt-1"/>
            </div>

            {/* Service Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700">
                Service Name
              </label>
              <formik_1.Field name="serviceName" className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"/>
              <formik_1.ErrorMessage name="serviceName" component="div" className="text-red-500 text-sm mt-1"/>
            </div>

            {/* Description: Increased height textarea */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700">
                Description
              </label>
              <formik_1.Field as="textarea" name="description" rows={6} className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"/>
              <formik_1.ErrorMessage name="description" component="div" className="text-red-500 text-sm mt-1"/>
            </div>

            {/* Modes: Checkboxes */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Can Be Served
              </label>
              <div className="flex gap-4">
                {MODES.map(function (opt) { return (<label key={opt.value} className="flex items-center gap-2">
                    <formik_1.Field type="checkbox" name="modes" value={opt.value} className="form-checkbox text-blue-600"/>
                    <span>{opt.label}</span>
                  </label>); })}
              </div>
              <formik_1.ErrorMessage name="modes" component="div" className="text-red-500 text-sm mt-1"/>
            </div>
            {/* Home Service Price if inhome selected */}
            {values.modes.includes("inhome") && (<div>
                <label className="block text-sm font-semibold text-gray-700">
                  In-Home Service Price
                </label>
                <formik_1.Field name="homeServicePrice" type="number" className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"/>
                <formik_1.ErrorMessage name="homeServicePrice" component="div" className="text-red-500 text-sm mt-1"/>
              </div>)}

            {/* Fee */}
            <div>
              <label className="block text-sm font-semibold text-gray-700">
                Fee (Rs)
              </label>
              <formik_1.Field name="fee" type="number" className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"/>
              <formik_1.ErrorMessage name="fee" component="div" className="text-red-500 text-sm mt-1"/>
            </div>

            {/* Estimated Price */}
            <div>
              <label className="block text-sm font-semibold text-gray-700">
                Estimated Price
              </label>
              <formik_1.Field name="estimatedPrice" className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"/>
              <formik_1.ErrorMessage name="estimatedPrice" component="div" className="text-red-500 text-sm mt-1"/>
            </div>

            {/* Reports: Checkboxes */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Reports
              </label>
              <div className="flex flex-wrap gap-4">
                {REPORTS.map(function (opt) { return (<label key={opt.value} className="flex items-center gap-2">
                    <formik_1.Field type="checkbox" name="reports" value={opt.value} className="form-checkbox text-blue-600"/>
                    <span>{opt.label}</span>
                  </label>); })}
              </div>
              <formik_1.ErrorMessage name="reports" component="div" className="text-red-500 text-sm mt-1"/>
            </div>

            {/* Conditional Fees for Reports */}
            {values.reports.includes("courier") && (<div>
                <label className="block text-sm font-semibold text-gray-700">
                  Courier Fee (Rs)
                </label>
                <formik_1.Field name="courierFee" type="number" className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"/>
                <formik_1.ErrorMessage name="courierFee" component="div" className="text-red-500 text-sm mt-1"/>
              </div>)}
            {values.reports.includes("person") && (<div>
                <label className="block text-sm font-semibold text-gray-700">
                  Person Fee (Rs)
                </label>
                <formik_1.Field name="personFee" type="number" className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"/>
                <formik_1.ErrorMessage name="personFee" component="div" className="text-red-500 text-sm mt-1"/>
              </div>)}

            {/* Address (Optional) */}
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
           
              </div>
            </div>

            {/* <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Address (Optional)
                  </label>
                  <Field
                    name="address"
                    className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"
                  />
                  <ErrorMessage
                    name="address"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div> */}

            {/* Image Upload (Preview) */}

            {/* Submit Buttons */}
            <div className="md:col-span-2 flex gap-4">
              <button type="button" onClick={function () {
                    setAction("save");
                    submitForm();
                }} disabled={isLoading} className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
                {isLoading && action === "save" ? "Saving..." : "Save"}
              </button>
              <button type="button" onClick={function () {
                    setAction("save_new");
                    submitForm();
                }} disabled={isLoading} className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
                {isLoading && action === "save_new"
                    ? "Saving..."
                    : "Save & New"}
              </button>
            </div>
          </formik_1.Form>);
        }}
      </formik_1.Formik>
    </div>);
};
exports.default = RadiologyServiceForm;
