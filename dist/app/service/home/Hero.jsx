//2nd 
"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = HomePage;
var react_1 = require("react");
var image_1 = require("next/image");
var patientApi_1 = require("@/redux/features/patients/patientApi"); // ✅ Combined API for all roles
var FeaturedCarousel_1 = require("./component/FeaturedCarousel"); // ✅ Reusable Carousel for each serviceType
// Optional dummy categories to display in homepage (can be from backend too)
var categories = [
    { img: "/icons/doctor.png", title: "Doctor" },
    { img: "/icons/ambulance.png", title: "Ambulance" },
    { img: "/icons/lab.png", title: "Diagnostics" },
    { img: "/icons/resort.png", title: "Resorts" },
    { img: "/icons/pharmacy.png", title: "Pharmacy" },
];
function HomePage() {
    var suggestionBoxRef = (0, react_1.useRef)(null);
    // ✅ Fetch all services from a single backend API
    var _a = (0, patientApi_1.useAllServicesQuery)(), data = _a.data, isError = _a.isError, error = _a.error;
    var allServices = (data === null || data === void 0 ? void 0 : data.services) || [];
    console.log("iserror on home ".concat(isError, " and error"), isError, error);
    console.log("All Services:", allServices);
    // State for search functionality
    var _b = (0, react_1.useState)(""), searchTerm = _b[0], setSearchTerm = _b[1];
    var _c = (0, react_1.useState)([]), filteredServices = _c[0], setFilteredServices = _c[1];
    var _d = (0, react_1.useState)([]), suggestions = _d[0], setSuggestions = _d[1];
    var _e = (0, react_1.useState)(false), isSearching = _e[0], setIsSearching = _e[1];
    // ✅ Close suggestion dropdown when clicking outside
    (0, react_1.useEffect)(function () {
        function handleClickOutside(event) {
            if (suggestionBoxRef.current &&
                !suggestionBoxRef.current.contains(event.target)) {
                setSuggestions([]);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return function () { return document.removeEventListener("mousedown", handleClickOutside); };
    }, []);
    // ✅ Initially show all services
    (0, react_1.useEffect)(function () {
        if (allServices.length > 0) {
            setFilteredServices(allServices);
        }
    }, [allServices]);
    // ✅ Debounced search with suggestions
    (0, react_1.useEffect)(function () {
        var delayDebounce = setTimeout(function () {
            var trimmed = searchTerm.trim().toLowerCase();
            if (trimmed) {
                var matched = allServices.filter(function (s) {
                    var _a, _b, _c, _d, _e;
                    return ((_a = s.serviceName) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(trimmed)) ||
                        ((_c = (_b = s.location) === null || _b === void 0 ? void 0 : _b.city) === null || _c === void 0 ? void 0 : _c.toLowerCase().includes(trimmed)) ||
                        ((_e = (_d = s.location) === null || _d === void 0 ? void 0 : _d.state) === null || _e === void 0 ? void 0 : _e.toLowerCase().includes(trimmed));
                });
                setFilteredServices(matched);
                setSuggestions(matched.slice(0, 5));
                setIsSearching(true);
            }
            else {
                setFilteredServices(allServices);
                setSuggestions([]);
                setIsSearching(false);
            }
        }, 200);
        return function () { return clearTimeout(delayDebounce); };
    }, [searchTerm, allServices]);
    // ✅ Handle suggestion click and update list
    var handleSuggestionClick = function (name) {
        setSearchTerm(name);
        var matched = allServices.filter(function (s) { var _a; return (_a = s.serviceName) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(name.toLowerCase()); });
        setFilteredServices(matched);
        setSuggestions([]); // close dropdown
    };
    // ✅ Group filtered services by serviceType for <FeaturedCarousel />
    var groupByType = filteredServices.reduce(function (acc, service) {
        var _a;
        var type = ((_a = service.serviceType) === null || _a === void 0 ? void 0 : _a.toLowerCase()) || "other";
        if (!acc[type])
            acc[type] = [];
        acc[type].push(service);
        return acc;
    }, {});
    return (<main className="font-sans text-gray-800 pt-20">
      {/* 🔷 Hero Section */}
      <section className="relative bg-blue-50 py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold max-w-4xl mx-auto">
          Discover & Book Trusted Services
        </h1>
        <p className="text-gray-600 mt-4 max-w-xl mx-auto">
          Doctors, Resorts, Ambulances, Labs & More — All in One Platform
        </p>

        {/* 🔍 Search Box with Auto Suggestions */}
        <div className="mt-6 max-w-md mx-auto relative" ref={suggestionBoxRef}>
          <input type="text" placeholder="Search services near you..." value={searchTerm} onChange={function (e) { return setSearchTerm(e.target.value); }} className="w-full px-5 py-3 rounded-full border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"/>

          {/* 🔽 Auto-suggestions dropdown */}
          {searchTerm && suggestions.length > 0 && (<div className="absolute left-0 right-0 bg-white border mt-2 rounded-lg shadow-lg max-h-48 overflow-auto z-10">
              {suggestions.map(function (item, index) { return (<p key={index} onClick={function () { return handleSuggestionClick(item.serviceName); }} className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-left">
                  {item.name} —{" "}
                  <span className="text-sm text-gray-500">
                    {item.serviceName}
                  </span>
                </p>); })}
            </div>)}

          {/* ❌ Clear button */}
          {searchTerm && (<button onClick={function () {
                setSearchTerm("");
                setFilteredServices(allServices);
                setSuggestions([]);
                setIsSearching(false);
            }} className="absolute top-full left-0 mt-2 text-sm text-blue-600 hover:underline">
              Clear Search
            </button>)}
        </div>
      </section>

      {/* 🔍 When Searching */}
      {isSearching ? (<section className="py-12 px-4 bg-white">
          <h2 className="text-2xl font-semibold text-center mb-6">
            Search Results
          </h2>
          {filteredServices.length === 0 ? (<p className="text-center text-gray-500">No results found.</p>) : (Object.entries(groupByType).map(function (_a, idx) {
                var type = _a[0], services = _a[1];
                return (<div key={idx} className="my-12">
                <h3 className="text-xl font-semibold capitalize mb-4 text-center">
                  {type} Services
                </h3>
                <FeaturedCarousel_1.default services={services}/>
              </div>);
            }))}
        </section>) : (<>
          {/* 🎯 Popular Categories */}
          <section className="py-12 px-4 bg-white">
            <h2 className="text-2xl font-semibold text-center mb-10">
              Popular Categories
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 max-w-6xl mx-auto">
              {categories.map(function (cat) { return (<div key={cat.title} className="flex flex-col items-center bg-gray-100 p-4 rounded-lg hover:shadow transition">
                  <image_1.default src="/assests/resort.jpg" alt={cat.title} width={60} height={60}/>
                  <p className="mt-3 font-medium">{cat.title}</p>
                </div>); })}
            </div>
          </section>

          {/* 🚀 Grouped Carousels for Each ServiceType (Doctor, Ambulance, etc.) */}
          {Object.entries(groupByType).map(function (_a, idx) {
                var type = _a[0], services = _a[1];
                return (<div key={idx} className="my-12">
              <h3 className="text-xl font-semibold capitalize mb-4 text-center">
                {type} Services
              </h3>
              <FeaturedCarousel_1.default services={services}/>
            </div>);
            })}
        </>)}
    </main>);
}
