import React, { useState,useEffect } from "react";
import { useCreatePharmacyServiceMutation } from "@/redux/features/services/pharmacy/pharmacyApi";
import toast from "react-hot-toast";
export default function PharmacyServiceForm() {
  const [createPharmacyService,{isSuccess,isError,error}] = useCreatePharmacyServiceMutation();
  const [formData, setFormData] = useState({
    segment: "",
    serviceName: "",
    composition: Array(3).fill({ name: "", qty: "", unit: "" }),
    suppliedAs: "",
    mrp: "",
    per: "Strip",
    size: "",
    description: "",
    images: [],
  });

  useEffect(()=>{
    if(isSuccess){
      toast.success("Service created successfully");
      console.log("Service created successfully");
    }
    if(isError){
      console.error("Failed to create service",isError,error);
      toast.error("Failed to create service");
    }
  },[isSuccess,isError  ]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setFormData({ ...formData, images: [...files] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleCompositionChange = (index, field, value) => {
    const updated = [...formData.composition];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, composition: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("category", formData.segment);
    fd.append("serviceName", formData.serviceName);
    fd.append("composition", JSON.stringify(formData.composition));
    fd.append("suppliedAs", JSON.stringify([formData.suppliedAs]));
    fd.append("mrp", formData.mrp);
    fd.append("per", formData.per);
    fd.append("size", formData.size);
    fd.append("description", formData.description);
    formData.images.forEach((file) => fd.append("files", file));

    await createPharmacyService(fd);
  };

  return (
    <div className="flex justify-center p-4">
      <form
        className="w-full max-w-4xl bg-white shadow-lg rounded-xl p-6 space-y-6"
        onSubmit={handleSubmit}
      >
        <h2 className="text-xl font-bold text-center">
          Add a Service for Pharmacy
        </h2>

        {/* Segment */}
        <div className="flex flex-col space-y-2">
          <label className="font-semibold">Choose Segment</label>
          <div className="flex flex-wrap gap-4">
            {["Over-the-Counter", "Supplements", "Prescription"].map(
              (segment) => (
                <label key={segment} className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="segment"
                    value={segment}
                    checked={formData.segment === segment}
                    onChange={handleChange}
                  />
                  <span>{segment}</span>
                </label>
              )
            )}
          </div>
        </div>

        {/* Name */}
        <div>
          <label className="block font-semibold mb-1">
            Name of Medicine (Brand)
          </label>
          <input
            type="text"
            name="serviceName"
            value={formData.serviceName}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        {/* Composition */}
        <div>
          <label className="block font-semibold mb-1">Composition</label>
          <table className="w-full border border-gray-300">
            <tbody>
              {formData.composition.map((row, i) => (
                <tr key={i}>
                  <td className="border p-2">
                    <input
                      value={row.name}
                      onChange={(e) =>
                        handleCompositionChange(i, "name", e.target.value)
                      }
                      placeholder="Name"
                      className="w-full"
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      value={row.qty}
                      onChange={(e) =>
                        handleCompositionChange(i, "qty", e.target.value)
                      }
                      placeholder="Qty"
                      className="w-full"
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      value={row.unit}
                      onChange={(e) =>
                        handleCompositionChange(i, "unit", e.target.value)
                      }
                      placeholder="Unit"
                      className="w-full"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Supplied As */}
        <div>
          <label className="block font-semibold mb-2">Supplied as</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {[
              "Tablet",
              "Capsule",
              "Syrup",
              "Suspension",
              "Creams",
              "Gels",
              "Ointments",
              "Inhalers",
              "Patches",
              "Injections",
            ].map((type) => (
              <label key={type} className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="suppliedAs"
                  value={type}
                  checked={formData.suppliedAs === type}
                  onChange={handleChange}
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </div>

        {/* MRP */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block font-semibold mb-1">MRP</label>
            <input
              type="number"
              name="mrp"
              value={formData.mrp}
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Per</label>
            <select
              name="per"
              value={formData.per}
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
            >
              <option value="Strip">Strip</option>
              <option value="Bottles">Bottles</option>
              <option value="Tube">Tube</option>
              <option value="Ampule">Ampule</option>
              <option value="Vial">Vial</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold mb-1">Size</label>
            <input
              type="text"
              name="size"
              value={formData.size}
              onChange={handleChange}
              className="w-full border rounded-lg p-2"
            />
          </div>
        </div>

        {/* Picture */}
        <div>
          <label className="block font-semibold mb-1">Picture, if any</label>
          <input type="file" multiple onChange={handleChange} />
        </div>

        {/* Description */}
        <div>
          <label className="block font-semibold mb-1">
            Description, If any
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
            rows={3}
          ></textarea>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            type="submit"
            className="bg-blue-500 text-white py-2 rounded-lg"
          >
            SUBMIT
          </button>
          <button type="button" className="bg-gray-300 py-2 rounded-lg">
            Save as Draft
          </button>
          <button
            type="button"
            className="bg-green-500 text-white py-2 rounded-lg"
          >
            Save and Add New
          </button>
        </div>
      </form>
    </div>
  );
}
