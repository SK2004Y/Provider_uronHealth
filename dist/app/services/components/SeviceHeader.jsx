// //remove dark mode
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
var link_1 = require("next/link");
var react_1 = require("react");
var hi_1 = require("react-icons/hi");
var SerNavItems_1 = require("../../utils/SerNavItems");
var CustomModel_1 = require("../../utils/CustomModel");
var LoginForm_1 = require("./Auth/LoginForm");
var SignUpForm_1 = require("./Auth/SignUpForm");
var VerificationForm_1 = require("./Auth/VerificationForm");
var react_redux_1 = require("react-redux");
var image_1 = require("next/image");
var react_2 = require("next-auth/react");
var authApi_1 = require("@/redux/features/auth/authApi");
var react_hot_toast_1 = require("react-hot-toast");
var authApi_2 = require("@/redux/features/auth/authApi");
var navigation_1 = require("next/navigation");
var onboardingSlice_1 = require("@/redux/features/onboarding/onboardingSlice");
var authSlice_1 = require("@/redux/features/auth/authSlice");
var store_1 = require("@/redux/store");
var Header = function (_a) {
    var open = _a.open, setOpen = _a.setOpen, activeItem = _a.activeItem, route = _a.route, setRoute = _a.setRoute;
    var setActive = (0, react_1.useState)(false)[0];
    var _b = (0, react_1.useState)(false), openSidebar = _b[0], setOpenSidebar = _b[1];
    var dispatch = (0, react_redux_1.useDispatch)();
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth; }).user;
    var data = (0, react_2.useSession)().data;
    var _c = (0, authApi_1.useSocialAuthMutation)(), socialAuth = _c[0], isSuccess = _c[1].isSuccess;
    var _d = (0, react_1.useState)(false), showDropdown = _d[0], setShowDropdown = _d[1];
    var logout = (0, authApi_2.useLogoutMutation)()[0];
    var router = (0, navigation_1.useRouter)();
    console.log("user register data serviceheader ", user);
    var handleLogout = function () { return __awaiter(void 0, void 0, void 0, function () {
        var res, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, 3, 4]);
                    return [4 /*yield*/, logout().unwrap()];
                case 1:
                    res = _a.sent();
                    console.log("response logout", res);
                    dispatch((0, onboardingSlice_1.resetOnboarding)()); //onboarding reset after logout
                    dispatch((0, authSlice_1.resetAuth)());
                    localStorage.removeItem("token");
                    // Optionally redirect or show a message after logout
                    router.push("/services");
                    return [3 /*break*/, 4];
                case 2:
                    err_1 = _a.sent();
                    console.error("Failed to logout:", err_1);
                    return [3 /*break*/, 4];
                case 3:
                    // ✅ Always run these cleanup steps
                    // ✅ Purge redux-persist storage
                    store_1.persistor.purge().then(function () {
                        console.log("Redux state purged.");
                        router.push("/");
                    });
                    localStorage.removeItem("token"); // or whatever token key you're using
                    sessionStorage.clear(); // optional
                    // Optional: reset Redux store
                    // dispatch(resetAuth()); // if you have such a slice action
                    router.push("/services"); // or login page
                    return [7 /*endfinally*/];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    (0, react_1.useEffect)(function () {
        var _a, _b, _c;
        if (!user && data) {
            socialAuth({
                emal: (_a = data === null || data === void 0 ? void 0 : data.user) === null || _a === void 0 ? void 0 : _a.email,
                name: (_b = data === null || data === void 0 ? void 0 : data.user) === null || _b === void 0 ? void 0 : _b.name,
                avatar: (_c = data.user) === null || _c === void 0 ? void 0 : _c.image,
            });
        }
        if (isSuccess) {
            react_hot_toast_1.default.success("Login Successfully");
        }
    }, [data, isSuccess, socialAuth, user]);
    // const [showDropdown, setShowDropdown] = useState(false);
    var _e = (0, react_1.useState)(false), isScrolled = _e[0], setIsScrolled = _e[1];
    (0, react_1.useEffect)(function () {
        var handleScroll = function () {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener("scroll", handleScroll);
        return function () { return window.removeEventListener("scroll", handleScroll); };
    }, []);
    //handle close after login pop
    (0, react_1.useEffect)(function () {
        var handleClickOutside = function (e) {
            if (!e.target.closest(".dropdown-avatar")) {
                setShowDropdown(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return function () { return document.removeEventListener("click", handleClickOutside); };
    }, []);
    (0, react_1.useEffect)(function () {
        var handleScroll = function () {
            setActive(window.scrollY > 80);
        };
        window.addEventListener("scroll", handleScroll);
        return function () { return window.removeEventListener("scroll", handleScroll); };
    }, []);
    var handleClose = function (e) {
        if (e.target.id === "screen") {
            setOpenSidebar(false);
        }
    };
    return (<div className="fixed top-0 left-0 w-full z-50 bg-blue-50 shadow-sm border-b h-[80px]">
        <div className="w-full relative container mx-auto px-4 h-full">
          <div className={"flex justify-between items-center h-full transition-all duration-300 ".concat(isScrolled ? "shadow-sm" : "")}>
            <div className="w-[95%] 800px:w-[92%] m-auto py-2 h-full">
              <div className="w-full h-[80px] flex items-center justify-between p-3">
                <div>
                  <link_1.default href="/" className="text-[25px] font-Poppins font-[500] text-black ">
                    UronHealth
                  </link_1.default>
                </div>
                <div className="flex items-center text-black">
                  <SerNavItems_1.default activeItem={0} isMobile={false}/>

                  {/* if user don't login then shows after login hidden */}
                  {user ? (<link_1.default href="/services/selling/register">
                      <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-xl shadow-md transition duration-300 mr-4 hidden">
                        Start Selling
                      </button>
                    </link_1.default>) : (<link_1.default href="/services/selling/register">
                      <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-xl shadow-md transition duration-300 mr-4">
                        Start Selling
                      </button>
                    </link_1.default>)}

                  {/* //   only for mobile for responsiveness*/}
                  {/* <div className="800px:hidden block md:hidden sm:hidden lg:hidden">
          <HiOutlineMenuAlt3
            size={25}
            className="cursor-pointer  text-black "
            onClick={() => setOpenSidebar(true)}
          />
        </div> */}
                  {user ? (<div className="relative dropdown-avatar">
                      <image_1.default src={user.avatar ? user.avatar : "/assests/avatar.png"} alt="User Avatar" className="w-[30px] h-[30px] rounded-full cursor-pointer" onClick={function () { return setShowDropdown(function (prev) { return !prev; }); }} // Toggle on click
        />

                      {showDropdown && (<div className="absolute right-0 mt-2 w-44 bg-white rounded-md shadow-lg border z-50 text-black">
                          <link_1.default href="/services/dashboard" className="px-4 py-2 hover:bg-gray-100 block">
                            Dashboard
                          </link_1.default>
                          <link_1.default href="/profile" className="px-4 py-2 hover:bg-gray-100 block">
                            Profile
                          </link_1.default>
                          <link_1.default href="/settings" className="px-4 py-2 hover:bg-gray-100 block">
                            Settings
                          </link_1.default>
                          <button onClick={handleLogout} className="text-left w-full px-4 py-2 hover:bg-gray-100 cursor-pointer">
                            Logout
                          </button>
                        </div>)}
                    </div>) : (<>
                      <hi_1.HiOutlineUserCircle size={25} className="hidden  cursor-pointer text-black" onClick={function () { return setOpen(true); }}/>

                      <link_1.default href="">
                        <button className="bg-white text-blue-600 border border-blue-600 hover:bg-blue-50 font-semibold py-2 px-4 rounded-xl shadow-sm transition duration-300 mr-2" onClick={function () { return setOpen(true); }}>
                          Login
                        </button>
                      </link_1.default>
                    </>)}

                  <div className="800px:hidden block md:hidden sm:hidden lg:hidden">
                    <hi_1.HiOutlineMenuAlt3 size={25} className="cursor-pointer  text-black " onClick={function () { return setOpenSidebar(true); }}/>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* mobile sidebar */}
          {openSidebar && (<div className="fixed w-full h-screen top-0 left-0 z-[99999]  bg-opacity-50" // MOD: removed dark:bg-[unset]
         onClick={handleClose} id="screen">
              <div className="w-[70%] fixed z-[999999999] h-screen bg-white top-0 right-0  text-black">
                {" "}
                {/* MOD: removed dark:bg-slate-900 */}
                <SerNavItems_1.default activeItem={0} isMobile={true}/>
                <hi_1.HiOutlineUserCircle size={25} className="cursor-pointer ml-5 my-2 text-black" // MOD: removed dark:text-white
         onClick={function () { return setOpen(true); }}/>
                <br />
                <br />
                <p className="text-[16px] px-2 pl-5 text-black">
                  {" "}
                  {/* MOD: removed dark:text-white */}
                  Copyright &copy; 2025 UronHealth
                </p>
              </div>
            </div>)}

          {/* auth modals */}
          {route === "Login" && open && (<CustomModel_1.default open={open} setOpen={setOpen} setRoute={setRoute} activeItem={activeItem} component={LoginForm_1.default}/>)}
          {route === "Sign-up" && open && (<CustomModel_1.default open={open} setOpen={setOpen} setRoute={setRoute} activeItem={activeItem} component={SignUpForm_1.default}/>)}
          {route === "Verification" && open && (<CustomModel_1.default open={open} setOpen={setOpen} setRoute={setRoute} activeItem={activeItem} component={VerificationForm_1.default}/>)}
        </div>
      </div>);
};
exports.default = Header;
