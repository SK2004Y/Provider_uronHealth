// Step 2: Hero Section Layout
import { useState } from "react";
import ReadyPackageSlider from "./ReadyPackageSlider";
import CompletePackageForm from "./CompletePakageForm";

const HeroSection = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <section className="w-full px-4 py-8 bg-gray-50 mt-[50px]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Complete Your Package */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-4">Complete Your Package</h2>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "Hide Form" : "Start Customization"}
          </button>
          {showForm && <CompletePackageForm />}
        </div>

        {/* Right Column: Ready-Made Packages */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-4">Ready-Made Packages</h2>
          <ReadyPackageSlider />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
