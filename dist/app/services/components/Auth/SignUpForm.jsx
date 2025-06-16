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
var ai_1 = require("react-icons/ai");
var Style_1 = require("../../../../app/styles/Style");
var authApi_1 = require("../../../../redux/features/auth/authApi");
var react_hot_toast_1 = require("react-hot-toast");
var schema = Yup.object().shape({
    name: Yup.string().required("Please enter your name!"),
    email: Yup.string()
        .email("Invalid email!")
        .required("Please enter your email!"),
    password: Yup.string().required("Please enter your password!").min(6),
    role: Yup.string().required("Please select a role!"),
});
var SignUp = function (_a) {
    var setRoute = _a.setRoute;
    var _b = (0, react_1.useState)(false), show = _b[0], setShow = _b[1];
    var _c = (0, authApi_1.useRegisterMutation)(), register = _c[0], _d = _c[1], data = _d.data, error = _d.error, isSuccess = _d.isSuccess;
    (0, react_1.useEffect)(function () {
        if (isSuccess) {
            var message = (data === null || data === void 0 ? void 0 : data.message) || "Registration successful";
            react_hot_toast_1.default.success(message);
            setRoute("Verification");
        }
        if (error && "data" in error) {
            var errorData = error;
            react_hot_toast_1.default.error(errorData.data.message);
        }
    }, [isSuccess, error, data === null || data === void 0 ? void 0 : data.message, setRoute]);
    var formik = (0, formik_1.useFormik)({
        initialValues: { name: "", email: "", password: "", role: "" },
        validationSchema: schema,
        onSubmit: function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
            var name = _b.name, email = _b.email, password = _b.password, role = _b.role;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0: return [4 /*yield*/, register({ name: name, email: email, password: password, role: role })];
                    case 1:
                        _c.sent();
                        return [2 /*return*/];
                }
            });
        }); },
    });
    var errors = formik.errors, touched = formik.touched, values = formik.values, handleChange = formik.handleChange, handleSubmit = formik.handleSubmit;
    return (<div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
      <h1 className={"".concat(Style_1.styles.title)}>Join to UronHealth</h1>

      <form onSubmit={handleSubmit} className="w-full">
        {/* Name */}
        <div className="mb-3">
          <label className={"".concat(Style_1.styles.label)} htmlFor="name">
            Enter your Name
          </label>
          <input type="text" name="name" value={values.name} onChange={handleChange} id="name" placeholder="Rohit Kumar" className={"".concat(errors.name && touched.name && "border-red-500", " ").concat(Style_1.styles.input)}/>
          {errors.name && touched.name && (<span className="text-red-500 pt-2 block">{errors.name}</span>)}
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className={"".concat(Style_1.styles.label)} htmlFor="email">
            Enter your Email
          </label>
          <input type="email" name="email" value={values.email} onChange={handleChange} id="email" placeholder="Loginmail@gmail.com" className={"".concat(errors.email && touched.email && "border-red-500", " ").concat(Style_1.styles.input)}/>
          {errors.email && touched.email && (<span className="text-red-500 pt-2 block">{errors.email}</span>)}
        </div>

        {/* Password */}
        <div className="w-full mt-5 relative mb-1">
          <label className={"".concat(Style_1.styles.label)} htmlFor="password">
            Enter your Password
          </label>
          <input type={!show ? "password" : "text"} name="password" value={values.password} onChange={handleChange} id="password" placeholder="Password!@%" className={"".concat(errors.password && touched.password && "border-red-500", " ").concat(Style_1.styles.input)}/>
          {!show ? (<ai_1.AiOutlineEyeInvisible className="absolute bottom-3 right-2 z-10 cursor-pointer" size={20} onClick={function () { return setShow(true); }}/>) : (<ai_1.AiOutlineEye className="absolute bottom-3 right-2 z-10 cursor-pointer" size={20} onClick={function () { return setShow(false); }}/>)}
          {errors.password && touched.password && (<span className="text-red-500 pt-2 block">{errors.password}</span>)}
        </div>

        {/* Role Dropdown */}
        <div className="mb-3 mt-5 ">
          <label className={"".concat(Style_1.styles.label)} htmlFor="role">
            Select your Role
          </label>
          <select name="role" id="role" value={values.role} onChange={handleChange} className={"".concat(errors.role && touched.role && "border-red-500", " ").concat(Style_1.styles.input, " cursor-pointer text-gray-700")}>
            <option value="" disabled>
              -- Select Role --
            </option>
            <option value="doctor" className="text-black">
              Doctor
            </option>
            <option value="diagnosis" className="text-black">
              Diagnosis
            </option>
            <option value="hospital" className="text-black">
              Hospital
            </option>
            <option value="radiology" className="text-black">
              Radiology
            </option>
            <option value="resort" className="text-black">
              Resort
            </option>
            <option value="ambulance" className="text-black">
              Ambulance
            </option>
            <option value="medicine" className="text-black">
              Pharmacy
            </option>
            <option value="Gym" className="text-black">
              Gym
            </option>
          </select>
          {errors.role && touched.role && (<span className="text-red-500 pt-2 block">{errors.role}</span>)}
        </div>

        {/* Submit */}
        <div className="w-full mt-5">
          <input type="submit" value="Sign Up" className={"".concat(Style_1.styles.button)}/>
        </div>

        <h5 className="text-center pt-4 font-Poppins text-[14px] text-black dark:text-white">
          or join with
        </h5>

        {/* <div className="flex items-center justify-center my-3">
          <FcGoogle size={30} className="cursor-pointer mr-2" />
          <AiFillGithub size={30} className="cursor-pointer mr-2" />
        </div> */}

        <h5 className="text-center pt-4 font-Poppins text-[14px]">
          Already have an account?{" "}
          <span className="text-[#2190ff] pl-1 cursor-pointer" onClick={function () { return setRoute("Login"); }}>
            Sign in
          </span>
        </h5>
      </form>
      <br />
    </div>);
};
exports.default = SignUp;
