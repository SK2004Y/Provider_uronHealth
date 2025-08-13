"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  useGetSingleServiceByIdandTypeQuery,
  useUpdateSingleServiceMutation,
} from "../../../../../../redux/features/services/dashboard/serviceApi";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const EditServicePage = () => {
  const { serviceType, serviceId } = useParams();
  const router=useRouter()
  const { data, isLoading: fetching ,isSuccess} = useGetSingleServiceByIdandTypeQuery({
    serviceType,
    serviceId,
  });
  const [updateService, { isLoading: updating ,error}] =
    useUpdateSingleServiceMutation();
  const [form, setForm] = useState<any>({});


  console.log(`updating service error ${error}`, error);
  useEffect(() => {
    if (data?.service) setForm(data.service);
  }, [data]);

  
 

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      await updateService({
        serviceId,
        serviceType,
        body: form,
      }).unwrap();
      toast.success("Service updated successfully!");
      router.push("/services/dashboard");
    } catch (err) {
      toast.error("Failed to update service");
    }
  };

  if (fetching) return <p className="text-center py-10">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto mt-25 p-6 bg-white rounded shadow-md">
      <h1 className="text-2xl font-bold mb-6">Edit {serviceType} Service</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Universal Fields */}

        <input
          type="text"
          name="serviceName"
          value={form.serviceName || ""}
          onChange={handleChange}
          placeholder="Service Name"
          className="w-full p-2 border rounded"
        />

        {form.description !== undefined && (
          <textarea
            name="description"
            value={form.description || ""}
            onChange={handleChange}
            placeholder="Description"
            className="w-full p-2 border rounded"
          />
        )}

        {form.onlineServicePrice !== undefined && (
          <input
            type="number"
            name="onlineServicePrice"
            value={form.onlineServicePrice || ""}
            onChange={handleChange}
            placeholder="Online Service Price"
            className="w-full p-2 border rounded"
          />
        )}

        {form.fee !== undefined && (
          <input
            type="number"
            name="fee"
            value={form.fee || ""}
            onChange={handleChange}
            placeholder="Fee"
            className="w-full p-2 border rounded"
          />
        )}

        {form.roomTypes && (
          <input
            type="text"
            name="roomTypes"
            value={form.roomTypes.join(", ") || ""}
            onChange={(e) =>
              setForm({ ...form, roomTypes: e.target.value.split(", ") })
            }
            placeholder="Room Types (comma separated)"
            className="w-full p-2 border rounded"
          />
        )}

        {form.reporting?.place && (
          <input
            type="text"
            name="reporting.place"
            value={form.reporting.place || ""}
            onChange={handleChange}
            placeholder="Reporting Place"
            className="w-full p-2 border rounded"
          />
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={updating}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded transition"
        >
          {updating ? "Updating..." : "Update Service"}
        </button>
      </form>
    </div>
  );
};

export default EditServicePage;
