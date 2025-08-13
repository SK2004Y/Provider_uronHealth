

// //2nd
// "use client";

// import React, { useState } from "react";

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
//   const [isCollapsed, setIsCollapsed] = useState(false); // Collapse for large screens
//   const [isMobileOpen, setIsMobileOpen] = useState(false); // Toggle for mobile sidebar

//   const toggleSidebar = () => setIsCollapsed((prev) => !prev);
//   const toggleMobileSidebar = () => setIsMobileOpen((prev) => !prev);

//   return (
//     <>
//       {/* Mobile Header with Toggle   */}
//       <div className="sm:hidden flex items-center justify-between  p-4 w-full mb-2 h-[64px] bg-blue-50">
//         <h2 className="text-lg font-semibold text-gray-800 hidden sm:block">
//           Hello, {userName}
//         </h2>
//         <button
//           onClick={toggleMobileSidebar}
//           className="text-2xl text-gray-800 focus:outline-none"
//         >
//           {isMobileOpen ? "✖" : "☰"}
//         </button>
//       </div>

//       {/* Desktop Sidebar */}
//       <aside
//         className={`hidden sm:block sticky top-0  bg-blue-50 text-gray-800 transition-all duration-300
//           ${
//             isCollapsed ? "w-16" : "w-64"
//           } p-4 overflow-y-auto custom-scrollbar bg-blue-10  `}
//       >
//         {/* Collapse Button */}
//         <div className="flex justify-between items-center mb-6">
//           {!isCollapsed && <></>}
//           <button
//             onClick={toggleSidebar}
//             className="text-xl text-gray-800 focus:outline-none"
//           >

//             ☰
//           </button>
//         </div>

//         {/* Menu Items */}
//         <nav className="flex flex-col gap-2">
//           {menu.map((item) => (
//             <button
//               key={item.name}
//               onClick={() => setActivePage(item.name)}
//               className={`flex items-center gap-3 px-3 py-2 rounded-md transition-all
//                 ${
//                   activePage === item.name
//                     ? "bg-gray-300 font-semibold"
//                     : "hover:bg-gray-200"
//                 }`}
//             >
//               <span className="text-lg">{item.icon}</span>
//               {!isCollapsed && (
//                 <span className="whitespace-nowrap">{item.label}</span>
//               )}
//             </button>
//           ))}
//         </nav>
//       </aside>

//       {/* Mobile Sidebar (overlay style) */}
//       {isMobileOpen && (
//         <aside className="sm:hidden fixed top-20 left-0 w-64  bg-blue-50 z-50 p-4 shadow-lg">
//           <div className="flex justify-between items-center mb-6">
//             <h2 className="text-lg font-semibold">Hello, {userName}</h2>
//             <button
//               onClick={toggleMobileSidebar}
//               className="text-xl text-gray-800 focus:outline-none"
//             >
//               ✖
//             </button>
//           </div>

//           {/* Menu Items */}
//           <nav className="flex flex-col gap-2">
//             {menu.map((item) => (
//               <button
//                 key={item.name}
//                 onClick={() => {
//                   setActivePage(item.name);
//                   toggleMobileSidebar();
//                 }}
//                 className={`flex items-center gap-3 px-3 py-2 rounded-md transition-all
//                   ${
//                     activePage === item.name
//                       ? "bg-gray-300 font-semibold"
//                       : "hover:bg-gray-200"
//                   }`}
//               >
//                 <span className="text-lg">{item.icon}</span>
//                 <span className="whitespace-nowrap">{item.label}</span>
//               </button>
//             ))}
//           </nav>
//         </aside>
//       )}
//     </>
//   );
// };

// export default Sidebar;




//3rd 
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
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleSidebar = () => setIsCollapsed((prev) => !prev);
  const toggleMobileSidebar = () => setIsMobileOpen((prev) => !prev);

  const renderMenuItems = (isMobile = false) => (
    <nav className="flex flex-col gap-1">
      {menu.map((item) => (
        <button
          key={item.name}
          onClick={() => {
            setActivePage(item.name);
            if (isMobile) toggleMobileSidebar();
          }}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-all duration-200
            ${
              activePage === item.name
                ? "bg-blue-500 text-white shadow-sm"
                : "hover:bg-gray-100 text-gray-700"
            }`}
        >
          <span className="text-lg">{item.icon}</span>
          {(!isCollapsed || isMobile) && (
            <span className="whitespace-nowrap">{item.label}</span>
          )}
        </button>
      ))}
    </nav>
  );

  return (
    <>
      {/* Mobile Header */}
      <div className="sm:hidden flex items-center justify-between p-4 w-full h-[64px] bg-blue-50 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800">
          Hello, {userName}
        </h2>
        <button
          onClick={toggleMobileSidebar}
          className="text-2xl text-gray-800 hover:text-blue-500 transition-colors"
        >
          {isMobileOpen ? "" : "☰"}
        </button>
      </div>

      {/* Desktop Sidebar */}
      <aside
        className={`hidden sm:flex flex-col sticky top-0 bg-white shadow-lg text-gray-800 transition-all duration-300
          ${
            isCollapsed ? "w-20" : "w-64"
          } p-4 overflow-y-auto custom-scrollbar`}
      >
        {/* Collapse Button */}
        <div className="flex justify-between items-center mb-8">
          {!isCollapsed && (
            <h1 className="text-lg font-bold tracking-wide">Dashboard</h1>
          )}
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-md hover:bg-gray-100 transition-colors"
            title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            ☰
          </button>
        </div>

        {renderMenuItems()}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileOpen && (
        <aside className="sm:hidden fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 p-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-lg font-semibold">Hello, {userName}</h2>
            <button
              onClick={toggleMobileSidebar}
              className="text-xl text-gray-800 hover:text-blue-500 transition-colors"
            >
              ✖
            </button>
          </div>

          {renderMenuItems(true)}
        </aside>
      )}
    </>
  );
};

export default Sidebar;
