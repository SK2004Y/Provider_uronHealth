// "use client";

// import { useEffect, useState } from "react";
// import { useParams } from "next/navigation";
// import { useGetSingleServiceByIdandTypeQuery,useToggleServiceFieldMutation,useDeleteServiceTypeAndIdMutation } from "@/redux/features/services/dashboard/serviceApi";
// import { string } from "yup";
// import { Pencil } from "lucide-react";
// import { useRouter } from "next/navigation";

// import ToggleSwitch from "@/components/ui/ToggleSwitch";
// import toast from "react-hot-toast";

// const ServiceDetailsPage = () => {
//   const { serviceType, serviceId } = useParams();

//   console.log(`serviceType is ${serviceType} and serviceId is ${serviceId}`);
//   const router = useRouter();
//   const { data, isLoading, isError, error, refetch } =
//     useGetSingleServiceByIdandTypeQuery({
//       serviceType,
//       serviceId,
//     });

//     console.log(`data is ${data}`, data);
//     console.log(`isLoading is ${isLoading}`, isLoading);    
//     console.log(`isError is ${isError}`, isError);

//   const [toggleServiceField] = useToggleServiceFieldMutation();

//   const [deleteServiceTypeAndId] = useDeleteServiceTypeAndIdMutation();

//   // Handle delete with confirmation and refetch



//     const handleDelete = async () => {
//       if (confirm("Are you sure you want to delete this service?")) {
//         try {
//           await deleteServiceTypeAndId({ serviceType, serviceId }).unwrap();
//           toast.success("Deleted Successfully");
//           refetch(); // Refresh list
//           router.back(); // Navigate back to the previous page
//         } catch (error) {
//           toast.error("Failed to delete");
//         }
//       }
//     };
//   const handleToggle = async (
//     field: "isAvailable" | "lead",
//     value: boolean
//   ) => {
//     try {
//       const respon = await toggleServiceField({ serviceType,serviceId, field}).unwrap();
//       console.log(`respon data is ${respon}`, respon);
//       toast.success(
//         `${field === "isAvailable" ? "Availability" : "Lead"} updated`
//       );

//       refetch();
//     } catch(err:any) {
//       toast.error("Failed to update");
// console.log(`error handle toogle`,err)

//     }
//   };

//   console.log(`errror in details services `, error);
//   // console.log(`errror in details services data  `, data);

//   const service = data?.service;

//   console.log(` services details `, service);


//   const isAvailable=service?.isAvailable;
//   const lead=service?.lead;

//   if (isLoading) return <p className="text-center py-10">Loading...</p>;

//   return (
//     <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-md mt-30">
//       <h2 className="text-2xl font-bold mb-4">
//         {service.serviceName || service.medicineName}
//       </h2>

//       {/* Show service type */}
//       {serviceType && (
//         <p className="text-sm text-blue-600 mb-2">Type: {serviceType}</p>
//       )}

//       {/* Show creation date */}
//       {service.createdAt && (
//         <p className="text-sm text-gray-500 mb-4">
//           Created At:{" "}
//           {new Date(service.createdAt).toLocaleDateString("en-IN", {
//             year: "numeric",
//             month: "long",
//             day: "numeric",
//           })}
//         </p>
//       )}

//       {/* Basic fields shared across types */}

//       {service.description && (
//         <p className="text-gray-700 mb-4">{service.description}</p>
//       )}
//       {service.description && (
//         <p className="text-gray-700 mb-4">{service.description}</p>
//       )}

