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
var profileApi_1 = require("@/redux/features/dprofile/profileApi");
var react_select_1 = require("react-select");
// ✅ Doctor Profile Form Component
var DoctorProfileForm = function () {
    var _a = (0, react_1.useState)(null), avatarPreview = _a[0], setAvatarPreview = _a[1];
    var _b = (0, profileApi_1.useCreateDoctorMutation)(), createDoctor = _b[0], isLoading = _b[1].isLoading;
    var specializationOptions = [
        { value: "Cardiologist", label: "Cardiologist" },
        { value: "Dermatologist", label: "Dermatologist" },
        { value: "Neurologist", label: "Neurologist" },
        { value: "Pediatrician", label: "Pediatrician" },
        { value: "Psychiatrist", label: "Psychiatrist" },
        // ➕ Add more as needed
    ];
    // ✅ Initial Form Values
    var initialValues = {
        specialization: [specializationOptions],
        registrationNumber: "",
        experience: "",
        gstNumber: "",
        licenceNumber: "",
        gender: "",
        address: "",
        location: {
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
    // ✅ Validation Schema
    var validationSchema = Yup.object().shape({
        specialization: Yup.array().of(Yup.string().required("Required")),
        registrationNumber: Yup.string().required("Required"),
        experience: Yup.number().min(0).required("Required"),
        gstNumber: Yup.string(),
        licenceNumber: Yup.string(),
        gender: Yup.string(),
        address: Yup.string().required("Required"),
        location: Yup.object().shape({
            coordinates: Yup.array()
                .of(Yup.string().required("Required"))
                .length(2, "Must include both lat and long"),
            city: Yup.string(),
            state: Yup.string(),
            pincode: Yup.string(),
            address: Yup.string(),
            landmark: Yup.string(),
        }),
        accountDetails: Yup.object().shape({
            HolderName: Yup.string().required("Required"),
            Ifsc: Yup.string().required("Required"),
            accountNumber: Yup.string().required("Required"),
            bankName: Yup.string().required("Required"),
        }),
    });
    // ✅ Handle Avatar Image Preview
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
    // ✅ Handle Form Submit
    var handleSubmit = function (values) { return __awaiter(void 0, void 0, void 0, function () {
        var formData, excludeKeys, res, err_1;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    formData = new FormData();
                    if (values.avatar) {
                        formData.append("avatar", values.avatar);
                    }
                    values.specialization.forEach(function (spec, i) {
                        return formData.append("specialization[".concat(i, "]"), spec);
                    });
                    formData.append("location", JSON.stringify(values.location));
                    formData.append("accountDetails", JSON.stringify(values.accountDetails));
                    excludeKeys = [
                        "avatar",
                        "specialization",
                        "location",
                        "accountDetails",
                    ];
                    Object.keys(values).forEach(function (key) {
                        if (!excludeKeys.includes(key)) {
                            formData.append(key, values[key]);
                        }
                    });
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, createDoctor(formData).unwrap()];
                case 2:
                    res = _b.sent();
                    react_hot_toast_1.default.success("Doctor profile created successfully!");
                    console.log("Submitted:", res);
                    return [3 /*break*/, 4];
                case 3:
                    err_1 = _b.sent();
                    console.error("Error submitting doctor form:", err_1);
                    react_hot_toast_1.default.error(((_a = err_1 === null || err_1 === void 0 ? void 0 : err_1.data) === null || _a === void 0 ? void 0 : _a.message) || "Failed to create doctor profile.");
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    return className = "max-w-4xl mx-auto px-6 py-10 bg-white rounded-xl shadow-md" >
        className;
    "text-3xl font-semibold text-gray-800 mb-8" >
        Doctor;
    Profile
        < /h2>
        < formik_1.Formik;
    initialValues = { initialValues: initialValues };
    validationSchema = { validationSchema: validationSchema };
    onSubmit = { handleSubmit: handleSubmit }
        >
            {}({ setFieldValue: setFieldValue });
};
className = "grid gap-6 grid-cols-1 sm:grid-cols-2" >
    { /* ✅ Specialization Multi-Select using react-select */}
    < div;
className = "w-full sm:col-span-2" >
    className;
"block mb-1 font-medium text-sm sm:text-base md:text-base lg:text-base xl:text-base" >
    Specializations
    < /label>
    < react_select_1.default;
isMulti;
name = "specialization";
options = { specializationOptions: specializationOptions };
className = "react-select-container";
classNamePrefix = "select";
onChange = {}(selectedOptions);
setFieldValue("specialization", selectedOptions.map(function (opt) { return opt.value; }));
placeholder = "Select specializations..."
    /  >
    name;
"specialization";
component = "div";
className = "text-red-500 text-xs sm:text-sm mt-1"
    /  >
    /div>;
{ /* Registration Number */ }
className;
"block mb-1 font-medium" >
    Registration;
Number
    < /label>
    < formik_1.Field;
name = "registrationNumber";
className = "input" /  >
    name;
"registrationNumber";
component = "div";
className = "text-red-500 text-sm"
    /  >
    /div>;
{ /* Experience */ }
className;
"block mb-1 font-medium" >
    Experience(Years)
    < /label>
    < formik_1.Field;
type = "number";
name = "experience";
className = "input" /  >
    name;
"experience";
component = "div";
className = "text-red-500 text-sm"
    /  >
    /div>;
{ /* Avatar Upload */ }
className;
"block mb-1 font-medium" > Profile;
Image < /label>
    < input;
type = "file";
accept = "image/*";
onChange = {}(e);
handleAvatarChange(e, setFieldValue);
className = "w-full"
    /  >
    { avatarPreview: avatarPreview } && src;
{
    avatarPreview;
}
alt = "Avatar Preview";
className = "mt-2 h-24 rounded"
    /  >
;
/div>;
{ /* Address Field */ }
className;
"sm:col-span-2" >
    className;
"block font-medium mb-1" > Primary;
Address < /label>
    < formik_1.Field;
name = "address";
className = "input" /  >
    name;
"address";
component = "div";
className = "text-red-500 text-sm"
    /  >
    /div>;
{ /* ✅ Geolocation Button */ }
className;
"sm:col-span-2" >
    type;
"button";
onClick = { async: function () { } };
{
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function (position) { return __awaiter(void 0, void 0, void 0, function () {
            var _a, latitude, longitude, res, data, address, err_2;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = position.coords, latitude = _a.latitude, longitude = _a.longitude;
                        setFieldValue("location.coordinates[0]", longitude);
                        setFieldValue("location.coordinates[1]", latitude);
                        react_hot_toast_1.default.success("Location captured!");
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 4, , 5]);
                        return [4 /*yield*/, fetch("https://nominatim.openstreetmap.org/reverse?lat=".concat(latitude, "&lon=").concat(longitude, "&format=json"))];
                    case 2:
                        res = _b.sent();
                        return [4 /*yield*/, res.json()];
                    case 3:
                        data = _b.sent();
                        address = data.address;
                        setFieldValue("location.city", address.city || address.town || "");
                        setFieldValue("location.state", address.state || "");
                        setFieldValue("location.pincode", address.postcode || "");
                        setFieldValue("location.landmark", address.road || address.suburb || "");
                        return [3 /*break*/, 5];
                    case 4:
                        err_2 = _b.sent();
                        console.error("Geocode fetch error:", err_2);
                        react_hot_toast_1.default.error("Failed to fetch address.");
                        return [3 /*break*/, 5];
                    case 5: return [2 /*return*/];
                }
            });
        }); }, function (err) {
            console.error(err);
            react_hot_toast_1.default.error("Unable to access location.");
        });
    }
    else {
        react_hot_toast_1.default.error("Geolocation is not supported.");
    }
}
className = "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
    >
        Share;
