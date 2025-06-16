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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var formik_1 = require("formik");
var Yup = require("yup");
var react_1 = require("react");
var react_hot_toast_1 = require("react-hot-toast");
var serviceApi_1 = require("../../../../../redux/features/services/clinic/serviceApi");
var react_redux_1 = require("react-redux");
var navigation_1 = require("next/navigation");
// import styles from "../../../../styles/Service.styles/styles"; // CSS module exported as TS
var Service_styles_1 = require("../../../../styles/Service.styles");
// Define static options
var CATEGORIES = [
    { value: "Consultancy", label: "Consultancy" },
    { value: "Procedure", label: "Procedure" },
    { value: "Ancillary", label: "Ancillary" },
];
var MODES = [
    { value: "Online", label: "Online" },
    { value: "Inhome", label: "Inhome" },
    { value: "Hybrid", label: "Hybrid" },
    { value: "e_clinic", label: "e-clinic" },
];
var ClinicServiceForm = function () {
    // Geolocation state
    var _a = (0, react_1.useState)({
        lat: "",
        lon: "",
        city: "",
        state: "",
        pincode: "",
        address: "",
        landmark: "",
    }), geo = _a[0], setGeo = _a[1];
    // Image upload state
    var _b = (0, react_1.useState)([]), images = _b[0], setImages = _b[1];
    var _c = (0, react_1.useState)([]), previews = _c[0], setPreviews = _c[1];
    var _d = (0, serviceApi_1.useCreateClinicServiceMutation)(), createClinicService = _d[0], isLoading = _d[1].isLoading;
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    var router = (0, navigation_1.useRouter)();
    var _e = (0, react_1.useState)("save"), action = _e[0], setAction = _e[1];
    // Fetch location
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
    // Handle multiple image selection
    var handleImageChange = function (e) {
        if (!e.target.files)
            return;
        var selected = Array.from(e.target.files);
        var total = __spreadArray(__spreadArray([], images, true), selected, true).slice(0, 5); // limit to max 5 images
        setImages(total);
        var totalPreviews = total.map(function (file) { return URL.createObjectURL(file); });
        setPreviews(totalPreviews);
    };
    var removeImage = function (index) {
        var imgs = __spreadArray([], images, true);
        imgs.splice(index, 1);
        setImages(imgs);
        var prev = imgs.map(function (file) { return URL.createObjectURL(file); });
        setPreviews(prev);
    };
    // Initial form values
    var initialValues = {
        userId: (user === null || user === void 0 ? void 0 : user._id) || "",
        category: "",
        modes: [],
        serviceName: "",
        description: "",
        offlinePrice: "",
        onlinePrice: "",
        estimatedPrice: "",
        homeServicePrice: "",
        hybridServicePrice: "",
        e_clinicServicePrice: "",
        address: geo.address,
        location: {
            coordinates: [geo.lon, geo.lat],
            city: geo.city,
            state: geo.state,
            pincode: geo.pincode,
            landmark: geo.landmark,
        },
    };
    // Validation schema
    var validationSchema = Yup.object({
        category: Yup.string().required("Select a category"),
        modes: Yup.array().min(1, "Select at least one mode"),
        serviceName: Yup.string().required("Service name required"),
        description: Yup.string().required("Description required"),
        estimatedPrice: Yup.string(),
        homeServicePrice: Yup.number().when("modes", {
            is: function (m) { return m.includes("Inhome"); },
            then: function (s) { return s.required().min(1); },
        }),
        hybridServicePrice: Yup.number().when("modes", {
            is: function (m) { return m.includes("Hybrid"); },
            then: function (s) { return s.required().min(1); },
        }),
        e_clinicServicePrice: Yup.number().when("modes", {
            is: function (m) { return m.includes("e-clinic"); },
            then: function (s) { return s.required().min(1); },
        }),
        onlinePrice: Yup.number().when("modes", {
            is: function (m) { return m.includes("Online"); },
            then: function (s) { return s.required().min(0); },
        }),
        offlinePrice: Yup.number().when("modes", {
            is: function (m) { return m.includes("Online"); },
            then: function (s) { return s.required().min(0); },
        }),
    });
    // Submit logic
    var handleSubmit = function (values, formikHelpers) { return __awaiter(void 0, void 0, void 0, function () {
        var formData, res, err_1;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    formData = new FormData();
                    formData.append("userId", values.userId);
                    formData.append("category", values.category);
                    values.modes.forEach(function (m, i) { return formData.append("modes[".concat(i, "]"), m); });
                    formData.append("serviceName", values.serviceName);
                    formData.append("description", values.description);
                    formData.append("onlinePrice", values.onlinePrice);
                    formData.append("estimatedPrice", values.estimatedPrice);
                    formData.append("offlinePrice", values.offlinePrice);
                    formData.append("onlinePrice", values.onlinePrice);
                    formData.append("homeServicePrice", values.homeServicePrice);
                    formData.append("hybridServicePrice", values.hybridServicePrice);
                    formData.append("e_clinicServicePrice", values.e_clinicServicePrice);
                    formData.append("location", JSON.stringify(values.location));
                    images.forEach(function (img, idx) { return formData.append("serviceImages", img); });
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, createClinicService(formData).unwrap()];
                case 2:
                    res = _b.sent();
                    console.log("response of clinic", res);
                    react_hot_toast_1.default.success("Service created successfully");
                    action === "save_new"
                        ? formikHelpers.resetForm()
                        : router.push("/services/dashboard");
                    return [3 /*break*/, 4];
                case 3:
                    err_1 = _b.sent();
                    react_hot_toast_1.default.error(((_a = err_1 === null || err_1 === void 0 ? void 0 : err_1.data) === null || _a === void 0 ? void 0 : _a.message) || "Submission failed");
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    return (<div className={Service_styles_1.default.container}>
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Add Clinic Service
      </h2>
      <formik_1.Formik initialValues={initialValues} enableReinitialize validationSchema={validationSchema} onSubmit={handleSubmit}>
        {function (_a) {
            var values = _a.values, submitForm = _a.submitForm;
            return (<formik_1.Form className={Service_styles_1.default.formGrid}>
            {/* Category */}
            <div className={Service_styles_1.default.fullWidth}>
              <label className={Service_styles_1.default.label}>Category</label>
              <div className={Service_styles_1.default.optionGroup}>
                {CATEGORIES.map(function (opt) { return (<label key={opt.value} className={Service_styles_1.default.optionLabel}>
                    <formik_1.Field type="radio" name="category" value={opt.value} className="form-radio text-blue-600"/>
                    <span>{opt.label}</span>
                  </label>); })}
              </div>
              <formik_1.ErrorMessage name="category" component="div" className={Service_styles_1.default.error}/>
            </div>

            {/* Service Name */}
            <div className={Service_styles_1.default.fieldWrapper}>
              <label className={Service_styles_1.default.label}>Service Name</label>
              <formik_1.Field name="serviceName" className={Service_styles_1.default.input}/>
              <formik_1.ErrorMessage name="serviceName" component="div" className={Service_styles_1.default.error}/>
            </div>

            {/* Description */}
            <div className={Service_styles_1.default.fullWidth}>
              <label className={Service_styles_1.default.label}>Description</label>
              <formik_1.Field as="textarea" name="description" className={Service_styles_1.default.textarea} rows={6}/>
              <formik_1.ErrorMessage name="description" component="div" className={Service_styles_1.default.error}/>
            </div>

            {/* Modes */}
            <div className={Service_styles_1.default.fieldWrapper}>
              <label className={Service_styles_1.default.label}>Can Be Served</label>
              <div className={Service_styles_1.default.optionGroup}>
                {MODES.map(function (opt) { return (<label key={opt.value} className={Service_styles_1.default.optionLabel}>
                    <formik_1.Field type="checkbox" name="modes" value={opt.value} className="form-checkbox text-blue-600"/>
                    <span>{opt.label}</span>
                  </label>); })}
              </div>
              <formik_1.ErrorMessage name="modes" component="div" className={Service_styles_1.default.error}/>
            </div>

            {/* online Service Price  */}

            {values.modes.includes("Online") && (<div>
                <label className="block text-sm font-semibold text-gray-700">
                  Online Service Price
                </label>
                <formik_1.Field name="onlinePrice" type="number" className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"/>
                <formik_1.ErrorMessage name="onlinePrice" component="div" className="text-red-500 text-sm mt-1"/>
              </div>)}

            {values.modes.includes("Inhome") && (<div>
                <label className="block text-sm font-semibold text-gray-700">
                  In-Home Service Price
                </label>
                <formik_1.Field name="homeServicePrice" type="number" className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"/>
                <formik_1.ErrorMessage name="homeServicePrice" component="div" className="text-red-500 text-sm mt-1"/>
              </div>)}

            {/* Hybrid Service Price if inhome selected */}
            {values.modes.includes("Hybrid") && (<div>
                <label className="block text-sm font-semibold text-gray-700">
                  Hybrid Service Price
                </label>
                <formik_1.Field name="hybridServicePrice" type="number" className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"/>
                <formik_1.ErrorMessage name="hybridServicePrice" component="div" className="text-red-500 text-sm mt-1"/>
              </div>)}

            {/* e-clinic Service Price if inhome selected */}
            {values.modes.includes("e_clinic") && (<div>
                <label className="block text-sm font-semibold text-gray-700">
                  e-clinic Service Price
                </label>
                <formik_1.Field name="e_clinicServicePrice" type="number" className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300"/>
                <formik_1.ErrorMessage name="e_clinicServicePrice" component="div" className="text-red-500 text-sm mt-1"/>
              </div>)}
            {/* Conditional price fields... same pattern using styles.input and ErrorMessage */}

            {/* Image Upload Card */}
            <div className={Service_styles_1.default.fullWidth}>
              <label className={Service_styles_1.default.label}>Service Images (max 5)</label>
              <input type="file" multiple accept="image/*" onChange={handleImageChange} className="mt-1"/>
              <div className="flex flex-wrap gap-4 mt-2">
                {previews.map(function (src, idx) { return (<div key={idx} className="relative w-24 h-24 border rounded overflow-hidden">
                    <img src={src} alt={"preview-".concat(idx)} className="object-cover w-full h-full"/>
                    <button type="button" onClick={function () { return removeImage(idx); }} className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 text-xs">
                      ×
                    </button>
                  </div>); })}
              </div>
            </div>

            {/* Submit Buttons */}
            <div className={Service_styles_1.default.buttonGroup}>
              <button type="button" onClick={function () {
                    setAction("save");
                    submitForm();
                }} disabled={isLoading} className={"".concat(Service_styles_1.default.button, " ").concat(Service_styles_1.default.save)}>
                Save
              </button>
              <button type="button" onClick={function () {
                    setAction("save_new");
                    submitForm();
                }} disabled={isLoading} className={"".concat(Service_styles_1.default.button, " ").concat(Service_styles_1.default.saveNew)}>
                Save & New
              </button>
            </div>
          </formik_1.Form>);
        }}
      </formik_1.Formik>
    </div>);
};
exports.default = ClinicServiceForm;