//       {/* Prices (conditionally shown) */}
//       {service.price && <p>💰 Price: ₹{service.price}</p>}
//       {service.priceDays && <p>🗓️ Price Valid Days: {service.priceDays}</p>}
//       {service.homeServicePrice && (
//         <p>🏠 Home Service Price: ₹{service.homeServicePrice}</p>
//       )}
//       {service.hybridServicePrice && (
//         <p>🔁 Hybrid Price: ₹{service.hybridServicePrice}</p>
//       )}
//       {service.e_clinicServicePrice && (
//         <p>📱 E-clinic Price: ₹{service.e_clinicServicePrice}</p>
//       )}
//       {service.onlineServicePrice && (
//         <p>💻 Online Price: ₹{service.onlineServicePrice}</p>
//       )}
//       {service.offlineServicePrice && (
//         <p>🏥 Offline Price: ₹{service.offlineServicePrice}</p>
//       )}
//       {service.fee && <p>💸 Fee: ₹{service.fee}</p>}
//       {service.estimatedPrice && (
//         <p>📊 Estimated Price: ₹{service.estimatedPrice}</p>
//       )}

//       {/* Room Types */}
//       {service.roomTypes?.length > 0 && (
//         <div className="mt-4">
//           <h4 className="font-semibold">🏨 Room Types:</h4>
//           <ul className="list-disc list-inside">
//             {service.roomTypes.map((r: string, idx: number) => (
//               <li key={idx}>{r}</li>
//             ))}
//           </ul>
//         </div>
//       )}

//       {/* Ambulance Specific Fields */}
//       {service.registrationNumber && (
//         <p>🚑 Registration Number: {service.registrationNumber}</p>
//       )}
//       {service.insuranceFrom && (
//         <p>
//           📅 Insurance From: {new Date(service.insuranceFrom).toDateString()}
//         </p>
//       )}
//       {service.insuranceTo && (
//         <p>📅 Insurance To: {new Date(service.insuranceTo).toDateString()}</p>
//       )}
//       {service.declarationAccepted && (
//         <p>
//           ✅ Declaration Accepted on{" "}
//           {new Date(service.declarationDate).toDateString()} at{" "}
//           {service.declarationPlace}
//         </p>
//       )}

//       {/* Location */}
//       {service.location?.address && (
//         <div className="mt-4">
//           <p className="font-medium">📍 Address:</p>
//           <p>{service.location.address}</p>
//           {service.location.city && <p>City: {service.location.city}</p>}
//           {service.location.state && <p>State: {service.location.state}</p>}
//           {service.location.pincode && (
//             <p>Pincode: {service.location.pincode}</p>
//           )}
//         </div>
//       )}

//       {/* Reports */}
//       {service.reports?.length > 0 && (
//         <div className="mt-4">
//           <h4 className="font-semibold">🧾 Reports:</h4>
//           <ul className="list-disc list-inside">
//             {service.reports.map((r: any, i: number) => {
//               const names = r.reportsname?.join(", ");
//               const isFree =
//                 r.reportsname?.includes("whatsapp") ||
//                 r.reportsname?.includes("center");

//               return (
//                 <li key={i}>
//                   {names}
//                   {!isFree && (
//                     <>
//                       {" "}
//                       (Courier: ₹{service.courierFee}, Person: ₹
//                       {service.personFee})
//                     </>
//                   )}
//                 </li>
//               );
//             })}
//           </ul>
//         </div>
//       )}

//       {/* Tour Details */}
//       {service.details?.length > 0 && (
//         <div className="mt-6">
//           <h4 className="font-semibold mb-2">🌍 Tour Details</h4>
//           {service.details.map((d: any, idx: number) => (
//             <div key={idx} className="border p-2 mb-2 rounded">
//               <p>
//                 <strong>Place:</strong> {d.place}
//               </p>
//               <p>
//                 <strong>Nights:</strong> {d.nights}
//               </p>
//               <p>
//                 <strong>Activities:</strong> {d.activities}
//               </p>
//               <p>
//                 <strong>Meals:</strong> {d.meals}
//               </p>
//               <p>
//                 <strong>Hotel:</strong> {d.hotel}
//               </p>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Reporting Info */}
//       {service.reporting?.place && (
//         <div className="mt-4">
//           <p>
//             <strong>📍 Reporting Place:</strong> {service.reporting.place}
//           </p>
//           <p>
//             <strong>📆 Date:</strong> {service.reporting.date}
//           </p>
//           <p>
//             <strong>⏰ Time:</strong> {service.reporting.time}
//           </p>
//         </div>
//       )}

