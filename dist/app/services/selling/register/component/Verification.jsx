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
var react_1 = require("react");
var react_redux_1 = require("react-redux");
var react_hot_toast_1 = require("react-hot-toast");
var vsc_1 = require("react-icons/vsc");
var authApi_1 = require("../../../../../redux/features/auth/authApi");
var profileApi_1 = require("../../../../../redux/features/services/dprofile/profileApi");
var navigation_1 = require("next/navigation");
var react_redux_2 = require("react-redux");
var onboardingSlice_1 = require("../../../../../redux/features/onboarding/onboardingSlice");
var Verification = function (_a) {
    var setRoute = _a.setRoute, emailRef = _a.emailRef, passwordRef = _a.passwordRef;
    var router = (0, navigation_1.useRouter)();
    var token = (0, react_redux_1.useSelector)(function (state) { return state.auth; }).token;
    var _b = (0, authApi_1.useActivationMutation)(), activation = _b[0], _c = _b[1], isActivationSucess = _c.isSuccess, activationError = _c.error;
    var _d = (0, authApi_1.useLoginMutation)(), login = _d[0], _e = _d[1], isLoginSuccess = _e.isSuccess, loginError = _e.error;
    var inputRefs = (0, react_1.useRef)([]);
    var _f = (0, react_1.useState)(["", "", "", ""]), otp = _f[0], setOtp = _f[1];
    var _g = (0, react_1.useState)(false), invalidError = _g[0], setInvalidError = _g[1];
    //update a onboarding state
    var dispatch = (0, react_redux_2.useDispatch)();
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; }).user;
    console.log("user_name ", user);
    if (user) {
        var _h = (0, profileApi_1.useCheckProfileQuery)({ userId: user === null || user === void 0 ? void 0 : user._id, role: user === null || user === void 0 ? void 0 : user.role }, { skip: !(user === null || user === void 0 ? void 0 : user._id) || !(user === null || user === void 0 ? void 0 : user.role) }), data = _h.data, isLoading = _h.isLoading, isError = _h.isError, refetch = _h.refetch;
    }
    (0, react_1.useEffect)(function () {
        var _a;
        (_a = inputRefs.current[0]) === null || _a === void 0 ? void 0 : _a.focus(); // auto focus first box
    }, []);
    (0, react_1.useEffect)(function () {
        var _a;
        if (isActivationSucess) {
            console.log("activation success");
        }
        if (activationError) {
            var message = ((_a = activationError === null || activationError === void 0 ? void 0 : activationError.data) === null || _a === void 0 ? void 0 : _a.message) || "Login failed, please try again";
            react_hot_toast_1.toast.error(message);
            console.log("Activation error:", activationError);
        }
    }, [isActivationSucess, activationError]);
    (0, react_1.useEffect)(function () {
        if (isLoginSuccess) {
            emailRef.current = "";
            passwordRef.current = "";
            react_hot_toast_1.toast.success("Please Complete your profile");
            dispatch((0, onboardingSlice_1.setCurrentStep)(2));
            router.push("/services/selling/component/complete_profile");
        }
        if (loginError) {
            react_hot_toast_1.toast.error("Login failed, please try again");
        }
    }, [loginError, isLoginSuccess]);
    var handleInputChange = function (index, value) {
        var _a;
        setInvalidError(false);
        // allow only numbers
        if (!/^\d*$/.test(value))
            return;
        var updatedOtp = __spreadArray([], otp, true);
        updatedOtp[index] = value.slice(-1); // only take the last char
        setOtp(updatedOtp);
        // auto move
        if (value && index < 3) {
            (_a = inputRefs.current[index + 1]) === null || _a === void 0 ? void 0 : _a.focus();
        }
    };
    var handlePaste = function (e) {
        e.preventDefault();
        var pastedData = e.clipboardData.getData("Text").trim();
        if (/^\d{4}$/.test(pastedData)) {
            var updatedOtp = pastedData.split("");
            setOtp(updatedOtp);
            updatedOtp.forEach(function (_, i) {
                var _a;
                (_a = inputRefs.current[i]) === null || _a === void 0 ? void 0 : _a.focus();
            });
        }
    };
    var verificationHandler = function () { return __awaiter(void 0, void 0, void 0, function () {
        var code, resp, email, password, res, err_1;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    code = otp.join("");
                    if (code.length !== 4) {
                        setInvalidError(true);
                        return [2 /*return*/];
                    }
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 4, , 5]);
                    return [4 /*yield*/, activation({
                            activation_token: token,
                            activation_code: code,
                        }).unwrap()];
                case 2:
                    resp = _b.sent();
                    console.log("activation response", resp);
                    email = emailRef.current;
                    password = passwordRef.current;
                    if (!email || !password) {
                        react_hot_toast_1.toast.error("Missing credentials. Please sign in.");
                        setRoute("Login");
                        return [2 /*return*/];
                    }
                    return [4 /*yield*/, login({ email: email, password: password }).unwrap()];
                case 3:
                    res = _b.sent();
                    localStorage.setItem("token", res.accessToken);
                    // cleanup
                    emailRef.current = "";
                    passwordRef.current = "";
                    return [3 /*break*/, 5];
                case 4:
                    err_1 = _b.sent();
                    if ((_a = err_1 === null || err_1 === void 0 ? void 0 : err_1.data) === null || _a === void 0 ? void 0 : _a.message) {
                        // toast.error(err.data.message);
                        // setInvalidError(true);
                    }
                    else {
                        console.error("An error occurred during verification:", err_1);
                        // toast.error("Verification failed. Please try again.");
                    }
                    return [3 /*break*/, 5];
                case 5: return [2 /*return*/];
            }
        });
    }); };
    return (<div className="w-full max-w-md mx-auto mt-12 p-6 bg-white dark:bg-[#1e1e1e] shadow-xl rounded-xl">
      <h1 className="text-2xl font-bold text-center text-gray-800 dark:text-white">
        Verify Your Account
      </h1>

      <div className="mt-6 flex justify-center">
        <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
          <vsc_1.VscWorkspaceTrusted size={40} className="text-white"/>
        </div>
      </div>

      <div className="mt-8 flex justify-between gap-3 px-4">
        {otp.map(function (digit, index) { return (<input key={index} ref={function (el) { return (inputRefs.current[index] = el); }} type="text" inputMode="numeric" maxLength={1} value={digit} onChange={function (e) { return handleInputChange(index, e.target.value); }} onPaste={handlePaste} className={"w-14 h-14 text-center text-2xl font-semibold rounded-lg border-2 ".concat(invalidError
                ? "border-red-500 shake"
                : "border-gray-300 dark:border-white", " focus:border-blue-500 outline-none text-gray-900 dark:text-white bg-transparent")}/>); })}
      </div>

      <div className="mt-6 flex justify-center">
        <button onClick={verificationHandler} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition mb-10">
          Verify OTP
        </button>
      </div>

      {/* <p className="text-center text-sm mt-4 text-black dark:text-white">
          Already have an account?
          <span
            onClick={() => setRoute("Login")}
            className="text-blue-500 cursor-pointer ml-1 hover:underline"
          >
            Sign in
          </span>
        </p> */}
    </div>);
};
exports.default = Verification;