Location
    < /button>
    < /div>;
{ /* Location Details */ }
name;
"location.city";
placeholder = "City";
className = "input" /  >
    name;
"location.state";
placeholder = "State";
className = "input"
    /  >
    name;
"location.pincode";
placeholder = "Pincode";
className = "input"
    /  >
    name;
"location.landmark";
placeholder = "Landmark";
className = "input"
    /  >
    { /* Bank Account Section */}
    < div;
className = "sm:col-span-2 mt-4" >
    className;
"text-xl font-semibold text-gray-700 mb-2" >
    Bank;
Account;
Details
    < /h3>
    < /div>
    < formik_1.Field;
name = "accountDetails.HolderName";
placeholder = "Holder Name";
className = "input"
    /  >
    name;
"accountDetails.bankName";
placeholder = "Bank Name";
className = "input"
    /  >
    name;
"accountDetails.accountNumber";
placeholder = "Account Number";
className = "input"
    /  >
    name;
"accountDetails.Ifsc";
placeholder = "IFSC Code";
className = "input"
    /  >
    { /* Submit Button */}
    < div;
className = "sm:col-span-2" >
    type;
"submit";
disabled = { isLoading: isLoading };
className = "bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
    >
        { isLoading: isLoading, "Submitting...": "Create Doctor Profile" }
    < /button>
    < /div>
    < /Form>;