//       {/* Social Links */}
//       {service.socialLink?.length > 0 && (
//         <div className="mt-4">
//           <h4 className="font-semibold">🔗 Social Links:</h4>
//           <ul className="list-disc list-inside">
//             {service.socialLink.map((link: any, i: number) => (
//               <li key={i}>
//                 <a
//                   href={link.url}
//                   target="_blank"
//                   className="text-blue-600 underline"
//                 >
//                   {link.platform}
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}

//       {/* Toggle Controls */}

//       <div className="space-y-4">
//         <div className="flex items-center justify-between border rounded-md p-4 shadow-sm">
//           <div>
//             <p className="font-medium">Availability</p>
//             <p className="text-sm text-gray-500">
//               Toggle to make the service available or unavailable.
//             </p>
//           </div>

//           <ToggleSwitch
//             id="isAvailable"
//             checked={!!isAvailable} // ✅ safer
//             onChange={(value) => handleToggle("isAvailable", value)}
//           />
//         </div>

//         <div className="flex items-center justify-between border rounded-md p-4 shadow-sm">
//           <div>
//             <p className="font-medium">Lead Generation</p>
//             <p className="text-sm text-gray-500">
//               Toggle to enable or disable lead generation.
//             </p>
//           </div>
//           <ToggleSwitch
//             id="lead"
//             checked={!!lead}
//             onChange={(value) => handleToggle("lead", value)}
//           />
//         </div>
//       </div>

//       {/* Action Buttons */}
//       <div className="flex gap-4 mt-6">
//         <button
//           onClick={() =>
//             router.push(`/services/view/update/${serviceType}/${serviceId}`)
//           }
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
//         >
//           Edit
//         </button>
//         <button
//           onClick={handleDelete}
//           className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
//         >
//           Delete
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ServiceDetailsPage;













//2nd
"use client";

import React, { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  useGetSingleServiceByIdandTypeQuery,
  useToggleServiceFieldMutation,
  useDeleteServiceTypeAndIdMutation,
} from "@/redux/features/services/dashboard/serviceApi";
import ToggleSwitch from "@/components/ui/ToggleSwitch";

// ---------- Small UI helpers ----------
const Section: React.FC<{
  title: string;
  children?: React.ReactNode;
  className?: string;
  hidden?: boolean;
}> = ({ title, children, className = "", hidden }) => {
  if (hidden) return null;
  return (
    <section className={`rounded-2xl border shadow-sm p-4 sm:p-6 ${className}`}>
      <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">{title}</h3>
      <div className="grid gap-3 sm:gap-4">{children}</div>
    </section>
  );
};

const FieldRow: React.FC<{ label: string; value?: React.ReactNode }> = ({
  label,
  value,
}) => {
  if (
    value === undefined ||
    value === null ||
    (typeof value === "string" && value.trim() === "") ||
    (Array.isArray(value) && value.length === 0)
  )
    return null;
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-base font-medium text-gray-900 break-words">
        {value}
      </span>
    </div>
  );
};

const PillList: React.FC<{ items?: string[] }> = ({ items }) => {
  if (!items || items.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((it, i) => (
        <span
          key={`${it}-${i}`}
          className="px-2.5 py-1 rounded-full border text-xs sm:text-sm"
        >
          {it}
        </span>
      ))}
    </div>
  );
};

const currency = (n?: number | string) => {
  if (n === undefined || n === null || n === "") return undefined;
  const num = typeof n === "string" ? Number(n) : n;
  if (!Number.isFinite(num as number)) return undefined;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(num as number);
};

