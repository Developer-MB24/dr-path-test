"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaUser, FaChevronRight, FaClock } from "react-icons/fa";

export default function SlotSelection() {
  const router = useRouter();

  // Days first so we can use days[0] for initial selection
  const days = [
    "MAR 18 TUE",
    "MAR 19 WED",
    "MAR 20 THU",
    "MAR 21 FRI",
    "MAR 22 SAT",
    "MAR 23 SUN",
    "MAR 24 MON",
  ];

  const [selectedDay, setSelectedDay] = useState(days[0]);
  const [selectedSlot, setSelectedSlot] = useState("06:30 AM");

  const slots = {
    Morning: [
      "06:30 AM",
      "08:00 AM",
      "10:15 AM",
      "10:45 AM",
      "11:15 AM",
      "11:45 AM",
    ],
    Afternoon: [
      "12:45 PM",
      "01:15 PM",
      "01:45 PM",
      "02:15 PM",
      "03:30 PM",
      "04:00 PM",
      "04:30 PM",
      "05:00 PM",
      "05:30 PM",
      "06:00 PM",
    ],
    Evening: [
      "07:00 PM",
      "07:30 PM",
      "08:00 PM",
      "08:30 PM",
      "09:00 PM",
      "09:30 PM",
    ],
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
          <span className="flex items-center gap-1 whitespace-nowrap">
            <FaChevronRight /> Address
          </span>
          <span className="text-[#00B7AB] flex items-center gap-1 whitespace-nowrap">
            <FaChevronRight /> Slot
          </span>
        </div>
      </div>

      {/* Slot Selection Section */}
      <h2 className="text-lg font-semibold mt-6">
        When should we collect the sample?
      </h2>

      <div className="mt-3 flex flex-col lg:flex-row gap-6">
        {/* Left column */}
        <div className="w-full lg:w-3/5 bg-white p-4 sm:p-6 shadow-md rounded-lg">
          <h3 className="text-lg font-semibold mb-3">Select day</h3>

          {/* Days: horizontal scroll on small screens */}
          <div className="-mx-1 flex gap-2 overflow-x-auto pb-3 px-1">
            {days.map((day) => (
              <button
                key={day}
                className={`px-4 py-2 rounded-md border whitespace-nowrap transition ${
                  selectedDay === day
                    ? "bg-[#00B7AB] text-white border-[#00B7AB]"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
                onClick={() => setSelectedDay(day)}
              >
                {day}
              </button>
            ))}
          </div>

          <h3 className="text-lg font-semibold mt-6">
            Select preferred time slot
          </h3>

          {Object.entries(slots).map(([time, slotArray]) => (
            <div key={time} className="mt-4">
              <h4 className="text-md font-medium flex items-center gap-2">
                <FaClock /> {time}
              </h4>

              {/* Slots: wrap to fit screen; comfy tap targets */}
              <div className="mt-2 flex flex-wrap gap-2">
                {slotArray.map((slot) => (
                  <button
                    key={slot}
                    className={`px-4 py-2 rounded-md border transition ${
                      selectedSlot === slot
                        ? "bg-[#00B7AB] text-white border-[#00B7AB]"
                        : "bg-gray-100 hover:bg-gray-200"
                    }`}
                    onClick={() => setSelectedSlot(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Right summary */}
        <div className="w-full lg:w-2/5">
          <div className="bg-white p-4 sm:p-6 shadow-md rounded-lg lg:sticky lg:top-4">
            <div className="bg-gray-100 p-4 sm:p-5 rounded-md">
              <h3 className="text-lg font-semibold">1 member added</h3>
              <div className="flex gap-2 items-baseline">
                <p className="text-gray-600 line-through mt-1">₹510</p>
                <p className="text-[#00B7AB] text-xl font-bold">₹490</p>
              </div>
            </div>

            <div className="mt-4 bg-gray-100 p-4 rounded-md">
              <h4 className="font-semibold">Collection from</h4>
              <p className="text-gray-700 mt-1">Home</p>
              <p className="text-gray-600 text-sm">
                4444, 94, 16th B Main Rd, Koramangala, Bengaluru
              </p>
              <button className="mt-2 text-[#00B7AB] underline">
                Change Address
              </button>
            </div>

            <button
              className="mt-4 w-full bg-[#00B7AB] text-white font-medium p-3 rounded-md"
              onClick={() => router.push("/review-order")}
            >
              Review Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
