//3rd
"use client";
"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
var serviceApi_1 = require("../../../../../redux/features/services/resort/serviceApi");
var react_redux_1 = require("react-redux");
var navigation_1 = require("next/navigation");
var Service_styles_1 = require("../../../../styles/Service.styles");
// Predefined image categories
var IMAGE_CATEGORIES = [
    "Room Entrance",
    "Bed",
    "Bathroom",
    "Toilet Seat",
    "Sitting Space",
    "Balcony",
];
var CATEGORIES = [
    { value: "Room", label: "Room" },
    { value: "Service", label: "Service" },
    { value: "Package", label: "Package" },
];
var ResortServiceForm = function () {
    var _a = (0, react_1.useState)({
        lat: "",
        lon: "",
        city: "",
        state: "",
        pincode: "",
        address: "",
        landmark: "",
    }), geo = _a[0], setGeo = _a[1];
    // Manage images per category + custom
    var _b = (0, react_1.useState)(IMAGE_CATEGORIES.reduce(function (acc, cat) {
        var _a;
        return (__assign(__assign({}, acc), (_a = {}, _a[cat] = [], _a)));
    }, {})), categoryImages = _b[0], setCategoryImages = _b[1];
    var _c = (0, react_1.useState)([]), customImages = _c[0], setCustomImages = _c[1];
    // Video uploads (1-3)
    var _d = (0, react_1.useState)([]), videos = _d[0], setVideos = _d[1];
    var _e = (0, serviceApi_1.useCreateResortServiceMutation)(), createResortService = _e[0], isLoading = _e[1].isLoading;
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    var router = (0, navigation_1.useRouter)();
    var _f = (0, react_1.useState)("save"), action = _f[0], setAction = _f[1];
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
    // Handle category image upload
    var handleCategoryImageChange = function (category, files) {
        if (!files)
            return;
        var selected = Array.from(files).slice(0, 5);
        setCategoryImages(function (prev) {
            var _a;
            return (__assign(__assign({}, prev), (_a = {}, _a[category] = selected, _a)));
        });
    };
    // Handle custom images
    var handleCustomImageChange = function (e) {
        if (!e.target.files)
            return;
        var selected = Array.from(e.target.files).slice(0, 5 - customImages.length);
        setCustomImages(function (prev) { return __spreadArray(__spreadArray([], prev, true), selected, true); });
    };
    var removeCustomImage = function (idx) {
        setCustomImages(function (prev) { return prev.filter(function (_, i) { return i !== idx; }); });
    };
    // Handle video uploads
    var handleVideoChange = function (e) {
        if (!e.target.files)
            return;
        var selected = Array.from(e.target.files).slice(0, 3);
        setVideos(selected);
    };
    var removeVideo = function (idx) {
        setVideos(function (prev) { return prev.filter(function (_, i) { return i !== idx; }); });
    };
    // Form values
    var initialValues = {
        userId: (user === null || user === void 0 ? void 0 : user._id) || "",
        category: "",
        serviceName: "",
        description: "",
        price: "",
        priceDays: "",
        address: geo.address,
        location: {
            coordinates: [geo.lon, geo.lat],
            city: geo.city,
            state: geo.state,
            pincode: geo.pincode,
            landmark: geo.landmark,
        },
    };
    // Validation
    var validationSchema = Yup.object({
        category: Yup.string().required("Select a category"),
        serviceName: Yup.string().required("Required"),
        description: Yup.string().required("Required"),
        price: Yup.number().required("Required").min(0),
        priceDays: Yup.number().required("Enter days").min(1),
    });
    var handleSubmit = function (values, helpers) { return __awaiter(void 0, void 0, void 0, function () {
        var formData, e_1;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    formData = new FormData();
                    formData.append("category", values.category);
                    formData.append("userId", values.userId);
                    formData.append("serviceName", values.serviceName);
                    formData.append("description", values.description);
                    formData.append("price", values.price);
                    formData.append("priceDays", values.priceDays);
                    formData.append("location", JSON.stringify(values.location));
                    // append category images
                    Object.entries(categoryImages).forEach(function (_a) {
                        var cat = _a[0], files = _a[1];
                        files.forEach(function (file) { return formData.append("images[".concat(cat, "]"), file); });
                    });
                    // append custom images
                    customImages.forEach(function (file) { return formData.append("customImages", file); });
                    // append videos
                    videos.forEach(function (file) { return formData.append("videos", file); });
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, createResortService(formData).unwrap()];
                case 2:
                    _b.sent();
                    react_hot_toast_1.default.success("Service Created");
                    action === "save_new"
                        ? helpers.resetForm()
                        : router.push("/services/dashboard");
                    return [3 /*break*/, 4];
                case 3:
                    e_1 = _b.sent();
                    react_hot_toast_1.default.error(((_a = e_1 === null || e_1 === void 0 ? void 0 : e_1.data) === null || _a === void 0 ? void 0 : _a.message) || "Error");
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    return (<div className={Service_styles_1.default.container}>
      <h2 className="text-2xl font-bold mb-6 text-center">
        Add Resort Service
      </h2>
      <formik_1.Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
        {function (_a) {
            var values = _a.values, submitForm = _a.submitForm, setFieldValue = _a.setFieldValue;
            return (<formik_1.Form className={Service_styles_1.default.formGrid}>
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
            {/* Service Name & Description */}
            <div className={Service_styles_1.default.fieldWrapper}>
              <label className={Service_styles_1.default.label}>Service Name</label>
              <formik_1.Field name="serviceName" className={Service_styles_1.default.input}/>
              <formik_1.ErrorMessage name="serviceName" component="div" className={Service_styles_1.default.error}/>
            </div>
            <div className={Service_styles_1.default.fullWidth}>
              <label className={Service_styles_1.default.label}>Description</label>
              <formik_1.Field as="textarea" name="description" className={Service_styles_1.default.textarea} rows={4}/>
              <formik_1.ErrorMessage name="description" component="div" className={Service_styles_1.default.error}/>
            </div>

            {/* Price & Days */}
            <div>
              <label className={Service_styles_1.default.label}>Price (₹)</label>
              <formik_1.Field name="price" type="number" className={Service_styles_1.default.input}/>
              <formik_1.ErrorMessage name="price" component="div" className={Service_styles_1.default.error}/>
            </div>
            <div>
              <label className={Service_styles_1.default.label}>Valid For (Days)</label>
              <formik_1.Field name="priceDays" type="number" className={Service_styles_1.default.input}/>
              <formik_1.ErrorMessage name="priceDays" component="div" className={Service_styles_1.default.error}/>
            </div>

            {/* Image categories */}
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {IMAGE_CATEGORIES.map(function (cat) {
                    var _a;
                    return (<div key={cat} className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-4 hover:border-blue-500 transition cursor-pointer" onClick={function () { var _a; return (_a = document.getElementById("cat-upload-".concat(cat))) === null || _a === void 0 ? void 0 : _a.click(); }}>
                  <input type="file" id={"cat-upload-".concat(cat)} accept="image/*" multiple className="hidden" onChange={function (e) {
                            return handleCategoryImageChange(cat, e.target.files);
                        }}/>
                  {((_a = categoryImages[cat]) === null || _a === void 0 ? void 0 : _a.length) ? (<img src={URL.createObjectURL(categoryImages[cat][0])} alt={cat} className="w-24 h-24 object-cover rounded mb-2"/>) : (<div className="w-24 h-24 flex items-center justify-center bg-gray-100 rounded mb-2">
                      <span className="text-gray-500 text-sm text-center">
                        {cat}
                      </span>
                    </div>)}
                  <span className="text-sm font-medium text-gray-700">
                    {cat}
                  </span>
                </div>);
                })}
            </div>

            {/* Custom images */}
            <div className={Service_styles_1.default.fullWidth}>
              <label className={Service_styles_1.default.label}>Custom Images</label>
              <input type="file" multiple accept="image/*" onChange={handleCustomImageChange} className="mt-1"/>
              <div className="flex flex-wrap gap-3 mt-2">
                {customImages.map(function (file, idx) { return (<div key={idx} className="relative w-24 h-24 border rounded overflow-hidden">
                    <img src={URL.createObjectURL(file)} className="object-cover w-full h-full"/>
                    <button type="button" onClick={function () { return removeCustomImage(idx); }} className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 text-xs">
                      ×
                    </button>
                  </div>); })}
              </div>
            </div>

            {/* Video Uploads */}
            <div className={Service_styles_1.default.fullWidth}>
              <label className={Service_styles_1.default.label}>Videos (max 3)</label>
              <input type="file" multiple accept="video/*" onChange={handleVideoChange} className="mt-1"/>
              <div className="flex flex-wrap gap-3 mt-2">
                {videos.map(function (file, idx) { return (<div key={idx} className="relative w-32 h-20 border rounded overflow-hidden flex items-center justify-center bg-black text-white text-xs">
                    <video src={URL.createObjectURL(file)} className="object-cover w-full h-full"/>
                    <button type="button" onClick={function () { return removeVideo(idx); }} className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 text-xs">
                      ×
                    </button>
                  </div>); })}
              </div>
            </div>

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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4"></div>
            </div>

            {/* Submit Buttons */}
            <div className={Service_styles_1.default.buttonGroup}>
              <button type="button" onClick={function () {
                    setAction("save");
                    submitForm();
                }} disabled={isLoading} className={"".concat(Service_styles_1.default.button, " ").concat(Service_styles_1.default.save)}>
                Save & Next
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
exports.default = ResortServiceForm;
