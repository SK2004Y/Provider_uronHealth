// "use client"
// import Footer from "../../../service/home/Footer"
// const DashboardLayout = ({ sidebar, children }: any) => {
//   return (
//     <div
//       className="flex  overflow-hidden container mx-auto mt-20"
//       style={{ height: "calc(100vh - 80px)" }}
//     >
//       <div className="flex-shrink-0">{sidebar}</div>
//       <main className="flex-1 custom-scrollbar  overflow-auto bg-blue-10 p-4 ">
//         {children}
//       </main>


//     </div>
//   );
// };

// export default DashboardLayout;


//2nd 
"use client";

import Footer from "../../../service/home/Footer";

interface DashboardLayoutProps {
  sidebar: React.ReactNode;
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  sidebar,
  children,
}) => {
  return (
    // <div
    //   className="flex flex-col sm:flex-row overflow-hidden mx-auto mt-20"
    //   style={{ height: "calc(100vh - 80px)" }} // Full height minus header
    // >
    //   {/* Sidebar Section */}
    //   <div className="flex-shrink-0 sm:block md:block lg:block ">{sidebar}</div>

    //   {/* Main Content Area */}
    //   <main className="flex-1 w-full overflow-auto custom-scrollbar bg-blue-10 p-4">
    //     {children}
    //     {/* Optional: Footer if needed inside scrollable area */}

    //   </main>
    // </div>
    //previous

    <>
      <div
        className="flex flex-col sm:flex-row mx-auto mt-20"
        style={{ height: "calc(100vh - 80px)" }} // full height minus header
      >
        <div className="flex-shrink-0 h-full">{sidebar}</div>

        <main className="flex-1 w-full overflow-auto custom-scrollbar bg-blue-10 p-4">
          {children}
        </main>
      </div>
    </>
  );
};

export default DashboardLayout;
