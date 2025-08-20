"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaUser, FaChevronRight } from "react-icons/fa";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

export default function AddressSelection() {
  const router = useRouter();
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [selectedLocation, setSelectedLocation] = useState({
    lat: 12.9352,
    lng: 77.6245,
  });

  const handleLocationSelect = (e: google.maps.MapMouseEvent) => {
    if (e.latLng) {
      setSelectedLocation({
        lat: e.latLng.lat(),
        lng: e.latLng.lng(),
      });
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8">
      {/* Navbar */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 py-4 px-4 sm:px-6 bg-white shadow-md rounded-lg">
        <h1 className="text-2xl font-bold text-[#00B7AB]">
          Dr <span className="text-green-600">PathLabs</span>
        </h1>
        <div className="flex items-center gap-3 sm:gap-4 text-gray-600 font-medium text-sm sm:text-base overflow-x-auto">
          <span className="flex items-center gap-1 whitespace-nowrap">
            <FaUser /> Member Details
          </span>
          <span className="text-[#00B7AB] flex items-center gap-1 whitespace-nowrap">
            <FaChevronRight /> Address
          </span>
          <span className="flex items-center gap-1 whitespace-nowrap">
            <FaChevronRight /> Slot
          </span>
        </div>
      </div>

      {/* Address Selection Section */}
      <div className="flex flex-col lg:flex-row mt-6 gap-6">
        {/* Left */}
        <div className="w-full lg:w-3/5 bg-white p-4 sm:p-6 shadow-md rounded-lg">
          <h2 className="text-lg font-semibold mb-4">
            Where shall we collect your sample?
          </h2>

          {/* Map wrapper controls responsive height; map takes 100% of wrapper */}
          <div className="w-full rounded-lg overflow-hidden h-64 sm:h-72 md:h-80 lg:h-96">
            <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
              <GoogleMap
                mapContainerStyle={{ width: "100%", height: "100%" }}
                center={selectedLocation}
                zoom={15}
                onClick={handleLocationSelect}
                options={{ disableDefaultUI: true }}
              >
                <Marker position={selectedLocation} draggable />
              </GoogleMap>
            </LoadScript>
          </div>

          <div className="mt-4">
            <label className="text-gray-600 font-medium">Location *</label>
            <input
              type="text"
              placeholder="Search for society, area, street name..."
              className="mt-1 p-2 border rounded-md w-full"
            />
          </div>

          <div className="mt-4">
            <label className="text-gray-600 font-medium">Address *</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House no, Block, Street, Main road"
              className="mt-1 p-2 border rounded-md w-full"
            />
          </div>

          <div className="mt-4">
            <label className="text-gray-600 font-medium">
              Landmark / Directions to reach (Optional)
            </label>
            <input
              type="text"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              placeholder="e.g., Red gate next to supermarket"
              className="mt-1 p-2 border rounded-md w-full"
            />
          </div>

          <div className="mt-4">
            <label className="text-gray-600 font-medium">Save as</label>
            <div className="flex flex-wrap gap-3 mt-2">
              <button className="px-4 py-2 border rounded-md">Home</button>
              <button className="px-4 py-2 border rounded-md">Work</button>
              <button className="px-4 py-2 border rounded-md bg-[#00B7AB] text-white">
                Other
              </button>
            </div>
          </div>
        </div>

        {/* Right Summary */}
        <div className="w-full lg:w-2/5">
          <div className="bg-white p-4 sm:p-6 shadow-md rounded-lg lg:sticky lg:top-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">1 member added</h3>
              <div className="flex gap-2 items-baseline">
                <p className="text-gray-600 line-through">₹420</p>
                <p className="text-[#00B7AB] text-xl font-bold">₹380</p>
              </div>
            </div>
            <button
              className="mt-4 w-full bg-[#00B7AB] text-white font-medium p-3 rounded-md"
              onClick={() => router.push("/slot")}
            >
              Save Address and Proceed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
