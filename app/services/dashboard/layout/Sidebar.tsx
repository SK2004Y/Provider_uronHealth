// "use client";

// import React, { useState } from "react";
// // import { IconType } from "react-icons";

// interface MenuItem {
//   name: string;
//   label: string;
//   icon?: React.ReactNode;
// }

// interface SidebarProps {
//   menu: MenuItem[];
//   activePage: string;
//   setActivePage: (page: string) => void;
//   userName: string;
// }

// const Sidebar: React.FC<SidebarProps> = ({
//   menu,
//   activePage,
//   setActivePage,
//   userName,
// }) => {
//   const [isCollapsed, setIsCollapsed] = useState(false);

//   const toggleSidebar = () => setIsCollapsed((prev) => !prev);

//   return (
//     <aside
//       className={`h-full sticky bg-blue-50 from-gray-900 to-gray-800 text-gray-800 ${
//         isCollapsed ? "w-16" : "w-64"
//       } transition-all duration-300 p-4 hidden sm:block `}
//     >
//       {/* Toggle Button */}
//       <div className="flex justify-between items-center mb-6">
//         {!isCollapsed && (
//           <h2 className="text-lg font-semibold whitespace-nowrap">
//             Hello, {userName}
//           </h2>
//         )}
//         <button
//           onClick={toggleSidebar}
//           className="text-gray-500 hover:text-gray-950 focus:outline-none"
//         >
//           {/* Hamburger icon or arrow */}☰
//         </button>
//       </div>

//       {/* Menu Items */}
//       <nav className="flex flex-col gap-2 ">
//         {menu.map((item) => (
//           <button
//             key={item.name}
//             onClick={() => setActivePage(item.name)}
//             className={`flex items-center gap-3 px-3 py-2 rounded-md transition-all
//               ${
//                 activePage === item.name
//                   ? "bg-gray-700 font-semibold"
//                   : "hover:bg-gray-700"
//               }`}
//           >
//             <span className="text-lg text-black">{item.icon}</span>
//             {!isCollapsed && (
//               <span className="whitespace-nowrap">{item.label}</span>
//             )}
//           </button>
//         ))}
//       </nav>
//     </aside>
//   );
// };

// export default Sidebar;



//2nd
"use client";

import React, { useState } from "react";

interface MenuItem {
  name: string;
  label: string;
  icon?: React.ReactNode;
}

interface SidebarProps {
  menu: MenuItem[];
  activePage: string;
  setActivePage: (page: string) => void;
  userName: string;
}

const Sidebar: React.FC<SidebarProps> = ({
  menu,
  activePage,
  setActivePage,
  userName,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false); // Collapse for large screens
  const [isMobileOpen, setIsMobileOpen] = useState(false); // Toggle for mobile sidebar

  const toggleSidebar = () => setIsCollapsed((prev) => !prev);
  const toggleMobileSidebar = () => setIsMobileOpen((prev) => !prev);

  return (
    <>
      {/* Mobile Header with Toggle */}
      <div className="sm:hidden flex items-center justify-between bg-blue-50 p-4 w-full mb-10 h-[64px]">
        <h2 className="text-lg font-semibold text-gray-800 hidden sm:block">
          Hello, {userName}
        </h2>
        <button
          onClick={toggleMobileSidebar}
          className="text-2xl text-gray-800 focus:outline-none"
        >
          {isMobileOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Desktop Sidebar */}
      <aside
        className={`hidden sm:block sticky top-0 h-screen bg-blue-50 text-gray-800 transition-all duration-300
          ${isCollapsed ? "w-16" : "w-64"} p-4`}
      >
        {/* Collapse Button */}
        <div className="flex justify-between items-center mb-6">
          {!isCollapsed && (
          <></>
          )}
          <button
            onClick={toggleSidebar}
            className="text-xl text-gray-800 focus:outline-none"
          >
            ☰
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex flex-col gap-2">
          {menu.map((item) => (
            <button
              key={item.name}
              onClick={() => setActivePage(item.name)}
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition-all
                ${
                  activePage === item.name
                    ? "bg-gray-300 font-semibold"
                    : "hover:bg-gray-200"
                }`}
            >
              <span className="text-lg">{item.icon}</span>
              {!isCollapsed && (
                <span className="whitespace-nowrap">{item.label}</span>
              )}
            </button>
          ))}
        </nav>
      </aside>

      {/* Mobile Sidebar (overlay style) */}
      {isMobileOpen && (
        <aside className="sm:hidden fixed top-10 left-0 w-64 h-full bg-blue-50 z-50 p-4 shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold">Hello, {userName}</h2>
            <button
              onClick={toggleMobileSidebar}
              className="text-xl text-gray-800 focus:outline-none"
            >
              ✖
            </button>
          </div>

          {/* Menu Items */}
          <nav className="flex flex-col gap-2">
            {menu.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  setActivePage(item.name);
                  toggleMobileSidebar();
                }}
                className={`flex items-center gap-3 px-3 py-2 rounded-md transition-all
                  ${
                    activePage === item.name
                      ? "bg-gray-300 font-semibold"
                      : "hover:bg-gray-200"
                  }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="whitespace-nowrap">{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>
      )}
    </>
  );
};

export default Sidebar;
