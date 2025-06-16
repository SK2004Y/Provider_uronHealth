"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
export default function FeaturedCarousel({ services }) {
    const scrollRef = useRef(null);
    const [activePage, setActivePage] = useState(0);
    // Show 3 services per page on desktop, 1 on mobile
    const SERVICES_PER_VIEW_DESKTOP = 3;
    const SERVICES_PER_VIEW_MOBILE = 1;
    // Track window width to decide SERVICES_PER_VIEW dynamically
    const [servicesPerView, setServicesPerView] = useState(SERVICES_PER_VIEW_MOBILE);
    useEffect(() => {
        const handleResize = () => {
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
        return () => window.removeEventListener("resize", handleResize);
    }, []);
    const totalPages = Math.ceil(services.length / servicesPerView);
    const scrollToPage = (page) => {
        if (!scrollRef.current)
            return;
        const container = scrollRef.current;
        // Scroll by container width * page
        const scrollAmount = container.offsetWidth * page;
        container.scrollTo({ left: scrollAmount, behavior: "smooth" });
        setActivePage(page);
    };
    // Sync scroll position to page index
    useEffect(() => {
        const handleScroll = () => {
            if (!scrollRef.current)
                return;
            const container = scrollRef.current;
            const newPage = Math.round(container.scrollLeft / container.offsetWidth);
            setActivePage(newPage);
        };
        const container = scrollRef.current;
        container?.addEventListener("scroll", handleScroll);
        return () => container?.removeEventListener("scroll", handleScroll);
    }, []);
    // Auto scroll every 5s
    useEffect(() => {
        const interval = setInterval(() => {
            scrollToPage((activePage + 1) % totalPages);
        }, 5000);
        return () => clearInterval(interval);
    }, [activePage, totalPages]);
    return (_jsx("section", { className: "py-12 px-4 bg-gray-50", children: _jsxs("div", { className: "relative max-w-6xl mx-auto", children: [_jsx("div", { ref: scrollRef, className: "flex overflow-x-auto sm:overflow-x-hidden  md:overflow-x-hidden lg:overflow-x-hidden scroll-smooth snap-x snap-mandatory no-scrollbar", style: {
                        gap: "1.5rem", // gap between cards, adjust as you like
                        scrollSnapType: "x mandatory",
                    }, children: services.map((service, idx) => (_jsxs("div", { className: "snap-start bg-white rounded-lg shadow hover:shadow-lg transition box-border", style: {
                            flex: `0 0 calc((100% - ${(servicesPerView - 1) * 16}px) / ${servicesPerView})`,
                            // Explanation:
                            // 16px = 1rem gap between cards,
                            // (servicesPerView - 1) * gap is total gap width,
                            // subtract total gaps from 100% width,
                            // divide remainder equally by number of cards
                            maxWidth: "400px", // optional max width so cards don't get too wide on huge desktops
                        }, children: [service.img ? (_jsx(Image, { src: service.img, alt: service.name || "Service image", width: 500, height: 300, className: "rounded-t-lg object-cover w-full h-[200px]" })) : (_jsx("div", { className: "w-full h-[200px] bg-gray-200 flex items-center justify-center text-gray-500 text-sm rounded-t-lg", children: "No Image Available" })), _jsxs("div", { className: "p-4", children: [_jsx("h3", { className: "font-semibold text-lg", children: service.serviceName }), _jsx("p", { className: "text-gray-500", children: service.serviceType }), _jsx("p", { className: "text-sm text-gray-400", children: service.location?.city && service.location?.state
                                            ? `${service.location.city}, ${service.location.state}`
                                            : "Location not available" })] })] }, idx))) }), _jsx("div", { className: "flex justify-center mt-4 space-x-2", children: [...Array(totalPages)].map((_, i) => (_jsx("span", { onClick: () => scrollToPage(i), className: `w-3 h-3 rounded-full cursor-pointer transition ${activePage === i ? "bg-blue-500" : "bg-gray-300"}` }, i))) })] }) }));
}
