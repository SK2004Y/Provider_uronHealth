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
var fc_1 = require("react-icons/fc");
var Style_1 = require("../../../../app/styles/Style");
var react_hot_toast_1 = require("react-hot-toast");
var authApi_1 = require("../../../../redux/features/auth/authApi");
var react_2 = require("next-auth/react");
var react_redux_1 = require("react-redux");
var navigation_1 = require("next/navigation");
var profileApi_1 = require("../../../../redux/features/services/dprofile/profileApi");
var schema = Yup.object().shape({
    email: Yup.string()
        .email("Invalid email!")
        .required("Please enter your email!"),
    password: Yup.string().required("Please enter your password!").min(6),
});
var Login = function (_a) {
    var setRoute = _a.setRoute, setOpen = _a.setOpen;
    var router = (0, navigation_1.useRouter)();
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    console.log("user_name ".concat(user.name), user);
    var _b = (0, react_1.useState)(false), show = _b[0], setShow = _b[1];
    var login = (0, authApi_1.useLoginMutation)()[0];
    var _c = (0, profileApi_1.useCheckProfileQuery)({ userId: user === null || user === void 0 ? void 0 : user._id, role: user === null || user === void 0 ? void 0 : user.role }, { skip: !(user === null || user === void 0 ? void 0 : user._id) || !(user === null || user === void 0 ? void 0 : user.role) } // ✅ wait until user ID and role are present
    ), data = _c.data, refetch = _c.refetch;
    console.log("data is ", data);
    // useEffect(() => {
    //   if(isLoading){
    //     <h1 className="text-black text-center">Loading...</h1>
    //   }
    //   else if (data?.profileCompleted) {
    //     router.push("/services/complete_profile");
    //   }
    // }, [data]);
    var formik = (0, formik_1.useFormik)({
        initialValues: { email: "", password: "" },
        validationSchema: schema,
        // onSubmit: async ({ email, password }) => {
        //  const res= await login({ email, password }).unwrap();
        //   console.log(`response login `,res);
        // const token=  localStorage.setItem("token", res.accessToken);
        // console.log(`token is `,token)
        // },
        onSubmit: function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
            var res, profileRes, err_1;
            var _c, _d;
            var email = _b.email, password = _b.password;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        _e.trys.push([0, 3, , 4]);
                        return [4 /*yield*/, login({ email: email, password: password }).unwrap()];
                    case 1:
                        res = _e.sent();
                        localStorage.setItem("token", res.accessToken);
                        react_hot_toast_1.default.success("Login Successful");
                        return [4 /*yield*/, refetch()];
                    case 2:
                        profileRes = _e.sent();
                        if (((_c = profileRes === null || profileRes === void 0 ? void 0 : profileRes.data) === null || _c === void 0 ? void 0 : _c.profileCompleted) === false) {
                            router.push("/services/complete_profile");
                        }
                        else {
                            router.push("/services"); // or any other default home page
                        }
                        setOpen(false);
                        return [3 /*break*/, 4];
                    case 3:
                        err_1 = _e.sent();
                        if ((_d = err_1 === null || err_1 === void 0 ? void 0 : err_1.data) === null || _d === void 0 ? void 0 : _d.message) {
                            react_hot_toast_1.default.error(err_1.data.message);
                        }
                        else {
                            react_hot_toast_1.default.error("Login failed!", err_1);
                        }
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        }); },
    });
    // useEffect(() => {        // useEffect occurs problem in this login and form completion 
    //   if (isSuccess) {
    //     toast.success("Login Successfully");
    //     router.push("/services/complete_profile");
    //     setOpen(false);
    //   }
    //   if (error) {
    //     if ("data" in error) {
    //       const errorData = error as any;
    //       toast.error(errorData.data.message);
    //     }
    //   }
    // }, [isSuccess, error, setOpen]);
    var errors = formik.errors, touched = formik.touched, values = formik.values, handleChange = formik.handleChange, handleSubmit = formik.handleSubmit;
    return (<div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
      <h1 className={"".concat(Style_1.styles.title)}>Login With UronHealth</h1>

      <form onSubmit={handleSubmit} className="w-full">
        <label className={"".concat(Style_1.styles.label)} htmlFor="email">
          Enter your Email
        </label>
        <input type="email" name="email" value={values.email} onChange={handleChange} id="email" placeholder="Loginmail@gmail.com" className={"".concat(errors.email && touched.email && "border-red-500", " ").concat(Style_1.styles.input)}/>
        {errors.email && touched.email && (<span className="text-red-500 pt-2 block">{errors.email}</span>)}

        <div className="w-full mt-5 relative mb-1">
          <label className={"".concat(Style_1.styles.label)} htmlFor="password">
            Enter your Password
          </label>

          <input type={!show ? "password" : "text"} name="password" value={values.password} onChange={handleChange} id="password" placeholder="Password!@%" className={"".concat(errors.password && touched.password && "border-red-500", " ").concat(Style_1.styles.input)}/>

          {!show ? (<ai_1.AiOutlineEyeInvisible className="absolute bottom-3 right-2 z-10 cursor-pointer" size={20} onClick={function () { return setShow(true); }}/>) : (<ai_1.AiOutlineEye className="absolute bottom-3 right-2 z-10 cursor-pointer" size={20} onClick={function () { return setShow(false); }}/>)}

          {errors.password && touched.password && (<span className="text-red-500 pt-2 block">{errors.password}</span>)}
        </div>
        <div className="w-full mt-5">
          <input type="submit" value="Login" className={"".concat(Style_1.styles.button)}/>
        </div>
        <br />
        <h5 className="text-center pt-4 font-Poppins text-[14px] text-black dark:text-white">
          or join with
        </h5>
        <div className="flex items-center justify-center my-3">
          <fc_1.FcGoogle size={30} className="cursor-pointer mr-2" onClick={function () { return (0, react_2.signIn)("google"); }}/>
          <ai_1.AiFillGithub size={30} className="cursor-pointer mr-2" onClick={function () { return (0, react_2.signIn)("github"); }}/>
        </div>
        <h5 className="text-center pt-4 font-Poppins text-[14px]">
          Not have any account?{" "}
          <span className="text-[#2190ff] pl-1 cursor-pointer" onClick={function () { return setRoute("Sign-up"); }}>
            Sign up
          </span>
        </h5>
      </form>
      <br />
    </div>);
};
exports.default = Login;
