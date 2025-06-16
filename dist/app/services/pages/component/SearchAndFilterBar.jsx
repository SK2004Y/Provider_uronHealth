// components/SearchAndFilterBar.tsx
"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = SearchAndFilterBar;
var react_1 = require("react");
var fa_1 = require("react-icons/fa");
function SearchAndFilterBar(_a) {
    var onSearch = _a.onSearch, specialties = _a.specialties, locations = _a.locations;
    // Controlled state for inputs
    var _b = (0, react_1.useState)(""), query = _b[0], setQuery = _b[1];
    var _c = (0, react_1.useState)(""), specialty = _c[0], setSpecialty = _c[1];
    var _d = (0, react_1.useState)(""), location = _d[0], setLocation = _d[1];
    var _e = (0, react_1.useState)(), latitude = _e[0], setLatitude = _e[1];
    var _f = (0, react_1.useState)(), longitude = _f[0], setLongitude = _f[1];
    var _g = (0, react_1.useState)(false), showMobileForm = _g[0], setShowMobileForm = _g[1];
    var formRef = (0, react_1.useRef)(null);
    /**
     * Attempt geolocation capture; update state and notify user
     */
    var handleUseMyLocation = function () {
        if (!navigator.geolocation) {
            alert("Geolocation not supported by your browser.");
            return;
        }
        navigator.geolocation.getCurrentPosition(function (_a) {
            var coords = _a.coords;
            setLatitude(coords.latitude);
            setLongitude(coords.longitude);
            alert("Location: (".concat(coords.latitude.toFixed(4), ", ").concat(coords.longitude.toFixed(4), ")"));
        }, function (err) {
            console.error(err);
            alert("Unable to retrieve location.");
        });
    };
    // Debounced values to avoid excessive API calls
    var _h = (0, react_1.useState)(query), debouncedQuery = _h[0], setDebouncedQuery = _h[1];
    (0, react_1.useEffect)(function () {
        var handler = setTimeout(function () {
            setDebouncedQuery(query);
        }, 500); // 500ms delay
        return function () { return clearTimeout(handler); }; // cancel if input changes again
    }, [query]);
    (0, react_1.useEffect)(function () {
        onSearch({
            query: debouncedQuery,
            specialty: specialty,
            location: location,
            latitude: latitude,
            longitude: longitude,
        });
    }, [debouncedQuery, specialty, location, latitude, longitude]);
    /**
     * Handle form submission and propagate search criteria
     */
    var handleSubmit = function (e) {
        e.preventDefault();
        onSearch({ query: query, specialty: specialty, location: location, latitude: latitude, longitude: longitude });
    };
    /**
     * Close mobile form when clicking outside of it
     */
    (0, react_1.useEffect)(function () {
        if (!showMobileForm)
            return;
        var handleClickOutside = function (e) {
            if (formRef.current && !formRef.current.contains(e.target)) {
                setShowMobileForm(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return function () { return document.removeEventListener("mousedown", handleClickOutside); };
    }, [showMobileForm]);
    return (<>
      {/* Mobile action buttons: search, filter, voice */}
      <div className="md:hidden fixed bottom-4 right-4 flex space-x-3 z-50">
        {/* Toggle form */}
        <button onClick={function () { return setShowMobileForm(function (p) { return !p; }); }} className="bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition" aria-label="Toggle Search">
          <fa_1.FaSearch />
        </button>

        {/* Toggle filters (same form shows both) */}
        <button onClick={function () { return setShowMobileForm(function (p) { return !p; }); }} className="bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition" aria-label="Toggle Filters">
          <fa_1.FaFilter />
        </button>

        {/* Voice search placeholder: integrate Web Speech API here */}
        <button onClick={function () { return console.log("Voice search not implemented"); }} className="bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition" aria-label="Voice Search">
          <fa_1.FaMicrophone />
        </button>
      </div>

      {/* Main form: always visible on md+; slide in on mobile */}
      <form ref={formRef} onSubmit={handleSubmit} className={"\n          bg-white p-6 rounded-2xl shadow-md\n          transition-transform duration-300\n          max-w-4xl mx-auto mb-8\n          flex flex-col md:flex-row items-center gap-4\n          ".concat(showMobileForm
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-full opacity-0 pointer-events-none", "\n          md:translate-y-0 md:opacity-100 md:pointer-events-auto\n        ")} style={{
            position: showMobileForm && window.innerWidth < 768 ? "fixed" : "static",
            top: showMobileForm && window.innerWidth < 768 ? "1rem" : undefined,
            left: showMobileForm && window.innerWidth < 768 ? "50%" : undefined,
            transform: showMobileForm && window.innerWidth < 768
                ? "translateX(-50%)"
                : undefined,
            width: showMobileForm && window.innerWidth < 768 ? "90%" : undefined,
            zIndex: showMobileForm && window.innerWidth < 768 ? "50" : undefined,
        }}>
        {/* Text search input */}
        <div className="relative flex-1 w-full md:w-auto">
          <fa_1.FaSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"/>
          <input type="text" placeholder="Search doctors, services..." value={query} onChange={function (e) { return setQuery(e.target.value); }} className="w-full md:w-[250px] pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
        </div>

        {/* Specialty dropdown */}
        <select value={specialty} onChange={function (e) { return setSpecialty(e.target.value); }} className="w-full md:w-[180px] px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option value="">All Specialties</option>
          {/* {specialties.map((spec) => (
          <option key={spec} value={spec}> {spec} </option>
        ))} */}
        </select>

        {/* Location dropdown & button */}
        <div className="relative flex-1 w-full md:w-auto">
          <select value={location} onChange={function (e) { return setLocation(e.target.value); }} className="w-full md:w-[180px] px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option value="">All Locations</option>
            {/* {locations.map((loc) => (
          <option key={loc} value={loc}> {loc} </option>
        ))} */}
          </select>
          <button type="button" onClick={handleUseMyLocation} className="absolute top-2 right-2 text-gray-500 hover:text-indigo-600 transition" aria-label="Use My Location">
            <fa_1.FaMapMarkerAlt />
          </button>
        </div>

        {/* Submit button */}
        <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition flex-shrink-0">
          Search
        </button>
      </form>
    </>);
}
