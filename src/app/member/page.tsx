"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import CouponsSidebar from "@/components/CouponsSidebar";
import {
  FaUser,
  FaRupeeSign,
  FaCheck, // ⬅️ Use FaCheck instead of FaCheckCircle
  FaTrash,
  FaPlus,
  FaChevronRight,
  FaTag,
} from "react-icons/fa";

export default function MedicalTestBooking() {
  const router = useRouter();

  const [members, setMembers] = useState([
    {
      id: 1,
      name: "Yawar",
      age: 25,
      gender: "male",
      tests: [{ name: "Complete Blood Count (CBC)", price: 380 }],
    },
  ]);

  const [showCoupons, setShowCoupons] = useState(false);

  // Totals (kept as state so you can wire real calculations later)
  const [totalMRP, setTotalMRP] = useState(420);
  const [discount, setDiscount] = useState(40);
  const [collectionCharge, setCollectionCharge] = useState(150);

  const totalToPay = useMemo(
    () => Math.max(totalMRP - discount + (collectionCharge || 0), 0),
    [totalMRP, discount, collectionCharge]
  );

  const addMember = () => {
    setMembers((prev) => [
      ...prev,
      { id: prev.length + 1, name: "", age: 0, gender: "", tests: [] },
    ]);
  };

  const removeTest = (memberIndex: number, testIndex: number) => {
    setMembers((prev) => {
      const updated = [...prev];
      updated[memberIndex] = {
        ...updated[memberIndex],
        tests: updated[memberIndex].tests.filter((_, i) => i !== testIndex),
      };
      return updated;
    });
  };

  return (
    <div className="bg-gray-50 min-h-screen px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8">
      {/* Top bar / progress */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white shadow-md rounded-lg py-4 px-4 sm:px-6">
        <h1 className="text-2xl font-bold text-[#00B7AB]">
          Dr <span className="text-green-600">PathLabs</span>
        </h1>

        <div className="flex items-center gap-3 sm:gap-4 text-gray-600 font-medium text-sm sm:text-base overflow-x-auto">
          <span className="text-[#00B7AB] flex items-center gap-1 whitespace-nowrap">
            <FaUser /> Member Details
          </span>
          <span className="flex items-center gap-1 whitespace-nowrap">
            <FaChevronRight /> Address
          </span>
          <span className="flex items-center gap-1 whitespace-nowrap">
            <FaChevronRight /> Slot
          </span>
        </div>
      </div>

      {/* Main content */}
      <h2 className="font-semibold text-lg mt-7">Who is getting tested?</h2>

      <div className="mt-2 flex flex-col lg:flex-row gap-6">
        {/* LEFT: Members */}
        <div className="w-full lg:w-3/5 flex flex-col">
          {members.map((member, index) => (
            <div
              key={member.id}
              className="mt-2 p-4 sm:p-6 bg-white shadow-md rounded-lg border border-gray-200"
            >
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <FaUser className="text-[#00B7AB]" /> Member {member.id}
              </h3>

              <div className="flex flex-col md:flex-row md:justify-between gap-5">
                {/* Member Details */}
                <div className="w-full md:w-1/2 md:pr-4">
                  <div className="flex items-center gap-2 mb-4 mt-2">
                    <input
                      type="checkbox"
                      checked
                      readOnly
                      className="w-5 h-5 text-[#00B7AB]"
                    />
                    <label className="text-gray-700 font-medium">
                      Testing for myself
                    </label>
                  </div>

                  <div className="mb-4">
                    <label className="text-gray-600 text-sm">Full name *</label>
                    <input
                      value={member.name}
                      readOnly
                      className="mt-1 p-2 border rounded-md w-full bg-gray-100"
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <div>
                      <label className="text-gray-600 text-sm">Age *</label>
                      <input
                        type="number"
                        value={member.age}
                        readOnly
                        className="mt-1 p-2 border rounded-md w-24 bg-gray-100"
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <label className="inline-flex items-center gap-2">
                        <input
                          type="radio"
                          value="male"
                          checked={member.gender === "male"}
                          readOnly
                          className="w-4 h-4 text-[#00B7AB]"
                        />
                        <span>Male</span>
                      </label>

                      <label className="inline-flex items-center gap-2">
                        <input
                          type="radio"
                          value="female"
                          checked={member.gender === "female"}
                          readOnly
                          className="w-4 h-4 text-[#00B7AB]"
                        />
                        <span>Female</span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Tests */}
                <div className="w-full md:w-1/2">
                  <h4 className="text-gray-700 font-semibold">
                    Tests / Checkups added
                  </h4>

                  {member.tests.length === 0 ? (
                    <p className="text-sm text-gray-500 mt-3">
                      No tests added yet.
                    </p>
                  ) : (
                    member.tests.map((test, testIndex) => (
                      <div
                        key={`${member.id}-${testIndex}`}
                        className="flex justify-between mt-4"
                      >
                        <span className="text-gray-700">{test.name}</span>
                        <span className="font-semibold flex items-center gap-2 text-gray-800">
                          <span className="inline-flex items-center gap-1">
                            <FaRupeeSign className="text-sm" /> {test.price}
                          </span>
                          <FaTrash
                            className="text-[#00B7AB] cursor-pointer"
                            onClick={() => removeTest(index, testIndex)}
                            title="Remove test"
                          />
                        </span>
                      </div>
                    ))
                  )}

                  <button className="text-[#00B7AB] mt-4 flex items-center gap-2">
                    <FaPlus /> Add test / checkup
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Add Another Member */}
          <button
            className="mt-6 sm:mt-8 w-full bg-orange-100 flex items-center justify-center gap-2 text-[#00B7AB] font-medium p-3 rounded-md border border-[#00B7AB]"
            onClick={addMember}
          >
            <FaPlus /> Add another member
          </button>

          {/* Additional Details */}
          <h3 className="text-lg font-semibold mt-8">Additional details</h3>
          <div className="mt-2 p-4 sm:p-6 bg-white shadow-md rounded-lg border border-gray-200">
            <div className="mt-2">
              <label className="text-gray-700 font-medium">
                Who is your referring doctor?
              </label>
              <div className="flex items-center gap-2 mt-2">
                <input
                  type="radio"
                  checked
                  readOnly
                  className="w-4 h-4 border-2 border-gray-300 rounded-full checked:bg-[#00B7AB] checked:text-[#00B7AB] focus:ring-0"
                />
                <label>Myself</label>
              </div>
              <button className="text-[#00B7AB] mt-4 flex items-center gap-2">
                <FaPlus /> Add your doctor
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: Summary / Offers */}
        <div className="w-full lg:w-2/5 flex flex-col gap-6 lg:sticky lg:top-4">
          {/* Member Summary */}
          <div className="p-4 sm:p-6 bg-white shadow-md rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold">
              {members.length} member{members.length > 1 ? "s" : ""} added
            </h3>
            <button
              className="mt-4 w-full bg-[#00B7AB] flex items-center justify-center gap-2 text-white font-medium p-3 rounded-md"
              onClick={() => router.push("/address")}
            >
              <FaCheck className="text-lg" /> Select Address
            </button>
          </div>

          {/* Offers / Coupons */}
          <div>
            <h3 className="text-lg font-semibold">Offers</h3>
            <div className="mt-2 p-4 sm:p-6 bg-white shadow-md rounded-lg border border-gray-200">
              <button
                className="flex items-center gap-2 text-[#00B7AB] font-medium"
                onClick={() => setShowCoupons(true)}
              >
                <FaTag /> View all coupons
              </button>

              {/* Sidebar component (unchanged) */}
              <CouponsSidebar
                showCoupons={showCoupons}
                setShowCoupons={setShowCoupons}
              />
            </div>
          </div>

          {/* Payment Summary */}
          <div>
            <h3 className="text-lg font-semibold">Payment Summary</h3>
            <div className="mt-2 bg-white p-4 sm:p-6 border rounded-lg shadow-sm">
              <div className="flex justify-between mt-2">
                <p>Total MRP</p>
                <p>₹{totalMRP}</p>
              </div>

              <div className="flex justify-between mt-3">
                <p className="text-[#00B7AB]">Discount on MRP</p>
                <p className="text-[#00B7AB]">-₹{discount}</p>
              </div>

              <div className="flex justify-between mt-3">
                <p className="text-gray-600">Collection Charges</p>
                <p>
                  {collectionCharge > 0 ? (
                    <>₹{collectionCharge}</>
                  ) : (
                    <span className="text-green-600">FREE</span>
                  )}
                </p>
              </div>

              <div className="flex justify-between mt-3">
                <p className="font-semibold text-lg">To Pay</p>
                <p className="text-lg">₹{totalToPay}</p>
              </div>

              <p className="bg-[#d0ebe9] mt-3 text-[#00B7AB] text-center px-3 py-2 rounded-2xl">
                You will save ₹{discount + (collectionCharge > 0 ? 0 : 0)} on
                this order.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
