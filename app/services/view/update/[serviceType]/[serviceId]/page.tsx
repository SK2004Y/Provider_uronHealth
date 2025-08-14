// "use client";

// import { useParams } from "next/navigation";
// import { useEffect, useState } from "react";
// import {
//   useGetSingleServiceByIdandTypeQuery,
//   useUpdateSingleServiceMutation,
// } from "../../../../../../redux/features/services/dashboard/serviceApi";
// import toast from "react-hot-toast";
// import { useRouter } from "next/navigation";

// const EditServicePage = () => {
//   const { serviceType, serviceId } = useParams();
//   const router=useRouter()
//   const { data, isLoading: fetching ,isSuccess} = useGetSingleServiceByIdandTypeQuery({
//     serviceType,
//     serviceId,
//   });
//   const [updateService, { isLoading: updating ,error}] =
//     useUpdateSingleServiceMutation();
//   const [form, setForm] = useState<any>({});


//   console.log(`updating service error ${error}`, error);
//   useEffect(() => {
//     if (data?.service) setForm(data.service);
//   }, [data]);

  
 

//   const handleChange = (e: any) => {
//     const { name, value } = e.target;
//     setForm({ ...form, [name]: value });
//   };

//   const handleSubmit = async (e: any) => {
//     e.preventDefault();
//     try {
//       await updateService({
//         serviceId,
//         serviceType,
//         body: form,
//       }).unwrap();
//       toast.success("Service updated successfully!");
//       router.push("/services/dashboard");
//     } catch (err) {
//       toast.error("Failed to update service");
//     }
//   };

//   if (fetching) return <p className="text-center py-10">Loading...</p>;

//   return (
//     <div className="max-w-4xl mx-auto mt-25 p-6 bg-white rounded shadow-md">
//       <h1 className="text-2xl font-bold mb-6">Edit {serviceType} Service</h1>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         {/* Universal Fields */}

//         <input
//           type="text"
//           name="serviceName"
//           value={form.serviceName || ""}
//           onChange={handleChange}
//           placeholder="Service Name"
//           className="w-full p-2 border rounded"
//         />

//         {form.description !== undefined && (
//           <textarea
//             name="description"
//             value={form.description || ""}
//             onChange={handleChange}
//             placeholder="Description"
//             className="w-full p-2 border rounded"
//           />
//         )}

//         {form.onlineServicePrice !== undefined && (
//           <input
//             type="number"
//             name="onlineServicePrice"
//             value={form.onlineServicePrice || ""}
//             onChange={handleChange}
//             placeholder="Online Service Price"
//             className="w-full p-2 border rounded"
//           />
//         )}

//         {form.fee !== undefined && (
//           <input
//             type="number"
//             name="fee"
//             value={form.fee || ""}
//             onChange={handleChange}
//             placeholder="Fee"
//             className="w-full p-2 border rounded"
//           />
//         )}

//         {form.roomTypes && (
//           <input
//             type="text"
//             name="roomTypes"
//             value={form.roomTypes.join(", ") || ""}
//             onChange={(e) =>
//               setForm({ ...form, roomTypes: e.target.value.split(", ") })
//             }
//             placeholder="Room Types (comma separated)"
//             className="w-full p-2 border rounded"
//           />
//         )}

//         {form.reporting?.place && (
//           <input
//             type="text"
//             name="reporting.place"
//             value={form.reporting.place || ""}
//             onChange={handleChange}
//             placeholder="Reporting Place"
//             className="w-full p-2 border rounded"
//           />
//         )}

//         {/* Submit Button */}
//         <button
//           type="submit"
//           disabled={updating}
//           className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded transition"
//         >
//           {updating ? "Updating..." : "Update Service"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default EditServicePage;



//2nd 

"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  useGetSingleServiceByIdandTypeQuery,
  useUpdateSingleServiceMutation,
} from "../../../../../../redux/features/services/dashboard/serviceApi";
import toast from "react-hot-toast";

// Utility: shallow clone and remove invalid geo location to avoid 2dsphere errors
function sanitizeForUpdate(payload: any) {
  const body = JSON.parse(JSON.stringify(payload || {}));
  if (body?.location) {
    const coords = body.location.coordinates;
    const hasValidCoords =
      Array.isArray(coords) &&
      coords.length === 2 &&
      coords.every((n: any) => typeof n === "number" && !Number.isNaN(n));
    if (!hasValidCoords) {
      delete body.location; // prevent "Point must be an array or object"
    } else {
      // Ensure proper types
      body.location.coordinates = [Number(coords[0]), Number(coords[1])];
      body.location.type = "Point";
    }
  }
  return body;
}

// Helpers for Pharmacy composition
type CompRow = { name: string; qty: string; unit: string };
function parseComposition(raw: any): CompRow[] {
  if (!raw) return [{ name: "", qty: "", unit: "" }];
  try {
    if (typeof raw === "string") {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as CompRow[];
      return [{ name: String(raw), qty: "", unit: "" }];
    }
    if (Array.isArray(raw)) return raw as CompRow[];
    if (typeof raw === "object" && raw.name) return [raw as CompRow];
  } catch {
    return [{ name: String(raw), qty: "", unit: "" }];
  }
  return [{ name: "", qty: "", unit: "" }];
}

