// "use client";
// import { useRef, useState, useEffect } from "react";
// import Image from "next/image";
// const SERVICES_PER_VIEW = 3;
// interface Service {
//   img: string;
//   name: string;
//   type: string;
//   location: string;
// }
// export default function FeaturedCarousel({ services }: { services: Service[] }) {
//   const scrollRef = useRef<HTMLDivElement>(null);
//   const [activePage, setActivePage] = useState(0);
//   const totalPages = Math.ceil(services.length / SERVICES_PER_VIEW);
//   const scrollToPage = (page: number) => {
//     if (!scrollRef.current) return;
//     const container = scrollRef.current;
//     const scrollAmount = container.offsetWidth * page;
//     container.scrollTo({ left: scrollAmount, behavior: "smooth" });
//     setActivePage(page);
//   };
//   // Sync scroll position to page index
//   useEffect(() => {
//     const handleScroll = () => {
//       if (!scrollRef.current) return;
//       const container = scrollRef.current;
//       const newPage = Math.round(container.scrollLeft / container.offsetWidth);
//       setActivePage(newPage);
//     };
//     const container = scrollRef.current;
//     container?.addEventListener("scroll", handleScroll);
//     return () => container?.removeEventListener("scroll", handleScroll);
//   }, []);
//   // Optional: Auto scroll every 5s
//   useEffect(() => {
//     const interval = setInterval(() => {
//       scrollToPage((activePage + 1) % totalPages);
//     }, 5000);
//     return () => clearInterval(interval);
//   },[activePage,totalPages]);
//   return (
//     <section className="py-12 px-4 bg-gray-50">
//       <h2 className="text-2xl font-semibold text-center mb-8">
//         Featured Services
//       </h2>
//       <div className="relative max-w-6xl mx-auto">
//         {/* Scrollable container */}
//         <div
//           ref={scrollRef}
//           className="flex overflow-x-auto sm:overflow-x-hidden md:overflow-x-hidden lg:overflow-x-hidden scroll-smooth snap-x snap-mandatory space-x-4 pb-2 no-scrollbar"
//         >
//           {services.map((service, idx) => (
//             <div
//               key={idx}
//               className="min-w-[300px] md:min-w-[30%] snap-start shrink-0 bg-white rounded-lg shadow hover:shadow-lg transition"
//             >
//               <Image
//                 src={service.img}
//                 alt={service.name}
//                 width={500}
//                 height={300}
//                 className="rounded-t-lg object-cover w-full h-[200px]"
//               />
//               <div className="p-4">
//                 <h3 className="font-semibold text-lg">{service.name}</h3>
//                 <p className="text-gray-500">{service.type}</p>
//                 <p className="text-sm text-gray-400">{service.location}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//         {/* Prev/Next Buttons */}
//         {/* <div className="flex  mt-6 px-4">
//           <button
//             onClick={() => scrollToPage(Math.max(0, activePage - 1))}
//             className="px-4 py-2 bg-blue-100 rounded hover:bg-blue-200"
//             disabled={activePage === 0}
//           >
//             ◀
//           </button>
//           <button
//             onClick={() =>
//               scrollToPage(Math.min(totalPages - 1, activePage + 1))
//             }
//             className="px-4 py-2 bg-blue-100 rounded hover:bg-blue-200"
//             disabled={activePage === totalPages - 1}
//           >
//             ▶
//           </button>
//         </div> */}
//         {/* Dot Indicators */}
//         <div className="flex justify-center mt-4 space-x-2">
//           {[...Array(totalPages)].map((_, i) => (
//             <span
//               key={i}
//               onClick={() => scrollToPage(i)}
//               className={`w-3 h-3 rounded-full cursor-pointer transition ${
//                 activePage === i ? "bg-blue-500" : "bg-gray-300"
//               }`}
//             ></span>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
//2nd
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
var SERVICES_PER_VIEW = 3;
function FeaturedCarousel(_a) {
    var services = _a.services;
    var scrollRef = (0, react_1.useRef)(null);
    var _b = (0, react_1.useState)(0), activePage = _b[0], setActivePage = _b[1];
    var totalPages = Math.ceil(services.length / SERVICES_PER_VIEW);
    var scrollToPage = function (page) {
        if (!scrollRef.current)
            return;
        var container = scrollRef.current;
        var scrollAmount = container.offsetWidth * page;
        container.scrollTo({ left: scrollAmount, behavior: "smooth" });
        setActivePage(page);
    };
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
    (0, react_1.useEffect)(function () {
        var interval = setInterval(function () {
            scrollToPage((activePage + 1) % totalPages);
        }, 5000);
        return function () { return clearInterval(interval); };
    }, [activePage, totalPages]);
    return (<section className="py-12 px-4 bg-gray-50">
      <h2 className="text-2xl font-semibold text-center mb-8">
        Featured Services
      </h2>

      <div className="relative max-w-6xl mx-auto">
        <div ref={scrollRef} className="flex overflow-x-auto sm:overflow-x-hidden md:overflow-x-hidden lg:overflow-x-hidden scroll-smooth snap-x snap-mandatory space-x-4 pb-2 no-scrollbar">
          {services.map(function (service, idx) { return (<div key={idx} className="min-w-[300px] md:min-w-[30%] snap-start shrink-0 bg-white rounded-lg shadow hover:shadow-lg transition">
              <image_1.default src={service.img} alt={service.name} width={500} height={300} className="rounded-t-lg object-cover w-full h-[200px]"/>
              <div className="p-4">
                <h3 className="font-semibold text-lg">{service.name}</h3>
                <p className="text-gray-500">{service.type}</p>
                <p className="text-sm text-gray-400">{service.location}</p>
              </div>
            </div>); })}
        </div>

        <div className="flex justify-center mt-4 space-x-2">
          {__spreadArray([], Array(totalPages), true).map(function (_, i) { return (<span key={i} onClick={function () { return scrollToPage(i); }} className={"w-3 h-3 rounded-full cursor-pointer transition ".concat(activePage === i ? "bg-blue-500" : "bg-gray-300")}></span>); })}
        </div>
      </div>
    </section>);
}