/Formik>
    < /div>;
;
;
exports.default = DoctorProfileForm;
// 2nd
"use client";
var DoctorProfileForm = function () {
    var _a = (0, react_1.useState)(null), avatarPreview = _a[0], setAvatarPreview = _a[1];
    var _b = (0, profileApi_1.useCreateDoctorMutation)(), createDoctor = _b[0], isLoading = _b[1].isLoading;
    var initialValues = {
        specialization: [""],
        registrationNumber: "",
        experience: "",
        gstNumber: "",
        licenceNumber: "",
        gender: "",
        address: "",
        location: {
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
    var validationSchema = Yup.object().shape({
        specialization: Yup.array().of(Yup.string().required("Required")),
        registrationNumber: Yup.string().required("Required"),
        experience: Yup.number().min(0).required("Required"),
        gstNumber: Yup.string(),
        licenceNumber: Yup.string(),
        gender: Yup.string(),
        address: Yup.string().required("Required"),
        location: Yup.object().shape({
            coordinates: Yup.array()
                .of(Yup.number().typeError("Must be a number"))
                .length(2, "Must have 2 coordinates"),
            city: Yup.string(),
            state: Yup.string(),
            pincode: Yup.string(),
            address: Yup.string(),
            landmark: Yup.string(),
        }),
        accountDetails: Yup.object().shape({
            HolderName: Yup.string().required("Holder name is required"),
            Ifsc: Yup.string().required("IFSC is required"),
            accountNumber: Yup.number()
                .typeError("Must be a number")
                .required("Account Number is required"),
            bankName: Yup.string().required("Bank Name is required"),
        }),
    });
    var handleAvatarChange = function (e, setFieldValue) {
        var _a;
        var file = (_a = e.currentTarget.files) === null || _a === void 0 ? void 0 : _a[0];
        if (file) {
            setFieldValue("avatar", file);
            var reader_2 = new FileReader();
            reader_2.onloadend = function () { return setAvatarPreview(reader_2.result); };
            reader_2.readAsDataURL(file);
        }
        else {
            setFieldValue("avatar", null);
        }
    };
    var handleSubmit = function (values) { return __awaiter(void 0, void 0, void 0, function () {
        var formData, key, err_3;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    formData = new FormData();
                    for (key in values) {
                        if (key === "avatar" && values.avatar) {
                            formData.append("avatar", values.avatar);
                        }
                        else if (key === "location" || key === "accountDetails") {
                            formData.append(key, JSON.stringify(values[key]));
                        }
                        else if (key === "specialization") {
                            values.specialization.forEach(function (spec, index) {
                                return formData.append("specialization[".concat(index, "]"), spec);
                            });
                        }
                        else {
                            formData.append(key, values[key]);
                        }
                    }
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, createDoctor(formData).unwrap()];
                case 2:
                    _b.sent();
                    react_hot_toast_1.default.success("Profile created successfully!");
                    return [3 /*break*/, 4];
                case 3:
                    err_3 = _b.sent();
                    react_hot_toast_1.default.error(((_a = err_3 === null || err_3 === void 0 ? void 0 : err_3.data) === null || _a === void 0 ? void 0 : _a.message) || "Creation failed");
                    console.error("Error:", err_3);
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    return className = "max-w-5xl mx-auto px-6 py-10 bg-white rounded-xl shadow-lg border border-gray-100" >
        className;
    "text-3xl sm:text-4xl font-bold text-gray-800 mb-10 text-center" >
        Create;
    Doctor;
    Profile
        < /h2>
        < formik_1.Formik;
    initialValues = { initialValues: initialValues };
    validationSchema = { validationSchema: validationSchema };
    onSubmit = { handleSubmit: handleSubmit }
        >
            {}({ setFieldValue: setFieldValue });
};
className = "grid gap-6 grid-cols-1 md:grid-cols-2" >
    className;
"block font-medium mb-1" > Specialization < /label>
    < formik_1.Field;
name = "specialization[0]";
placeholder = "e.g. Cardiologist";
className = "w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
    /  >
    name;
"specialization[0]";
component = "div";
className = "text-red-500 text-sm mt-1"
    /  >
    /div>
    < div >
    className;
"block font-medium mb-1" >
    Registration;
Number
    < /label>
    < formik_1.Field;
name = "registrationNumber";
className = "w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
    /  >
    name;
"registrationNumber";
component = "div";
className = "text-red-500 text-sm mt-1"
    /  >
    /div>
    < div >
    className;
"block font-medium mb-1" >
    Experience(Years)
    < /label>
    < formik_1.Field;
name = "experience";
type = "number";
className = "w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
    /  >
    name;
"experience";
component = "div";
className = "text-red-500 text-sm mt-1"
    /  >
    /div>
    < div >
    className;
"block font-medium mb-1" > GST;
Number < /label>
    < formik_1.Field;
name = "gstNumber";
className = "w-full px-4 py-2 border rounded-md focus:ring"
    /  >
    /div>
    < div >
    className;
"block font-medium mb-1" > Licence;
Number < /label>
    < formik_1.Field;
name = "licenceNumber";
className = "w-full px-4 py-2 border rounded-md focus:ring"
    /  >
    /div>
    < div;
className = "md:col-span-2" >
    className;
"block font-medium mb-1" > Address < /label>
    < formik_1.Field;
name = "address";
className = "w-full px-4 py-2 border rounded-md focus:ring"
    /  >
    name;
"address";
component = "div";
className = "text-red-500 text-sm mt-1"
    /  >
    /div>
    < div;
className = "md:col-span-2" >
    className;
"block font-medium mb-2" > Share;
Location < /label>
    < button;
type = "button";
onClick = {}();
{
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function (position) {
            var _a = position.coords, latitude = _a.latitude, longitude = _a.longitude;
            setFieldValue("location.coordinates[0]", longitude);
            setFieldValue("location.coordinates[1]", latitude);
            react_hot_toast_1.default.success("Location captured successfully!");
        });
    }
    else {
        react_hot_toast_1.default.error("Geolocation is not supported by this browser.");
    }
}
className = "px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
    >
        Capture;
Location
    < /button>
    < /div>
    < div;
className = "md:col-span-2" >
    className;
"block font-medium mb-1" > Upload;
Avatar < /label>
    < input;
type = "file";
accept = "image/*";
onChange = {}(e);
handleAvatarChange(e, setFieldValue);
className = "w-full px-4 py-2 border rounded-md"
    /  >
    { avatarPreview: avatarPreview } && src;
{
    avatarPreview;
}
alt = "Avatar Preview";
className = "mt-4 w-32 h-32 object-cover rounded-full border"
    /  >
;
/div>
    < div;
className = "md:col-span-2 flex justify-end" >
    type;
"submit";
disabled = { isLoading: isLoading };
className = "bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-md shadow-md transition"
    >
        { isLoading: isLoading, "Submitting...": "Submit" }
    < /button>
    < /div>
    < /Form>;
/Formik>
    < /div>;
;
;
exports.default = DoctorProfileForm;
