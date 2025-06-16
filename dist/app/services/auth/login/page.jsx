"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var react_redux_1 = require("react-redux");
var react_2 = require("next-auth/react");
var authApi_1 = require("@/redux/features/auth/authApi");
var react_hot_toast_1 = require("react-hot-toast");
var CustomModel_1 = require("../../../utils/CustomModel");
var LoginForm_1 = require("./../../components/Auth/LoginForm");
var SignUpForm_1 = require("./../../components/Auth/SignUpForm");
var VerificationForm_1 = require("./../../components/Auth/VerificationForm");
var LoginPage = function () {
    var _a = (0, react_1.useState)(true), open = _a[0], setOpen = _a[1]; // Auto open on load
    var _b = (0, react_1.useState)("Login"), route = _b[0], setRoute = _b[1];
    var activeItem = (0, react_1.useState)(0)[0];
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth; }).user;
    var data = (0, react_2.useSession)().data;
    var _c = (0, authApi_1.useSocialAuthMutation)(), socialAuth = _c[0], isSuccess = _c[1].isSuccess;
    // const [logout] = useLogoutMutation();
    // const router = useRouter();
    (0, react_1.useEffect)(function () {
        var _a, _b, _c;
        if (!user && data) {
            socialAuth({
                email: (_a = data.user) === null || _a === void 0 ? void 0 : _a.email,
                name: (_b = data.user) === null || _b === void 0 ? void 0 : _b.name,
                avatar: (_c = data.user) === null || _c === void 0 ? void 0 : _c.image,
            });
        }
        if (isSuccess) {
            react_hot_toast_1.default.success("Login Successful!");
        }
    }, [user, data, isSuccess, socialAuth]);
    return (<div className="w-full h-screen flex justify-center items-center bg-gray-100">

      {/* Auth Modals */}
      {route === "Login" && open && (<CustomModel_1.default open={open} setOpen={setOpen} setRoute={setRoute} activeItem={activeItem} component={LoginForm_1.default}/>)}
      {route === "Sign-up" && open && (<CustomModel_1.default open={open} setOpen={setOpen} setRoute={setRoute} activeItem={activeItem} component={SignUpForm_1.default}/>)}
      {route === "Verification" && open && (<CustomModel_1.default open={open} setOpen={setOpen} setRoute={setRoute} activeItem={activeItem} component={VerificationForm_1.default}/>)}
    </div>);
};
exports.default = LoginPage;