const SUPPLIED_OPTIONS = [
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
];

const SEGMENT_OPTIONS = [
  "Over-the-Counter",
  "Supplements",
  "Prescription",
] as const;

type Segment = (typeof SEGMENT_OPTIONS)[number];

export default function EditServicePage() {
  const { serviceType, serviceId } = useParams() as {
    serviceType: string;
    serviceId: string;
  };
  const router = useRouter();

  const { data, isLoading: fetching } = useGetSingleServiceByIdandTypeQuery({
    serviceType,
    serviceId,
  });
  const [updateService, { isLoading: updating }] =
    useUpdateSingleServiceMutation();

  const service = data?.service || {};

  const isPharmacy = useMemo(
    () => String(serviceType).toLowerCase() === "pharmacy",
    [serviceType]
  );

  // Base form mirrors the fetched service (kept generic to NOT break other types)
  const [form, setForm] = useState<any>({});

  // Pharmacy-only UI state
  const [pharmacyName, setPharmacyName] = useState<string>("");
  const [segment, setSegment] = useState<Segment | "">("");
  const [suppliedAs, setSuppliedAs] = useState<string[]>([]);
  const [mrp, setMrp] = useState<string>("");
  const [per, setPer] = useState<string>("");
  const [size, setSize] = useState<string>("");
  const [compositionRows, setCompositionRows] = useState<CompRow[]>([
    { name: "", qty: "", unit: "" },
  ]);

  useEffect(() => {
    if (!service) return;
    // set generic form
    setForm(service);

    if (isPharmacy) {
      // Map fields for pharmacy without affecting other types
      setPharmacyName(service.medicineName || service.serviceName || "");
      setSegment(
        (service.segment as Segment) || ((service.category as Segment) ?? "")
      );
      setSuppliedAs(
        Array.isArray(service.suppliedAs) ? service.suppliedAs : []
      );
      setMrp(service.mrp != null ? String(service.mrp) : "");
      setPer(service.per || "");
      setSize(service.size || "");
      setCompositionRows(parseComposition(service.composition));
    }
  }, [isPharmacy, service]);

  const handleGenericChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev: any) => ({ ...prev, [name]: value }));
  };

  // Toggle suppliedAs (multi-select) for pharmacy
  const toggleSupplied = (opt: string) => {
    setSuppliedAs((prev) =>
      prev.includes(opt) ? prev.filter((x) => x !== opt) : [...prev, opt]
    );
  };

  const addCompRow = () =>
    setCompositionRows((r) => [...r, { name: "", qty: "", unit: "" }]);
  const removeCompRow = (idx: number) =>
    setCompositionRows((r) => r.filter((_, i) => i !== idx));
  const updateCompRow = (idx: number, key: keyof CompRow, value: string) =>
    setCompositionRows((rows) =>
      rows.map((r, i) => (i === idx ? { ...r, [key]: value } : r))
    );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Build the update payload safely
    let payload: any = { ...form };

    // Clean up fields that Next inputs may have turned into strings
    const numericIfSet = (v: any) =>
      v === "" || v == null ? undefined : Number(v);

    if (isPharmacy) {
      // Pharmacy mapping (do NOT disturb other types)
      payload.medicineName =
        pharmacyName?.trim() || payload.medicineName || payload.serviceName;
      payload.segment = segment || payload.segment;
      payload.suppliedAs = suppliedAs;
      if (mrp !== "") payload.mrp = numericIfSet(mrp);
      if (per !== "") payload.per = per;
      if (size !== "") payload.size = size;

      // Only send composition if at least one name is set
      const compactComp = compositionRows
        .filter((r) => (r.name || r.qty || r.unit).toString().trim() !== "")
        .map((r) => ({
          name: r.name || "",
          qty: r.qty || "",
          unit: r.unit || "",
        }));

      if (compactComp.length > 0) {
        // Your create controller stores composition as a JSON string; keep update consistent
        payload.composition = JSON.stringify(compactComp);
      } else {
        // If nothing meaningful, remove to avoid overwriting server with empty structure
        delete payload.composition;
      }

      // Some backends also keep a generic serviceName—keep it in sync but optional
      if (!payload.serviceName && payload.medicineName) {
        payload.serviceName = payload.medicineName;
      }
    }

    // Room types editing (if present)
    if (typeof payload.roomTypes === "string") {
      payload.roomTypes = payload.roomTypes
        .split(",")
        .map((s: string) => s.trim())
        .filter(Boolean);
    }

    // Prevent geospatial index errors
    payload = sanitizeForUpdate(payload);

    try {
      await updateService({ serviceId, serviceType, body: payload }).unwrap();
      toast.success("Service updated successfully!");
      router.push("/services/dashboard");
    } catch (err: any) {
      console.error("Update error", err);
      toast.error("Failed to update service");
    }
  };

  if (fetching) return <p className="text-center py-10">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto mt-24 p-6 bg-white rounded-2xl shadow-sm">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        Edit {String(serviceType).toUpperCase()} Service
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* \u2014\u2014 Universal Fields (shown if they exist) \u2014\u2014 */}
        {form.serviceName !== undefined && (
          <div>
            <label className="block text-sm font-medium mb-1">
              Service Name
            </label>
            <input
              type="text"
              name="serviceName"
              value={form.serviceName || ""}
              onChange={handleGenericChange}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring"
            />
          </div>
        )}

        {form.description !== undefined && (
          <div>
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={form.description || ""}
              onChange={handleGenericChange}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring"
              rows={3}
            />
          </div>
        )}

        {/* Common numeric pricing fields if present */}
        {form.onlineServicePrice !== undefined && (
          <div>
            <label className="block text-sm font-medium mb-1">
              Online Service Price
            </label>
            <input
              type="number"
              name="onlineServicePrice"
              value={form.onlineServicePrice ?? ""}
              onChange={handleGenericChange}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring"
            />
          </div>
        )}

        {form.fee !== undefined && (
          <div>
            <label className="block text-sm font-medium mb-1">Fee</label>
            <input
              type="number"
              name="fee"
              value={form.fee ?? ""}
              onChange={handleGenericChange}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring"
            />
          </div>
        )}

        {Array.isArray(form.roomTypes) && (
          <div>
            <label className="block text-sm font-medium mb-1">
              Room Types (comma separated)
            </label>
            <input
              type="text"
              name="roomTypes"
              value={form.roomTypes.join(", ")}
              onChange={(e) =>
                setForm((prev: any) => ({
                  ...prev,
                  roomTypes: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                }))
              }
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring"
            />
          </div>
        )}

        {/* \u2014\u2014 Pharmacy Specific (rendered only if pharmacy) \u2014\u2014 */}
        {isPharmacy && (
          <div className="rounded-xl border p-4 md:p-6 space-y-5">
            <h2 className="text-lg font-semibold">Pharmacy Fields</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Medicine / Brand Name
                </label>
                <input
                  type="text"
                  value={pharmacyName}
                  onChange={(e) => setPharmacyName(e.target.value)}
                  placeholder="e.g., Paracetamol 500 mg"
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Segment
                </label>
                <div className="flex flex-wrap gap-3">
                  {SEGMENT_OPTIONS.map((opt) => (
                    <label
                      key={opt}
                      className="flex items-center gap-2 text-sm"
                    >
                      <input
                        type="radio"
                        name="segment"
                        checked={segment === opt}
                        onChange={() => setSegment(opt)}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">MRP</label>
                <input
                  type="number"
                  value={mrp}
                  onChange={(e) => setMrp(e.target.value)}
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Per</label>
                <select
                  value={per}
                  onChange={(e) => setPer(e.target.value)}
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring"
                >
                  {["Strip", "Bottles", "Tube", "Ampule", "Vial", "Other"].map(
                    (p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Size</label>
                <input
                  type="text"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  placeholder="e.g., 10, 100ml, etc."
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Supplied as
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                {SUPPLIED_OPTIONS.map((opt) => (
                  <label key={opt} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={suppliedAs.includes(opt)}
                      onChange={() => toggleSupplied(opt)}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium mb-1">
                  Composition
                </label>
                <button
                  type="button"
                  onClick={addCompRow}
                  className="text-blue-600 text-sm"
                >
                  + Add row
                </button>
              </div>
              <div className="overflow-x-auto border rounded-lg">
                <table className="min-w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left">Name</th>
                      <th className="px-3 py-2 text-left">Qty</th>
                      <th className="px-3 py-2 text-left">Unit</th>
                      <th className="px-3 py-2" />
                    </tr>
                  </thead>
                  <tbody>
                    {compositionRows.map((row, idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-3 py-2">
                          <input
                            className="w-full p-2 border rounded"
                            value={row.name}
                            onChange={(e) =>
                              updateCompRow(idx, "name", e.target.value)
                            }
                            placeholder="Paracetamol"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            className="w-full p-2 border rounded"
                            value={row.qty}
                            onChange={(e) =>
                              updateCompRow(idx, "qty", e.target.value)
                            }
                            placeholder="500"
                          />
                        </td>
                        <td className="px-3 py-2">
                          <input
                            className="w-full p-2 border rounded"
                            value={row.unit}
                            onChange={(e) =>
                              updateCompRow(idx, "unit", e.target.value)
                            }
                            placeholder="mg"
                          />
                        </td>
                        <td className="px-3 py-2 text-right">
                          {compositionRows.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeCompRow(idx)}
                              className="text-red-600 text-sm"
                            >
                              Remove
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Submit */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={updating}
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition"
          >
            {updating ? "Updating..." : "Update Service"}
          </button>
        </div>
      </form>
    </div>
  );
}
