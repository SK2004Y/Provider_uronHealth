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
Object.defineProperty(exports, "__esModule", { value: true });
var authApi_1 = require("../../../../redux/features/auth/authApi");
var Style_1 = require("../../../styles/Style");
var react_1 = require("react");
var react_hot_toast_1 = require("react-hot-toast");
var vsc_1 = require("react-icons/vsc");
var react_redux_1 = require("react-redux");
var Verification = function (_a) {
    var setRoute = _a.setRoute;
    var token = (0, react_redux_1.useSelector)(function (state) { return state.auth; }).token;
    var _b = (0, authApi_1.useActivationMutation)(), activation = _b[0], _c = _b[1], isSuccess = _c.isSuccess, error = _c.error;
    var _d = (0, react_1.useState)(false), invalidError = _d[0], setInvalidError = _d[1];
    (0, react_1.useEffect)(function () {
        if (isSuccess) {
            react_hot_toast_1.toast.success("Account activated successfully");
            setRoute("Login");
        }
        if (error) {
            if ("data" in error) {
                var errorData = error;
                react_hot_toast_1.toast.error(errorData.data.message);
                setInvalidError(true);
            }
            else {
                console.log("An error occured:", error);
            }
        }
    }, [isSuccess, error, setRoute]);
    var inputRefs = [
        (0, react_1.useRef)(null),
        (0, react_1.useRef)(null),
        (0, react_1.useRef)(null),
        (0, react_1.useRef)(null),
    ];
    var _e = (0, react_1.useState)({
        0: "",
        1: "",
        2: "",
        3: "",
    }), verifyNumber = _e[0], setVerifyNumber = _e[1];
    var verificationHandler = function () { return __awaiter(void 0, void 0, void 0, function () {
        var verificationNumber, res;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    verificationNumber = Object.values(verifyNumber).join("");
                    if (verificationNumber.length !== 4) {
                        setInvalidError(true);
                        return [2 /*return*/];
                    }
                    return [4 /*yield*/, activation({
                            activation_token: token,
                            activation_code: verificationNumber,
                        })];
                case 1:
                    res = _a.sent();
                    console.log("activation error is ", res);
                    return [2 /*return*/];
            }
        });
    }); };
    var handleInputChange = function (index, value) {
        var _a;
        var _b, _c;
        setInvalidError(false);
        var newVerifyNumber = __assign(__assign({}, verifyNumber), (_a = {}, _a[index] = value, _a));
        setVerifyNumber(newVerifyNumber);
        if (value === "" && index > 0) {
            (_b = inputRefs[index - 1].current) === null || _b === void 0 ? void 0 : _b.focus();
        }
        else if (value.length === 1 && index < 3) {
            (_c = inputRefs[index + 1].current) === null || _c === void 0 ? void 0 : _c.focus();
        }
    };
    return (<div>
      <h1 className={"".concat(Style_1.styles.title)}>Verify Your Account</h1>
      <br />
      <div className="w-full flex items-center justify-center mt-2">
        <div className="w-[80px] rounded-full bg-[#4970f2] flex items-center justify-center">
          <vsc_1.VscWorkspaceTrusted size={40}/>
        </div>
      </div>
      <br />
      <br />
      <div className="1100px:w-[70%] m-auto flex items-center justify-around">
        {Object.keys(verifyNumber).map(function (key, index) { return (<input type="number" key={key} ref={inputRefs[index]} className={"w-[65px] h-[65px] bg-transparent border-[3px] rounded-[10px] flex items-center text-black dark:text-white justify-center text-[18px] font-Poppins outline-none text-center ".concat(invalidError
                ? "shake border-red-500"
                : "dark:border-white border-[#0000004a]")} placeholder="" maxLength={1} value={verifyNumber[key]} onChange={function (e) { return handleInputChange(index, e.target.value); }}/>); })}
      </div>

      <br />
      <br />
      <div className="w-full flex justify-center">
        <button className={"".concat(Style_1.styles.button)} onClick={verificationHandler}>
          Verify OTP
        </button>
      </div>
      <br />
      <h5 className="text-center pt-4 font-Poppins text-[14px] text-black dark:text-white">
        Go back to sign in?{" "}
        <span className="text-[#2190ff] pl-1 cursor-pointer" onClick={function () { return setRoute("Login"); }}>
          Sign in
        </span>
      </h5>
    </div>);
};
exports.default = Verification;
