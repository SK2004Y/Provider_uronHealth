// app/[userType]/services/edit/[serviceId]/page.tsx
// "use client";
// import { useParams, useRouter } from "next/navigation";
// import {
//   useGetDoctorServiceByIdQuery,
//   useUpdateDoctorServiceMutation,
// } from "../../../../redux/features/services/dprofile/ServiceApi";
// import { useEffect, useState } from "react";
// import toast from "react-hot-toast";
// export default function EditServicePage() {
//   const { serviceId, userType } = useParams();
//   const id=serviceId as string;
//   const router = useRouter();
//   const { data } = useGetDoctorServiceByIdQuery(id as string);
//   const [updateService] = useUpdateDoctorServiceMutation();
//   const [formData, setFormData] = useState({
//     name: "",
//     price: "",
//     description: "",
//   });
//   useEffect(() => {
//     if (data?.service) {
//       setFormData({
//         name: data.service.serviceName,
//         price: data.service.fee,
//         description: data.service.description,
//       });
//     }
//   }, [data]);
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//    const res= await updateService({ id, formData }).unwrap();
//    toast.success("Updated Successfully")
//     router.push(`/`);
//   };
//   return (
//     <form onSubmit={handleSubmit} className="max-w-xl mx-auto p-6">
//       <h2 className="text-2xl font-bold mb-4">Edit Service</h2>
//       <input
//         type="text"
//         value={formData.name}
//         placeholder="Service Name"
//         onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//         className="w-full p-2 mb-3 border rounded"
//       />
//       <input
//         type="number"
//         value={formData.price}
//         placeholder="Price"
//         onChange={(e) => setFormData({ ...formData, price: e.target.value })}
//         className="w-full p-2 mb-3 border rounded"
//       />
//       <textarea
//         value={formData.description}
//         placeholder="Description"
//         onChange={(e) =>
//           setFormData({ ...formData, description: e.target.value })
//         }
//         className="w-full p-2 mb-3 border rounded"
//       />
//       <button
//         type="submit"
//         className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
//       >
//         Update
//       </button>
//     </form>
//   );
// }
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
var navigation_1 = require("next/navigation");
var ServiceApi_1 = require("@/redux/features/services/dprofile/ServiceApi");
var react_1 = require("react");
var formik_1 = require("formik");
var Yup = require("yup");
var react_hot_toast_1 = require("react-hot-toast");
var EditServicePage = function () {
    var serviceId = (0, navigation_1.useParams)().serviceId;
    var id = serviceId;
    var router = (0, navigation_1.useRouter)();
    var _a = (0, ServiceApi_1.useGetDoctorServiceByIdQuery)(id, {
        refetchOnMountOrArgChange: true,
    }), data = _a.data, isLoading = _a.isLoading;
    var updateService = (0, ServiceApi_1.useUpdateDoctorServiceMutation)()[0];
    var _b = (0, react_1.useState)({
        serviceName: "",
        fee: "",
        description: "",
    }), initialValues = _b[0], setInitialValues = _b[1];
    (0, react_1.useEffect)(function () {
        if (data === null || data === void 0 ? void 0 : data.service) {
            setInitialValues({
                serviceName: data.service.serviceName || "",
                fee: data.service.fee || "",
                description: data.service.description || "",
            });
        }
    }, [data]);
    var validationSchema = Yup.object({
        serviceName: Yup.string().required("Service name is required"),
        fee: Yup.number().required("Price is required").positive(),
        description: Yup.string().required("Description is required"),
    });
    var handleSubmit = function (values) { return __awaiter(void 0, void 0, void 0, function () {
        var error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, updateService({ id: id, formData: values }).unwrap()];
                case 1:
                    _a.sent();
                    react_hot_toast_1.default.success("Service updated successfully!");
                    router.push("/services/dashboard");
                    return [3 /*break*/, 3];
                case 2:
                    error_1 = _a.sent();
                    react_hot_toast_1.default.error("Failed to update service");
                    console.error(error_1);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    }); };
    return (<div className="max-w-xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Edit Service</h2>

      {!isLoading && (<formik_1.Formik enableReinitialize initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
          <formik_1.Form className="space-y-4">
            <div>
              <formik_1.Field name="serviceName" placeholder="Service Name" className="w-full p-2 border rounded"/>
              <formik_1.ErrorMessage name="serviceName" component="div" className="text-red-500 text-sm"/>
            </div>

            <div>
              <formik_1.Field type="number" name="fee" placeholder="Price" className="w-full p-2 border rounded"/>
              <formik_1.ErrorMessage name="fee" component="div" className="text-red-500 text-sm"/>
            </div>

            <div>
              <formik_1.Field as="textarea" name="description" placeholder="Description" className="w-full p-2 border rounded"/>
              <formik_1.ErrorMessage name="description" component="div" className="text-red-500 text-sm"/>
            </div>

            <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
              Update
            </button>
          </formik_1.Form>
        </formik_1.Formik>)}
    </div>);
};
exports.default = EditServicePage;
