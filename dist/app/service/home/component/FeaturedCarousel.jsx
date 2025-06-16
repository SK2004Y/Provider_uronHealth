"use client";
"use strict";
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
exports.default = FeaturedCarousel;
var react_1 = require("react");
var image_1 = require("next/image");
function FeaturedCarousel(_a) {
    var services = _a.services;
    var scrollRef = (0, react_1.useRef)(null);
    var _b = (0, react_1.useState)(0), activePage = _b[0], setActivePage = _b[1];
    // Show 3 services per page on desktop, 1 on mobile
    var SERVICES_PER_VIEW_DESKTOP = 3;
    var SERVICES_PER_VIEW_MOBILE = 1;
    // Track window width to decide SERVICES_PER_VIEW dynamically
    var _c = (0, react_1.useState)(SERVICES_PER_VIEW_MOBILE), servicesPerView = _c[0], setServicesPerView = _c[1];
    (0, react_1.useEffect)(function () {
        var handleResize = function () {
            if (window.innerWidth >= 768) {
                // md breakpoint and above, 3 cards
                setServicesPerView(SERVICES_PER_VIEW_DESKTOP);
            }
            else {
                // below md, 1 card
                setServicesPerView(SERVICES_PER_VIEW_MOBILE);
            }
        };
        handleResize(); // initialize
        window.addEventListener("resize", handleResize);
        return function () { return window.removeEventListener("resize", handleResize); };
    }, []);
    var totalPages = Math.ceil(services.length / servicesPerView);
    var scrollToPage = function (page) {
        if (!scrollRef.current)
            return;
        var container = scrollRef.current;
        // Scroll by container width * page
        var scrollAmount = container.offsetWidth * page;
        container.scrollTo({ left: scrollAmount, behavior: "smooth" });
        setActivePage(page);
    };
    // Sync scroll position to page index
    (0, react_1.useEffect)(function () {
        var handleScroll = function () {
            if (!scrollRef.current)
                return;
            var container = scrollRef.current;
            var newPage = Math.round(container.scrollLeft / container.offsetWidth);
            setActivePage(newPage);
        };
        var container = scrollRef.current;
        container === null || container === void 0 ? void 0 : container.addEventListener("scroll", handleScroll);
        return function () { return container === null || container === void 0 ? void 0 : container.removeEventListener("scroll", handleScroll); };
    }, []);
    // Auto scroll every 5s
    (0, react_1.useEffect)(function () {
        var interval = setInterval(function () {
            scrollToPage((activePage + 1) % totalPages);
        }, 5000);
        return function () { return clearInterval(interval); };
    }, [activePage, totalPages]);
    return (<section className="py-12 px-4 bg-gray-50">
      {/* <h2 className="text-2xl font-semibold text-center mb-8">
          Featured Services
        </h2> */}

      <div className="relative max-w-6xl mx-auto">
        {/* Scroll container */}
        <div ref={scrollRef} className="flex overflow-x-auto sm:overflow-x-hidden  md:overflow-x-hidden lg:overflow-x-hidden scroll-smooth snap-x snap-mandatory no-scrollbar" style={{
            gap: "1.5rem", // gap between cards, adjust as you like
            scrollSnapType: "x mandatory",
        }}>
          {services.map(function (service, idx) {
            var _a, _b;
            return (<div key={idx} className="snap-start bg-white rounded-lg shadow hover:shadow-lg transition box-border" style={{
                    flex: "0 0 calc((100% - ".concat((servicesPerView - 1) * 16, "px) / ").concat(servicesPerView, ")"),
                    // Explanation:
                    // 16px = 1rem gap between cards,
                    // (servicesPerView - 1) * gap is total gap width,
                    // subtract total gaps from 100% width,
                    // divide remainder equally by number of cards
                    maxWidth: "400px", // optional max width so cards don't get too wide on huge desktops
                }}>
              {service.img ? (<image_1.default src={service.img} alt={service.name || "Service image"} width={500} height={300} className="rounded-t-lg object-cover w-full h-[200px]"/>) : (<div className="w-full h-[200px] bg-gray-200 flex items-center justify-center text-gray-500 text-sm rounded-t-lg">
                  No Image Available
                </div>)}
              <div className="p-4">
                <h3 className="font-semibold text-lg">{service.serviceName}</h3>
                <p className="text-gray-500">{service.serviceType}</p>
                <p className="text-sm text-gray-400">
                  {((_a = service.location) === null || _a === void 0 ? void 0 : _a.city) && ((_b = service.location) === null || _b === void 0 ? void 0 : _b.state)
                    ? "".concat(service.location.city, ", ").concat(service.location.state)
                    : "Location not available"}
                </p>
              </div>
            </div>);
        })}
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center mt-4 space-x-2">
          {__spreadArray([], Array(totalPages), true).map(function (_, i) { return (<span key={i} onClick={function () { return scrollToPage(i); }} className={"w-3 h-3 rounded-full cursor-pointer transition ".concat(activePage === i ? "bg-blue-500" : "bg-gray-300")}></span>); })}
        </div>
      </div>
    </section>);
}