// ---------- Page ----------
const ServiceDetailsPage: React.FC = () => {
  const { serviceType, serviceId } = useParams<{
    serviceType: string;
    serviceId: string;
  }>();
  const router = useRouter();

  const { data, isLoading, isError, error, refetch } =
    useGetSingleServiceByIdandTypeQuery({
      serviceType,
      serviceId,
    });

  const [toggleServiceField] = useToggleServiceFieldMutation();
  const [deleteServiceTypeAndId] = useDeleteServiceTypeAndIdMutation();

  const service: any = data?.service;

  // Parse shapes that might arrive as strings/arrays inconsistently
  const images: { url?: string }[] = useMemo(() => {
    if (!service?.image) return [];
    // image can be an object, an array of objects, or an array of strings
    if (Array.isArray(service.image)) return service.image;
    if (typeof service.image === "object") return [service.image];
    return [];
  }, [service]);

  const isPharmacy =
    serviceType?.toString()?.toLowerCase?.() === "pharmacy" ||
    service?.serviceType === "pharmacy";

  const composition = useMemo(() => {
    // may be stored as JSON string or array of {name, qty, unit}
    const raw = service?.composition;
    if (!raw) return [] as { name?: string; qty?: string; unit?: string }[];
    if (Array.isArray(raw)) return raw as any[];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [service]);

  const suppliedAs: string[] | undefined = useMemo(() => {
    const raw = service?.suppliedAs;
    if (!raw) return undefined;
    if (Array.isArray(raw)) return raw;
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : undefined;
    } catch {
      return undefined;
    }
  }, [service]);

  const createdDate = service?.createdAt
    ? new Date(service.createdAt)
    : undefined;

  const handleDelete = async () => {
    if (!serviceId || !serviceType) return;
    if (confirm("Are you sure you want to delete this service?")) {
      try {
        await deleteServiceTypeAndId({ serviceType, serviceId }).unwrap();
        toast.success("Deleted successfully");
        refetch();
        router.back();
      } catch (e) {
        toast.error("Failed to delete");
      }
    }
  };

  const handleToggle = async (
    field: "isAvailable" | "lead",
    _value: boolean
  ) => {
    if (!serviceId || !serviceType) return;
    try {
      await toggleServiceField({ serviceType, serviceId, field }).unwrap();
      toast.success(
        `${field === "isAvailable" ? "Availability" : "Lead"} updated`
      );
      refetch();
    } catch (err) {
      console.error("Toggle error", err);
      toast.error("Failed to update");
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto p-6">
        <div className="animate-pulse grid gap-4">
          <div className="h-8 bg-gray-200 rounded" />
          <div className="h-40 bg-gray-200 rounded" />
          <div className="h-24 bg-gray-200 rounded" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="max-w-3xl mx-auto p-6 text-red-600">
        <p className="font-semibold mb-2">Failed to load service.</p>
        <pre className="text-xs whitespace-pre-wrap bg-red-50 p-3 rounded border border-red-200">
          {JSON.stringify(error, null, 2)}
        </pre>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <p>No service found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 mt-15">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between mb-4 sm:mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {service.serviceName || service.medicineName || "Service Details"}
          </h2>
          <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 text-sm text-gray-600">
            {serviceType && (
              <span className="text-blue-600">Type: {String(serviceType)}</span>
            )}
            {createdDate && (
              <span>
                Created:{" "}
                {createdDate.toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            )}
            {service?.category && <span>Category: {service.category}</span>}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 sm:gap-3">
          <button
            onClick={() =>
              router.push(`/services/view/update/${serviceType}/${serviceId}`)
            }
            className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="px-4 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700 transition"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Media */}
      {images.length > 0 && (
        <div className="mb-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="aspect-video bg-gray-100 rounded-xl overflow-hidden border"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img?.url || ""}
                alt={`image-${idx}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      )}

      <div className="grid gap-4 sm:gap-6">
        {/* Availability & Lead */}
        <Section title="Visibility & Leads">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-xl border p-3 sm:p-4">
              <div>
                <p className="font-medium">Availability</p>
                <p className="text-xs text-gray-500">
                  Show or hide this service for customers.
                </p>
              </div>
              <ToggleSwitch
                id="isAvailable"
                checked={!!service?.isAvailable}
                onChange={(v) => handleToggle("isAvailable", v)}
              />
            </div>
            <div className="flex items-center justify-between rounded-xl border p-3 sm:p-4">
              <div>
                <p className="font-medium">Lead Generation</p>
                <p className="text-xs text-gray-500">
                  Receive leads for this service.
                </p>
              </div>
              <ToggleSwitch
                id="lead"
                checked={!!service?.lead}
                onChange={(v) => handleToggle("lead", v)}
              />
            </div>
          </div>
        </Section>

        {/* Description */}
        <Section title="Description" hidden={!service?.description}>
          <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
            {service?.description}
          </p>
        </Section>

        {/* Pricing (generic) */}
        <Section
          title="Pricing"
          hidden={
            !(
              service?.price ||
              service?.priceDays ||
              service?.homeServicePrice ||
              service?.hybridServicePrice ||
              service?.e_clinicServicePrice ||
              service?.onlineServicePrice ||
              service?.offlineServicePrice ||
              service?.fee ||
              service?.estimatedPrice
            )
          }
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <FieldRow label="Price" value={currency(service?.price)} />
            <FieldRow label="Price Valid Days" value={service?.priceDays} />
            <FieldRow
              label="Home Service"
              value={currency(service?.homeServicePrice)}
            />
            <FieldRow
              label="Hybrid"
              value={currency(service?.hybridServicePrice)}
            />
            <FieldRow
              label="E-Clinic"
              value={currency(service?.e_clinicServicePrice)}
            />
            <FieldRow
              label="Online"
              value={currency(service?.onlineServicePrice)}
            />
            <FieldRow
              label="Offline"
              value={currency(service?.offlineServicePrice)}
            />
            <FieldRow label="Fee" value={currency(service?.fee)} />
            <FieldRow
              label="Estimated Price"
              value={currency(service?.estimatedPrice)}
            />
          </div>
        </Section>

        {/* Room Types */}
        <Section
          title="Room Types"
          hidden={
            !Array.isArray(service?.roomTypes) || service.roomTypes.length === 0
          }
        >
          <PillList items={service?.roomTypes} />
        </Section>

        {/* Ambulance Specific */}
        <Section
          title="Ambulance Details"
          hidden={
            !service?.registrationNumber &&
            !service?.insuranceFrom &&
            !service?.insuranceTo &&
            !service?.declarationAccepted
          }
        >
          <FieldRow
            label="Registration No."
            value={service?.registrationNumber}
          />
          <FieldRow
            label="Insurance From"
            value={
              service?.insuranceFrom
                ? new Date(service.insuranceFrom).toDateString()
                : undefined
            }
          />
          <FieldRow
            label="Insurance To"
            value={
              service?.insuranceTo
                ? new Date(service.insuranceTo).toDateString()
                : undefined
            }
          />
          {service?.declarationAccepted && (
            <FieldRow
              label="Declaration"
              value={`${service?.declarationPlace || "Place"} — ${
                service?.declarationDate
                  ? new Date(service.declarationDate).toDateString()
                  : "Date"
              }`}
            />
          )}
        </Section>

        {/* Tour / Wellness Sections */}
        <Section
          title="Tour Details"
          hidden={
            !Array.isArray(service?.details) || service.details.length === 0
          }
        >
          <div className="grid gap-3">
            {Array.isArray(service?.details) &&
              service.details.map((d: any, idx: number) => (
                <div key={idx} className="rounded-xl border p-3">
                  <FieldRow label="Place" value={d?.place} />
                  <FieldRow label="Nights" value={d?.nights} />
                  <FieldRow label="Activities" value={d?.activities} />
                  <FieldRow label="Meals" value={d?.meals} />
                  <FieldRow label="Hotel" value={d?.hotel} />
                </div>
              ))}
          </div>
        </Section>

        <Section
          title="Reporting"
          hidden={
            !service?.reporting?.place &&
            !service?.reporting?.date &&
            !service?.reporting?.time
          }
        >
          <FieldRow label="Place" value={service?.reporting?.place} />
          <FieldRow label="Date" value={service?.reporting?.date} />
          <FieldRow label="Time" value={service?.reporting?.time} />
        </Section>

        {/* Reports */}
        <Section
          title="Reports"
          hidden={
            !Array.isArray(service?.reports) || service.reports.length === 0
          }
        >
          <ul className="list-disc list-inside space-y-1">
            {Array.isArray(service?.reports) &&
              service.reports.map((r: any, i: number) => {
                const names = Array.isArray(r?.reportsname)
                  ? r.reportsname.join(", ")
                  : undefined;
                const isFree =
                  Array.isArray(r?.reportsname) &&
                  (r.reportsname.includes("whatsapp") ||
                    r.reportsname.includes("center"));
                return (
                  <li key={i} className="text-sm">
                    {names}
                    {!isFree && (
                      <>
                        {" "}
                        (Courier: {currency(service?.courierFee)}; Person:{" "}
                        {currency(service?.personFee)})
                      </>
                    )}
                  </li>
                );
              })}
          </ul>
        </Section>

        {/* Pharmacy Specific */}
        <Section title="Pharmacy" hidden={!isPharmacy}>
          <FieldRow
            label="Medicine Name"
            value={service?.medicineName || service?.serviceName}
          />
          <FieldRow label="Segment" value={service?.segment} />
          <div className="grid gap-3 sm:grid-cols-3">
            <FieldRow label="MRP" value={currency(service?.mrp)} />
            <FieldRow label="Per" value={service?.per} />
            <FieldRow label="Size" value={service?.size} />
          </div>

          {/* Composition table (only if there is at least 1 non-empty name) */}
          {Array.isArray(composition) &&
            composition.some((c) => (c?.name || "").trim() !== "") && (
              <div className="overflow-x-auto mt-2">
                <table className="min-w-full border rounded-xl text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left p-2 border">Name</th>
                      <th className="text-left p-2 border">Qty</th>
                      <th className="text-left p-2 border">Unit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {composition.map((c, idx) => (
                      <tr key={idx}>
                        <td className="p-2 border">{c?.name || "-"}</td>
                        <td className="p-2 border">{c?.qty || "-"}</td>
                        <td className="p-2 border">{c?.unit || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          {/* Supplied As */}
          <div className="mt-2">
            <PillList items={suppliedAs} />
          </div>
        </Section>

        {/* Location */}
        <Section
          title="Location"
          hidden={
            !service?.location?.address &&
            !service?.location?.city &&
            !service?.location?.state &&
            !service?.location?.pincode &&
            !(
              Array.isArray(service?.location?.coordinates) &&
              service.location.coordinates.length === 2
            )
          }
        >
          <FieldRow label="Address" value={service?.location?.address} />
          <div className="grid gap-3 sm:grid-cols-3">
            <FieldRow label="City" value={service?.location?.city} />
            <FieldRow label="State" value={service?.location?.state} />
            <FieldRow label="Pincode" value={service?.location?.pincode} />
          </div>
          {Array.isArray(service?.location?.coordinates) &&
            service.location.coordinates.length === 2 && (
              <FieldRow
                label="Coordinates"
                value={`${service.location.coordinates[1]}, ${service.location.coordinates[0]}`}
              />
            )}
        </Section>

        {/* Social Links */}
        <Section
          title="Social Links"
          hidden={
            !Array.isArray(service?.socialLink) ||
            service.socialLink.length === 0
          }
        >
          <div className="flex flex-wrap gap-2">
            {Array.isArray(service?.socialLink) &&
              service.socialLink.map((link: any, i: number) => (
                <a
                  key={i}
                  href={link?.url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-full border hover:bg-gray-50 text-sm text-blue-700 underline"
                >
                  {link?.platform || link?.url}
                </a>
              ))}
          </div>
        </Section>
      </div>
    </div>
  );
};

export default ServiceDetailsPage;
