"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useGetSingleServiceByIdandTypeQuery,useToggleServiceFieldMutation,useDeleteServiceTypeAndIdMutation } from "@/redux/features/services/dashboard/serviceApi";
import { string } from "yup";
import { Pencil } from "lucide-react";
import { useRouter } from "next/navigation";

import ToggleSwitch from "@/components/ui/ToggleSwitch";
import toast from "react-hot-toast";

const ServiceDetailsPage = () => {
  const { serviceType, serviceId } = useParams();
  const router = useRouter();
  const { data, isLoading, isError, error, refetch } =
    useGetSingleServiceByIdandTypeQuery({
      serviceType,
      serviceId,
    });

  const [toggleServiceField] = useToggleServiceFieldMutation();

  const [deleteServiceTypeAndId] = useDeleteServiceTypeAndIdMutation();

  // Handle delete with confirmation and refetch



    const handleDelete = async () => {
      if (confirm("Are you sure you want to delete this service?")) {
        try {
          await deleteServiceTypeAndId({ serviceType, serviceId }).unwrap();
          toast.success("Deleted Successfully");
          refetch(); // Refresh list
          router.back(); // Navigate back to the previous page
        } catch (error) {
          toast.error("Failed to delete");
        }
      }
    };
  const handleToggle = async (
    field: "isAvailable" | "lead",
    value: boolean
  ) => {
    try {
      const respon = await toggleServiceField({ serviceType,serviceId, field}).unwrap();
      console.log(`respon data is ${respon}`, respon);
      toast.success(
        `${field === "isAvailable" ? "Availability" : "Lead"} updated`
      );

      refetch();
    } catch(err:any) {
      toast.error("Failed to update");
console.log(`error handle toogle`,err)

    }
  };

  console.log(`errror in details services `, error);
  // console.log(`errror in details services data  `, data);

  const service = data?.service;

  console.log(` services details `, service);


  const isAvailable=service?.isAvailable;
  const lead=service?.lead;

  if (isLoading) return <p className="text-center py-10">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-md mt-30">
      <h2 className="text-2xl font-bold mb-4">
        {service.serviceName || "Untitled Service"}
      </h2>

      {/* Show service type */}
      {serviceType && (
        <p className="text-sm text-blue-600 mb-2">Type: {serviceType}</p>
      )}

      {/* Show creation date */}
      {service.createdAt && (
        <p className="text-sm text-gray-500 mb-4">
          Created At:{" "}
          {new Date(service.createdAt).toLocaleDateString("en-IN", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      )}

      {/* Basic fields shared across types */}
      {service.description && (
        <p className="text-gray-700 mb-4">{service.description}</p>
      )}

      {/* Prices (conditionally shown) */}
      {service.price && <p>💰 Price: ₹{service.price}</p>}
      {service.priceDays && <p>🗓️ Price Valid Days: {service.priceDays}</p>}
      {service.homeServicePrice && (
        <p>🏠 Home Service Price: ₹{service.homeServicePrice}</p>
      )}
      {service.hybridServicePrice && (
        <p>🔁 Hybrid Price: ₹{service.hybridServicePrice}</p>
      )}
      {service.e_clinicServicePrice && (
        <p>📱 E-clinic Price: ₹{service.e_clinicServicePrice}</p>
      )}
      {service.onlineServicePrice && (
        <p>💻 Online Price: ₹{service.onlineServicePrice}</p>
      )}
      {service.offlineServicePrice && (
        <p>🏥 Offline Price: ₹{service.offlineServicePrice}</p>
      )}
      {service.fee && <p>💸 Fee: ₹{service.fee}</p>}
      {service.estimatedPrice && (
        <p>📊 Estimated Price: ₹{service.estimatedPrice}</p>
      )}

      {/* Room Types */}
      {service.roomTypes?.length > 0 && (
        <div className="mt-4">
          <h4 className="font-semibold">🏨 Room Types:</h4>
          <ul className="list-disc list-inside">
            {service.roomTypes.map((r: string, idx: number) => (
              <li key={idx}>{r}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Ambulance Specific Fields */}
      {service.registrationNumber && (
        <p>🚑 Registration Number: {service.registrationNumber}</p>
      )}
      {service.insuranceFrom && (
        <p>
          📅 Insurance From: {new Date(service.insuranceFrom).toDateString()}
        </p>
      )}
      {service.insuranceTo && (
        <p>📅 Insurance To: {new Date(service.insuranceTo).toDateString()}</p>
      )}
      {service.declarationAccepted && (
        <p>
          ✅ Declaration Accepted on{" "}
          {new Date(service.declarationDate).toDateString()} at{" "}
          {service.declarationPlace}
        </p>
      )}

      {/* Location */}
      {service.location?.address && (
        <div className="mt-4">
          <p className="font-medium">📍 Address:</p>
          <p>{service.location.address}</p>
          {service.location.city && <p>City: {service.location.city}</p>}
          {service.location.state && <p>State: {service.location.state}</p>}
          {service.location.pincode && (
            <p>Pincode: {service.location.pincode}</p>
          )}
        </div>
      )}

      {/* Reports */}
      {service.reports?.length > 0 && (
        <div className="mt-4">
          <h4 className="font-semibold">🧾 Reports:</h4>
          <ul className="list-disc list-inside">
            {service.reports.map((r: any, i: number) => {
              const names = r.reportsname?.join(", ");
              const isFree =
                r.reportsname?.includes("whatsapp") ||
                r.reportsname?.includes("center");

              return (
                <li key={i}>
                  {names}
                  {!isFree && (
                    <>
                      {" "}
                      (Courier: ₹{service.courierFee}, Person: ₹
                      {service.personFee})
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Tour Details */}
      {service.details?.length > 0 && (
        <div className="mt-6">
          <h4 className="font-semibold mb-2">🌍 Tour Details</h4>
          {service.details.map((d: any, idx: number) => (
            <div key={idx} className="border p-2 mb-2 rounded">
              <p>
                <strong>Place:</strong> {d.place}
              </p>
              <p>
                <strong>Nights:</strong> {d.nights}
              </p>
              <p>
                <strong>Activities:</strong> {d.activities}
              </p>
              <p>
                <strong>Meals:</strong> {d.meals}
              </p>
              <p>
                <strong>Hotel:</strong> {d.hotel}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Reporting Info */}
      {service.reporting?.place && (
        <div className="mt-4">
          <p>
            <strong>📍 Reporting Place:</strong> {service.reporting.place}
          </p>
          <p>
            <strong>📆 Date:</strong> {service.reporting.date}
          </p>
          <p>
            <strong>⏰ Time:</strong> {service.reporting.time}
          </p>
        </div>
      )}

      {/* Social Links */}
      {service.socialLink?.length > 0 && (
        <div className="mt-4">
          <h4 className="font-semibold">🔗 Social Links:</h4>
          <ul className="list-disc list-inside">
            {service.socialLink.map((link: any, i: number) => (
              <li key={i}>
                <a
                  href={link.url}
                  target="_blank"
                  className="text-blue-600 underline"
                >
                  {link.platform}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Toggle Controls */}

      <div className="space-y-4">
        <div className="flex items-center justify-between border rounded-md p-4 shadow-sm">
          <div>
            <p className="font-medium">Availability</p>
            <p className="text-sm text-gray-500">
              Toggle to make the service available or unavailable.
            </p>
          </div>

          <ToggleSwitch
            id="isAvailable"
            checked={!!isAvailable} // ✅ safer
            onChange={(value) => handleToggle("isAvailable", value)}
          />
        </div>

        <div className="flex items-center justify-between border rounded-md p-4 shadow-sm">
          <div>
            <p className="font-medium">Lead Generation</p>
            <p className="text-sm text-gray-500">
              Toggle to enable or disable lead generation.
            </p>
          </div>
          <ToggleSwitch
            id="lead"
            checked={!!lead}
            onChange={(value) => handleToggle("lead", value)}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          onClick={() =>
            router.push(`/services/view/update/${serviceType}/${serviceId}`)
          }
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ServiceDetailsPage;
