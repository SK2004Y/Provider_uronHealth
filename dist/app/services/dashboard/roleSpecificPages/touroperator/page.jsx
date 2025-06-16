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
var react_hot_toast_1 = require("react-hot-toast");
var serviceApi_1 = require("../../../../../redux/features/services/resort/serviceApi");
var navigation_1 = require("next/navigation");
var lucide_react_1 = require("lucide-react");
var MOTIVES = ["Sightseeing", "Relaxation", "Adventure", "Medical", "Other"];
var INCLUDES = [
    "Breakfast",
    "Lunch",
    "Dinner",
    "Transport",
    "Guide",
    "Insurance",
];
var CATEGORIES = ["Package", "Group", "Private"];
var TourOperatorServiceForm = function () {
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    //   const [createTourService] = useCreateTourOperatorServiceMutation();
    var _a = (0, serviceApi_1.useCreateTourServiceMutation)(), createTourService = _a[0], isLoading = _a[1].isLoading;
    var router = (0, navigation_1.useRouter)();
    if (!(user === null || user === void 0 ? void 0 : user._id))
        return <div>Loading...</div>;
    console.log("user is ".concat(user._id, " and user "), user);
    var initialValues = {
        userId: (user === null || user === void 0 ? void 0 : user._id) || "",
        category: "",
        serviceName: "",
        details: [
            {
                place: "",
                nights: 1,
                activities: "",
                meals: "",
                hotel: "",
            },
        ],
        maxSize: 0,
        ageRange: { min: 0, max: 0 },
        gender: { female: false, male: false, both: true },
        reporting: { date: "", time: "", place: "" },
        ending: { date: "", time: "", place: "" },
        motive: "sightseeing",
        includes: [],
        totalDays: 1,
        totalNights: 0,
        price: 0,
        optionalServices: [],
        description: "",
    };
    var validationSchema = Yup.object({
        userId: Yup.string(),
        category: Yup.string().required(),
        serviceName: Yup.string().required("Service name is required"),
        details: Yup.array().of(Yup.object({
            place: Yup.string().required("Place is required"),
            nights: Yup.number().min(1).required("Nights required"),
            activities: Yup.string().required(),
            meals: Yup.string().required(),
            hotel: Yup.string().required(),
        })),
        maxSize: Yup.number().min(1).required("Enter group size"),
        ageRange: Yup.object({
            min: Yup.number().min(1).required(),
            max: Yup.number().moreThan(Yup.ref("min")).required(),
        }),
        gender: Yup.object({
            female: Yup.boolean(),
            male: Yup.boolean(),
            both: Yup.boolean(),
        }),
        reporting: Yup.object({
            date: Yup.string().required(),
            time: Yup.string().required(),
            place: Yup.string().required(),
        }),
        ending: Yup.object({
            date: Yup.string().required(),
            time: Yup.string().required(),
            place: Yup.string().required(),
        }),
        motive: Yup.string().required(),
        includes: Yup.array().of(Yup.string()),
        totalDays: Yup.number().min(1).required(),
        totalNights: Yup.number().min(0).required(),
        price: Yup.number().min(0).required(),
        optionalServices: Yup.array().of(Yup.object({
            name: Yup.string(),
            charge: Yup.number().min(0),
        })),
        description: Yup.string().required(),
    });
    var handleSubmit = function (values) { return __awaiter(void 0, void 0, void 0, function () {
        var res, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log("Submit function called");
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    console.log("Form values:", values); // ✅ Make sure this logs
                    return [4 /*yield*/, createTourService(values)];
                case 2:
                    res = _a.sent();
                    console.log("response of tour creation", res);
                    console.log("new formdata", values);
                    react_hot_toast_1.default.success("Tour Service Created");
                    router.push("/services/dashboard");
                    return [3 /*break*/, 4];
                case 3:
                    error_1 = _a.sent();
                    console.log("error tourservices provider ", error_1);
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    return (<div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
      <div className="bg-gradient-to-r from-green-400 to-blue-500 p-6">
        <h2 className="text-2xl font-bold text-white text-center">
          Create Tour Service
        </h2>
      </div>
      <formik_1.Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
        {function (_a) {
            var values = _a.values;
            return (<formik_1.Form className="p-6 space-y-8">
            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category
              </label>
              <formik_1.Field name="category" as="select" className="w-full border px-3 py-2 rounded">
                {CATEGORIES.map(function (c) { return (<option key={c} value={c}>
                    {c}
                  </option>); })}
              </formik_1.Field>
              <formik_1.ErrorMessage name="category" component="div" className="text-red-500 text-xs mt-1"/>
            </div>

            {/* Service Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Service Name
              </label>
              <formik_1.Field name="serviceName" className="w-full border border-gray-300 rounded px-3 py-2 focus:ring focus:ring-indigo-200"/>
              <formik_1.ErrorMessage name="serviceName" component="div" className="text-red-500 text-xs mt-1"/>
            </div>

            {/* Max Size & Age Range & Gender */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Max Group Size
                </label>
                <formik_1.Field name="maxSize" type="number" className="w-full border px-3 py-2 rounded"/>
                <formik_1.ErrorMessage name="maxSize" component="div" className="text-red-500 text-xs mt-1"/>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Age Min
                </label>
                <formik_1.Field name="ageRange.min" type="number" className="w-full border px-3 py-2 rounded"/>
                <formik_1.ErrorMessage name="ageRange.min" component="div" className="text-red-500 text-xs mt-1"/>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Age Max
                </label>
                <formik_1.Field name="ageRange.max" type="number" className="w-full border px-3 py-2 rounded"/>
                <formik_1.ErrorMessage name="ageRange.max" component="div" className="text-red-500 text-xs mt-1"/>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Gender
                </label>
                <div className="flex gap-2">
                  <label className="flex items-center gap-1">
                    <formik_1.Field type="checkbox" name="gender.female" className="form-checkbox"/>{" "}
                    Female
                  </label>
                  <label className="flex items-center gap-1">
                    <formik_1.Field type="checkbox" name="gender.male" className="form-checkbox"/>{" "}
                    Male
                  </label>
                  <label className="flex items-center gap-1">
                    <formik_1.Field type="checkbox" name="gender.both" className="form-checkbox"/>{" "}
                    Both
                  </label>
                </div>
                <formik_1.ErrorMessage name="gender" component="div" className="text-red-500 text-xs mt-1"/>
              </div>
            </div>

            {/* Tour Details Array */}
            <formik_1.FieldArray name="details">
              {function (_a) {
                    var push = _a.push, remove = _a.remove;
                    return (<div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-800">
                    Tour Details
                  </h3>
                  {values.details.map(function (_, idx) { return (<div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded">
                      <formik_1.Field name={"details[".concat(idx, "].place")} placeholder="Place" className="border px-3 py-2 rounded w-full"/>
                      <formik_1.Field name={"details[".concat(idx, "].nights")} type="number" placeholder="Nights" className="border px-3 py-2 rounded w-full"/>
                      <formik_1.Field name={"details[".concat(idx, "].activities")} placeholder="Activities" className="border px-3 py-2 rounded w-full md:col-span-2"/>
                      <formik_1.Field name={"details[".concat(idx, "].meals")} placeholder="Meals" className="border px-3 py-2 rounded w-full md:col-span-2"/>
                      <formik_1.Field name={"details[".concat(idx, "].hotel")} placeholder="Hotel" className="border px-3 py-2 rounded w-full md:col-span-2"/>
                      <button type="button" onClick={function () { return remove(idx); }} className="text-red-600 hover:underline">
                        Remove
                      </button>
                    </div>); })}
                  <button type="button" onClick={function () {
                            return push({
                                place: "",
                                nights: 1,
                                activities: "",
                                meals: "",
                                hotel: "",
                            });
                        }} className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600">
                    Add Detail
                  </button>
                </div>);
                }}
            </formik_1.FieldArray>

            {/* Reporting & Ending Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Reporting Card */}
              <div className="bg-white shadow rounded-lg overflow-hidden">
                <div className="bg-indigo-50 p-4 border-b">
                  <h3 className="flex items-center gap-2 text-indigo-600 font-semibold">
                    <lucide_react_1.Calendar size={20}/>
                    Reporting
                  </h3>
                </div>
                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="mb-1 text-gray-700 flex items-center gap-1">
                        <lucide_react_1.Calendar size={16}/>
                        Date
                      </label>
                      <formik_1.Field name="reporting.date" type="date" className="border px-3 py-2 rounded focus:ring focus:ring-indigo-200"/>
                      <formik_1.ErrorMessage name="reporting.date" component="div" className="text-red-500 text-xs mt-1"/>
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-1 text-gray-700 flex items-center gap-1">
                        <lucide_react_1.Clock size={16}/>
                        Time
                      </label>
                      <formik_1.Field name="reporting.time" type="time" className="border px-3 py-2 rounded focus:ring focus:ring-indigo-200"/>
                      <formik_1.ErrorMessage name="reporting.time" component="div" className="text-red-500 text-xs mt-1"/>
                    </div>
                  </div>
                  {/* Place full width */}
                  <div className="flex flex-col">
                    <label className="mb-1 text-gray-700 flex items-center gap-1">
                      <lucide_react_1.MapPin size={16}/>
                      Place
                    </label>
                    <formik_1.Field name="reporting.place" className="border px-3 py-2 rounded focus:ring focus:ring-indigo-200 w-full"/>
                    <formik_1.ErrorMessage name="reporting.place" component="div" className="text-red-500 text-xs mt-1"/>
                  </div>
                </div>
              </div>

              {/* Ending Card */}
              <div className="bg-white shadow rounded-lg overflow-hidden">
                <div className="bg-green-50 p-4 border-b">
                  <h3 className="flex items-center gap-2 text-green-600 font-semibold">
                    <lucide_react_1.Calendar size={20}/>
                    Ending
                  </h3>
                </div>
                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="mb-1 text-gray-700 flex items-center gap-1">
                        <lucide_react_1.Calendar size={16}/>
                        Date
                      </label>
                      <formik_1.Field name="ending.date" type="date" className="border px-3 py-2 rounded focus:ring focus:ring-green-200"/>
                      <formik_1.ErrorMessage name="ending.date" component="div" className="text-red-500 text-xs mt-1"/>
                    </div>
                    <div className="flex flex-col">
                      <label className="mb-1 text-gray-700 flex items-center gap-1">
                        <lucide_react_1.Clock size={16}/>
                        Time
                      </label>
                      <formik_1.Field name="ending.time" type="time" className="border px-3 py-2 rounded focus:ring focus:ring-green-200"/>
                      <formik_1.ErrorMessage name="ending.time" component="div" className="text-red-500 text-xs mt-1"/>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 text-gray-700 flex items-center gap-1">
                      <lucide_react_1.MapPin size={16}/>
                      Place
                    </label>
                    <formik_1.Field name="ending.place" className="border px-3 py-2 rounded focus:ring focus:ring-green-200 w-full"/>
                    <formik_1.ErrorMessage name="ending.place" component="div" className="text-red-500 text-xs mt-1"/>
                  </div>
                </div>
              </div>
            </div>

            {/* Motive */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Motive
              </label>
              <div className="flex flex-wrap gap-4">
                {MOTIVES.map(function (m) { return (<label key={m} className="flex items-center gap-2">
                    <formik_1.Field type="radio" name="motive" value={m} className="form-radio text-indigo-600"/>
                    <span className="capitalize">{m}</span>
                  </label>); })}
              </div>
              <formik_1.ErrorMessage name="motive" component="div" className="text-red-500 text-xs mt-1"/>
            </div>

            {/* Includes */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Includes
              </label>
              <div className="flex flex-wrap gap-4">
                {INCLUDES.map(function (item) { return (<label key={item} className="flex items-center gap-2">
                    <formik_1.Field type="checkbox" name="includes" value={item} className="form-checkbox text-indigo-600"/>
                    <span>{item}</span>
                  </label>); })}
              </div>
            </div>

            {/* Total Days & Nights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Total Days
                </label>
                <formik_1.Field name="totalDays" type="number" className="w-full border px-3 py-2 rounded focus:ring focus:ring-indigo-200"/>
                <formik_1.ErrorMessage name="totalDays" component="div" className="text-red-500 text-xs mt-1"/>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Total Nights
                </label>
                <formik_1.Field name="totalNights" type="number" className="w-full border px-3 py-2 rounded focus:ring focus:ring-indigo-200"/>
                <formik_1.ErrorMessage name="totalNights" component="div" className="text-red-500 text-xs mt-1"/>
              </div>
            </div>

            {/* Price */}
            <div>
              <label className="block text-gray-700 font-medium mb-1 ">
                Price (₹)
              </label>
              <formik_1.Field name="price" type="number" className="sm:w-[50%] md:w-[50%] lg:w-[50%] w-full border px-3 py-2 rounded focus:ring focus:ring-indigo-200"/>
              <formik_1.ErrorMessage name="price" component="div" className="text-red-500 text-xs mt-1"/>
            </div>

            {/* Optional Services */}
            <formik_1.FieldArray name="optionalServices">
              {function (_a) {
                    var push = _a.push, remove = _a.remove;
                    return (<div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-800">
                    Optional Services
                  </h3>
                  {values.optionalServices.map(function (_, idx) { return (<div key={idx} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                      <formik_1.Field name={"optionalServices[".concat(idx, "].name")} placeholder="Service Name" className="border px-3 py-2 rounded w-full"/>
                      <formik_1.Field name={"optionalServices[".concat(idx, "].charge")} type="number" placeholder="Charge" className="border px-3 py-2 rounded w-full"/>
                      <button type="button" onClick={function () { return remove(idx); }} className="text-red-600 hover:underline">
                        Remove
                      </button>
                    </div>); })}
                  <button type="button" onClick={function () { return push({ name: "", charge: 0 }); }} className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600">
                    Add Service
                  </button>
                </div>);
                }}
            </formik_1.FieldArray>

            {/* Description */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Description
              </label>
              <formik_1.Field name="description" as="textarea" rows={4} className="w-full border px-3 py-2 rounded focus:ring focus:ring-indigo-200"/>
              <formik_1.ErrorMessage name="description" component="div" className="text-red-500 text-xs mt-1"/>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button type="submit" 
            // disabled={isLoading}
            className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition">
                {isLoading ? "Submitting..." : "Create Service"}
              </button>
            </div>
          </formik_1.Form>);
        }}
      </formik_1.Formik>
    </div>);
};
exports.default = TourOperatorServiceForm;
