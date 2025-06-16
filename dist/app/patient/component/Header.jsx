// remove dark mode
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
var PatientNav_1 = require("../../utils/PatientNav");
var react_redux_1 = require("react-redux");
var image_1 = require("next/image");
var react_2 = require("next-auth/react");
var authApi_1 = require("@/redux/features/auth/authApi");
var react_hot_toast_1 = require("react-hot-toast");
var navigation_1 = require("next/navigation");
var page_1 = require("./register/page"); // assuming this is your Login component
// type Props = {};
var Header = function () {
    var _a = (0, react_1.useState)(false), isScrolled = _a[0], setIsScrolled = _a[1];
    var _b = (0, react_1.useState)(false), open = _b[0], setOpen = _b[1];
    var _c = (0, react_1.useState)(false), openSidebar = _c[0], setOpenSidebar = _c[1];
    var _d = (0, react_1.useState)(false), showDropdown = _d[0], setShowDropdown = _d[1];
    // const dispatch = useDispatch();
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth; }).user;
    var data = (0, react_2.useSession)().data;
    var _e = (0, authApi_1.useSocialAuthMutation)(), socialAuth = _e[0], isSuccess = _e[1].isSuccess;
    var logout = (0, authApi_1.useLogoutMutation)()[0];
    var router = (0, navigation_1.useRouter)();
    console.log("userlogin data header register", user);
    // Social login effect
    (0, react_1.useEffect)(function () {
        var _a, _b, _c;
        if (!user && data) {
            socialAuth({
                email: (_a = data === null || data === void 0 ? void 0 : data.user) === null || _a === void 0 ? void 0 : _a.email,
                name: (_b = data === null || data === void 0 ? void 0 : data.user) === null || _b === void 0 ? void 0 : _b.name,
                avatar: (_c = data.user) === null || _c === void 0 ? void 0 : _c.image,
            });
        }
        if (isSuccess) {
            react_hot_toast_1.default.success("Login Successfully");
        }
    }, [data, isSuccess, socialAuth, user]);
    // Sticky header on scroll
    (0, react_1.useEffect)(function () {
        var handleScroll = function () {
            setIsScrolled(window.scrollY > 80);
        };
        window.addEventListener("scroll", handleScroll);
        return function () { return window.removeEventListener("scroll", handleScroll); };
    }, []);
    // Close dropdown when clicking outside
    (0, react_1.useEffect)(function () {
        var handleClickOutside = function (e) {
            var target = e.target;
            if (!target.closest(".dropdown-avatar")) {
                setShowDropdown(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return function () { return document.removeEventListener("click", handleClickOutside); };
    }, []);
    var handleLogout = function () { return __awaiter(void 0, void 0, void 0, function () {
        var err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, logout().unwrap()];
                case 1:
                    _a.sent();
                    router.push("/");
                    return [3 /*break*/, 3];
                case 2:
                    err_1 = _a.sent();
                    console.error("Failed to logout:", err_1);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    }); };
    // Close mobile sidebar when clicking overlay
    var handleCloseSidebar = function (e) {
        if (e.target.id === "screen") {
            setOpenSidebar(false);
        }
    };
    return (<>
      <div className="fixed top-0 left-0 w-full z-50 bg-blue-50 shadow-sm border-b h-[80px]">
        <div className="container mx-auto px-4 h-full">
          <div className={"flex justify-between items-center h-full transition-all duration-300 ".concat(isScrolled ? "shadow-sm" : "")}>
            <link_1.default href="/" className="text-[25px] font-Poppins font-[500] text-black">
              UronHealth
            </link_1.default>

            <div className="flex items-center space-x-4">
              <PatientNav_1.default activeItem={0} isMobile={false}/>

              {/* Mobile menu toggle */}
              <div className="800px:hidden sm:hidden md:hidden lg:hidden block ">
                <hi_1.HiOutlineMenuAlt3 size={25} className="cursor-pointer text-black" onClick={function () { return setOpenSidebar(true); }}/>
              </div>

              {/* User avatar or login icon */}
              {user ? (<div className="relative dropdown-avatar flex items-center space-x-2">
                  <image_1.default src={user.avatar || "/assests/avatar.png"} alt="User Avatar" className="w-[30px] h-[30px] rounded-full cursor-pointer" onClick={function () { return setShowDropdown(function (prev) { return !prev; }); }}/>
                  <span className="text-gray-700 hidden sm:block md:block lg:block">{user.name}</span>

                  {showDropdown && (<div className="absolute  mt-2 w-44 bg-white rounded-md shadow-lg border z-50 text-black top-7 right-4 ">
                      <link_1.default href="/profile" className="px-4 py-2 hover:bg-gray-100 block">
                        Profile
                      </link_1.default>
                      <button onClick={handleLogout} className="text-left w-full px-4 py-2 hover:bg-gray-100 cursor-pointer">
                        Logout
                      </button>
                    </div>)}
                </div>) : (<hi_1.HiOutlineUserCircle size={25} className="cursor-pointer text-black " onClick={function () { return setOpen(true); }}/>)}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sidebar */}
      {openSidebar && (<div className="fixed w-full h-screen top-0 left-0 z-[99999]  bg-opacity-50" id="screen" onClick={handleCloseSidebar}>
          <div className="w-[70%] fixed z-[100000] h-screen bg-white top-0 right-0 text-black">
            <PatientNav_1.default activeItem={0} isMobile={true}/>
          </div>
        </div>)}

      {/* Render LoginPage when `open` is true */}
      {open && <page_1.default />}
    </>);
};
exports.default = Header;
