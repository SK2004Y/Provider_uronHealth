"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ServiceDetailPage;
var navigation_1 = require("next/navigation");
var patientApi_1 = require("@/redux/features/patients/patientApi");
var image_1 = require("next/image");
var react_1 = require("react");
function ServiceDetailPage() {
    var serviceId = (0, navigation_1.useParams)().serviceId;
    var id = serviceId;
    var router = (0, navigation_1.useRouter)();
    var _a = (0, patientApi_1.useDoctorByIdQuery)(id), data = _a.data, isLoading = _a.isLoading;
    var _b = (0, react_1.useState)(null), userCoords = _b[0], setUserCoords = _b[1];
    var _c = (0, react_1.useState)(null), distance = _c[0], setDistance = _c[1];
    var service = data === null || data === void 0 ? void 0 : data.service;
    (0, react_1.useEffect)(function () {
        if (typeof window !== "undefined" && navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(function (pos) {
                var _a = pos.coords, latitude = _a.latitude, longitude = _a.longitude;
                setUserCoords([longitude, latitude]); // [lng, lat]
            }, function (err) { return console.error("Location fetch failed", err); });
        }
    }, []);
    (0, react_1.useEffect)(function () {
        var _a;
        if (userCoords && ((_a = service === null || service === void 0 ? void 0 : service.location) === null || _a === void 0 ? void 0 : _a.coordinates)) {
            var dist = calculateDistance(userCoords[1], userCoords[0], service.location.coordinates[1], service.location.coordinates[0]);
            setDistance("".concat(dist.toFixed(2), " km"));
        }
    }, [userCoords, service]);
    if (isLoading || !service)
        return <p className="text-center">Loading...</p>;
    var image = service.image, serviceName = service.serviceName, fee = service.fee, estimatedPrice = service.estimatedPrice, description = service.description;
    var percentageOff = estimatedPrice && fee && estimatedPrice > fee
        ? Math.round(((estimatedPrice - fee) / estimatedPrice) * 100)
        : 0;
    return (<div className="max-w-3xl mx-auto p-6 space-y-6 container">
      <image_1.default src={image} alt={serviceName} width={800} height={300} className="w-full h-64 object-cover rounded-md"/>

      <h1 className="text-3xl font-bold">{serviceName}</h1>

      <div className="flex items-center gap-4 mt-2">
        <p className="text-2xl font-bold text-green-600">₹{fee === null || fee === void 0 ? void 0 : fee.toLocaleString()}</p>
        {estimatedPrice !== fee && (<p className="text-lg text-gray-500 line-through">
            ₹{estimatedPrice === null || estimatedPrice === void 0 ? void 0 : estimatedPrice.toLocaleString()}
          </p>)}
        {percentageOff > 0 && (<span className="text-sm bg-red-100 text-red-600 px-2 py-1 rounded-full">
            Save ₹{(estimatedPrice - fee).toLocaleString()} ({percentageOff}% OFF)
          </span>)}
      </div>

      {distance && (<p className="text-sm text-blue-600 mt-1">
          📍 Approx. distance from you: <strong>{distance}</strong>
        </p>)}

      <p className="text-gray-700 mt-4">{description}</p>

      <div className="flex gap-4 mt-6">
        <button onClick={function () { return router.push("/AllServices/Patient/book/".concat(id)); }} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
          Book Service
        </button>
      </div>
    </div>);
}
// Haversine Distance Formula (Earth radius = 6371 km)
function calculateDistance(lat1, lon1, lat2, lon2) {
    var toRad = function (value) { return (value * Math.PI) / 180; };
    var R = 6371;
    var dLat = toRad(lat2 - lat1);
    var dLon = toRad(lon2 - lon1);
    var a = Math.pow(Math.sin(dLat / 2), 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.pow(Math.sin(dLon / 2), 2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}
