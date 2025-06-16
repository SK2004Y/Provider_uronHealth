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
var Style_1 = require("../../../../../app/styles/Style");
var authApi_1 = require("../../../../../redux/features/auth/authApi");
var react_hot_toast_1 = require("react-hot-toast");
// import { useSearchParams } from "next/navigation";
var navigation_1 = require("next/navigation");
var Verification_1 = require("../component/Verification");
var react_redux_1 = require("react-redux");
var navigation_2 = require("next/navigation");
var schema = Yup.object().shape({
    phone: Yup.string()
        .required("Please enter your mobile number!")
        .matches(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian phone number"),
    email: Yup.string()
        .email("Invalid email!")
        .required("Please enter your email!"),
    password: Yup.string().required("Please enter your password!").min(6),
});
var SignUp = function (_a) {
    var setRoute = _a.setRoute;
    var _b = (0, react_1.useState)(false), show = _b[0], setShow = _b[1];
    var _c = (0, react_1.useState)("SignUp"), routes = _c[0], setRoutes = _c[1];
    var _d = (0, authApi_1.useRegisterMutation)(), register = _d[0], _e = _d[1], data = _e.data, error = _e.error, isSuccess = _e.isSuccess;
    //   const searchParams = useSearchParams();
    //   const role = searchParams.get("role") || ""; // fetch role from query param
    var params = (0, navigation_1.useParams)();
    var router = (0, navigation_2.useRouter)();
    var role = params === null || params === void 0 ? void 0 : params.role;
    console.log("Role from URL: ".concat(role), role);
    var emailRef = (0, react_1.useRef)("");
    var passwordRef = (0, react_1.useRef)("");
    var step = (0, react_redux_1.useSelector)(function (state) { return state.onboarding.currentStep; });
    (0, react_1.useEffect)(function () {
        if (isSuccess) {
            react_hot_toast_1.default.success((data === null || data === void 0 ? void 0 : data.message) || "Registration successful");
            setRoutes("Verification");
        }
        if (error && "data" in error) {
            var err = error;
            react_hot_toast_1.default.error(err.data.message);
        }
    }, [isSuccess, error, data === null || data === void 0 ? void 0 : data.message, setRoute]);
    var formik = (0, formik_1.useFormik)({
        initialValues: { phone: "", email: "", password: "" },
        validationSchema: schema,
        onSubmit: function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
            var phone = _b.phone, email = _b.email, password = _b.password;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if (!role) {
                            react_hot_toast_1.default.error("Role is missing from URL params");
                            return [2 /*return*/];
                        }
                        return [4 /*yield*/, register({ phone: phone, email: email, password: password, role: role })];
                    case 1:
                        _c.sent();
                        emailRef.current = email;
                        passwordRef.current = password;
                        return [2 /*return*/];
                }
            });
        }); },
    });
    var errors = formik.errors, touched = formik.touched, values = formik.values, handleChange = formik.handleChange, handleSubmit = formik.handleSubmit;
    return (<>
      {step === 1 && (<>
          {routes === "SignUp" && (<div className="w-full max-w-lg mx-auto px-4 start-left mb-10">
              <h1 className={"".concat(Style_1.styles.title, " mb-2")}>
                Create your account to continue
              </h1>
              <p className="text-gray-500 text-sm mb-6"></p>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className={Style_1.styles.label} htmlFor="name">
                    Phone Number
                  </label>
                  <input type="text" name="phone" id="phone" value={values.phone} onChange={handleChange} placeholder="Enter your phone number" className={"".concat(errors.phone && touched.phone ? "border-red-500" : "", " ").concat(Style_1.styles.input)}/>
                  {errors.phone && touched.phone && (<p className="text-red-500 text-sm">{errors.phone}</p>)}
                </div>

                {/* Email */}
                <div>
                  <label className={Style_1.styles.label} htmlFor="email">
                    Email Address
                  </label>
                  <input type="email" name="email" id="email" value={values.email} onChange={handleChange} placeholder="example@gmail.com" className={"".concat(errors.email && touched.email ? "border-red-500" : "", " ").concat(Style_1.styles.input)}/>
                  {errors.email && touched.email && (<p className="text-red-500 text-sm">{errors.email}</p>)}
                </div>

                {/* Password */}
                <div className="relative">
                  <label className={Style_1.styles.label} htmlFor="password">
                    Password
                  </label>
                  <input type={show ? "text" : "password"} name="password" id="password" value={values.password} onChange={handleChange} placeholder="••••••••" className={"".concat(errors.password && touched.password
                    ? "border-red-500"
                    : "", " ").concat(Style_1.styles.input)}/>
                  {show ? (<ai_1.AiOutlineEye className="absolute right-3 bottom-3 cursor-pointer text-gray-500" onClick={function () { return setShow(false); }}/>) : (<ai_1.AiOutlineEyeInvisible className="absolute right-3 bottom-3 cursor-pointer text-gray-500" onClick={function () { return setShow(true); }}/>)}
                  {errors.password && touched.password && (<p className="text-red-500 text-sm">{errors.password}</p>)}
                </div>

                <button type="submit" className={Style_1.styles.button}>
                  Sign Up
                </button>
              </form>

              {/* Onboarding step */}
            </div>)}

          {routes === "Verification" && (<>
              <Verification_1.default setRoute={setRoute} emailRef={emailRef} passwordRef={passwordRef}/>
            </>)}
        </>)}



      {step === 2 && (router.push("/services/selling/component/complete_profile"))}
      {step === 3 && (router.push("/services/selling/profile"))}
    </>);
};
exports.default = SignUp;
