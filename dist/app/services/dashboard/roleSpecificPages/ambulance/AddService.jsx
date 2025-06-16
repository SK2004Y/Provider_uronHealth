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
var fa_1 = require("react-icons/fa");
var react_redux_1 = require("react-redux");
var serviceApi_1 = require("../../../../../redux/features/services/ambulance/serviceApi");
var DoctorAddServiceForm = function () {
    var _a = (0, react_1.useState)(null), imagePreview = _a[0], setImagePreview = _a[1];
    var _b = (0, react_1.useState)(true), editMode = _b[0], setEditMode = _b[1];
    var _c = (0, react_1.useState)(null), discountAmount = _c[0], setDiscountAmount = _c[1];
    var _d = (0, react_1.useState)(true), showAddMore = _d[0], setShowAddMore = _d[1];
    var _e = (0, serviceApi_1.useCreateAmbulanceServiceMutation)(), createAmbulanceService = _e[0], _f = _e[1], isLoading = _f.isLoading, isError = _f.isError;
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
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
            image: null,
        },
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
            image: Yup.mixed().nullable(),
        }),
        onSubmit: function (values) { return __awaiter(void 0, void 0, void 0, function () {
            var formData, res, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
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
                        if (values.image) {
                            formData.append("image", values.image);
                        }
                        return [4 /*yield*/, createAmbulanceService(formData).unwrap()];
                    case 1:
                        res = _a.sent();
                        console.log("response", res);
                        alert("Service submitted successfully!");
                        setEditMode(false);
                        return [3 /*break*/, 3];
                    case 2:
                        error_1 = _a.sent();
                        console.error("Error submitting service:", error_1);
                        alert("Failed to submit service.");
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); }
    });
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
    return (<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-col md:flex-row gap-6 md:gap-8">
        {/* Form Section */}
        <div className="w-full md:w-1/2 bg-white p-6 shadow-lg rounded-xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-blue-700">
              Ambulance Service Form
            </h2>
            {!editMode && (<button onClick={function () { return setEditMode(true); }} className="text-gray-500 hover:text-blue-600 transition">
                <fa_1.FaEdit />
              </button>)}
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-4">
            {/* Service Name */}
            <input disabled={!editMode} type="text" name="serviceName" placeholder="Service Name" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.serviceName} className="w-full border px-4 py-2 rounded"/>

            {/* Description */}
            <textarea disabled={!editMode} name="description" placeholder="Service Description" rows={3} onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.description} className="w-full border px-4 py-2 rounded"/>

            {/* Fee & Estimate */}
            <div className="flex gap-4">
              <input disabled={!editMode} type="text" name="fee" placeholder="Fee (₹)" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.fee} className="w-full border px-4 py-2 rounded"/>
              <input disabled={!editMode} type="text" name="estimatedPrice" placeholder="Estimated Price (₹)" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.estimatedPrice} className="w-full border px-4 py-2 rounded"/>
            </div>

            {/* Duration */}
            <select disabled={!editMode} name="duration" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.duration} className="w-full border px-4 py-2 rounded">
              <option value="">Select Duration</option>
              <option value="15">15 Minutes</option>
              <option value="30">30 Minutes</option>
              <option value="45">45 Minutes</option>
              <option value="custom">Custom</option>
            </select>

            {/* Custom Doctor Type */}
            {formik.values.duration === "custom" && (<input disabled={!editMode} type="text" name="customDoctorType" placeholder="Doctor Type" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.customDoctorType} className="w-full border px-4 py-2 rounded"/>)}

            {/* Availability */}
            <select disabled={!editMode} name="availability" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.availability} className="w-full border px-4 py-2 rounded">
              <option value="">Select Availability</option>
              <option value="weekdays">Weekdays</option>
              <option value="weekends">Weekends</option>
              <option value="both">Both</option>
            </select>

            {/* Image Upload */}
            <div className="flex items-center gap-4">
              <input disabled={!editMode} type="file" accept="image/*" onChange={handleImageChange} className="border p-2 rounded"/>
              {imagePreview && (<img src={imagePreview} alt="Preview" className="w-14 h-14 object-cover rounded shadow"/>)}
            </div>

            {editMode && (<button type="submit" className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700">
                Submit Service
              </button>)}

           
          </form>
        </div>

        {/* Service Card Preview */}
        <div className="w-full md:w-1/2 bg-white p-6 shadow-xl rounded-xl flex flex-col items-center justify-center text-center">
          {imagePreview && (<img src={imagePreview} alt="Service" className="w-full max-w-sm h-40 object-cover rounded-lg mb-4 shadow-md"/>)}
          <h3 className="text-lg font-bold text-gray-700 mb-1">
            {formik.values.serviceName || "Service Name"}
          </h3>
          <p className="text-sm text-gray-500 mb-3">
            {formik.values.description || "Description..."}
          </p>
          <div className="text-gray-600">
            <p>
              <strong>Fee:</strong> ₹{formik.values.fee || "0"}
            </p>
            <p>
              <strong>Estimated:</strong> ₹{formik.values.estimatedPrice || "0"}
            </p>
            {discountAmount !== null && (<p className="text-green-600 font-semibold">
                You save: ₹{discountAmount.toFixed(2)}
              </p>)}
          </div>
          <p className="text-sm mt-2 text-gray-500">
            <strong>Duration:</strong> {formik.values.duration || "-"}{" "}
            {formik.values.customDoctorType &&
            "(".concat(formik.values.customDoctorType, ")")}
          </p>
          <p className="text-sm text-gray-500">
            <strong>Availability:</strong> {formik.values.availability || "-"}
          </p>
        </div>
      </div>
    </div>);
};
exports.default = DoctorAddServiceForm;
function createDoctorService(values) {
    throw new Error("Function not implemented.");
}
