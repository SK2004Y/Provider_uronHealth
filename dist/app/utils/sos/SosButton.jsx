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
exports.default = SoSButton;
exports.calculateDistance = calculateDistance;
var react_1 = require("react");
var button_1 = require("@/components/ui/button");
var patientApi_1 = require("@/redux/features/patients/patientApi");
var react_redux_1 = require("react-redux");
function SoSButton() {
    var _this = this;
    var _a = (0, react_1.useState)(false), confirmOpen = _a[0], setConfirmOpen = _a[1];
    var _b = (0, react_1.useState)(5), countdown = _b[0], setCountdown = _b[1];
    var _c = (0, react_1.useState)(false), isSending = _c[0], setIsSending = _c[1];
    var countdownRef = (0, react_1.useRef)(null);
    var audioRef = (0, react_1.useRef)(null);
    // Redux hook for SOS mutation
    var sosPatient = (0, patientApi_1.useSosPatientMutation)()[0];
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    var userId = user === null || user === void 0 ? void 0 : user._id;
    // ▶ Step 1: When user clicks SOS, play alarm + vibrate + open confirm dialog
    var handleOpenConfirm = function () {
        // Initialize & loop audio
        if (!audioRef.current) {
            audioRef.current = new Audio("/sounds/alarm.mp3");
            audioRef.current.loop = true;
        }
        audioRef.current.play().catch(function () {
            console.warn("Audio playback failed (maybe blocked by browser)");
        });
        // Vibrate pattern if supported
        if ("vibrate" in navigator) {
            navigator.vibrate([300, 200, 300]);
        }
        setConfirmOpen(true);
    };
    // ▶ Step 2: Countdown effect
    (0, react_1.useEffect)(function () {
        if (!confirmOpen || isSending)
            return;
        if (countdown <= 0) {
            sendSOS();
            return;
        }
        countdownRef.current = setTimeout(function () { return setCountdown(function (c) { return c - 1; }); }, 1000);
        return function () {
            if (countdownRef.current)
                clearTimeout(countdownRef.current);
        };
    }, [countdown, confirmOpen, isSending]);
    // ▶ Step 3: Actually send the SOS
    var sendSOS = function () {
        setIsSending(true);
        if (!navigator.geolocation) {
            alert("Geolocation not supported by this browser.");
            resetAll();
            return;
        }
        navigator.geolocation.getCurrentPosition(function (pos) { return __awaiter(_this, void 0, void 0, function () {
            var _a, latitude, longitude, err_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = pos.coords, latitude = _a.latitude, longitude = _a.longitude;
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, 4, 5]);
                        // Call your RTK Query mutation
                        return [4 /*yield*/, sosPatient({ userId: userId, latitude: latitude, longitude: longitude }).unwrap()];
                    case 2:
                        // Call your RTK Query mutation
                        _b.sent();
                        alert("🚑 Emergency alert sent!");
                        return [3 /*break*/, 5];
                    case 3:
                        err_1 = _b.sent();
                        console.error("SOS send error:", err_1);
                        alert("❌ Error sending alert.");
                        return [3 /*break*/, 5];
                    case 4:
                        resetAll();
                        return [7 /*endfinally*/];
                    case 5: return [2 /*return*/];
                }
            });
        }); }, function (error) {
            // ▶ Handle permission denied / position unavailable
            if (error.code === error.PERMISSION_DENIED) {
                if (confirm("Location access is required to send SOS. Please enable location in your browser settings.")) {
                    // Attempt again
                    sendSOS();
                }
            }
            else {
                alert("❌ Could not get your location. Try again.");
            }
            resetAll();
        }, { timeout: 10000 });
    };
    // ▶ Step 4: Cleanup everything
    var resetAll = function () {
        setConfirmOpen(false);
        setCountdown(5);
        setIsSending(false);
        if (countdownRef.current)
            clearTimeout(countdownRef.current);
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
        if ("vibrate" in navigator)
            navigator.vibrate(0);
    };
    return (<>
      <button_1.Button className="bg-red-600 text-white hover:bg-red-700 px-4 py-2 rounded-full" onClick={handleOpenConfirm}>
        🆘 SOS
      </button_1.Button>

      {confirmOpen && (<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-[90%] max-w-sm">
            <h2 className="text-2xl font-bold text-red-600 mb-4">
              Emergency Alert
            </h2>
            <p className="text-gray-700 mb-4">
              Sending SOS in{" "}
              <span className="font-mono text-lg">{countdown}</span> seconds...
            </p>
            <div className="flex justify-end space-x-3">
              <button_1.Button onClick={resetAll} className="bg-gray-200 text-gray-800 hover:bg-gray-300">
                Cancel
              </button_1.Button>
              <button_1.Button onClick={sendSOS} className="bg-red-600 text-white hover:bg-red-700" disabled={isSending}>
                {isSending ? "Sending..." : "Send Now"}
              </button_1.Button>
            </div>
          </div>
        </div>)}
    </>);
}
function calculateDistance(lat1, lon1, lat2, lon2) {
    var R = 6371; // Earth's radius in km
    var dLat = toRad(lat2 - lat1);
    var dLon = toRad(lon2 - lon1);
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) *
            Math.cos(toRad(lat2)) *
            Math.sin(dLon / 2) *
            Math.sin(dLon / 2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}
function toRad(value) {
    return (value * Math.PI) / 180;
}
