"use client";

import { useModal } from "@/context/ModalContext";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

type Item = { id: number; name: string; price: number; originalPrice: number };

export default function AddTest() {
  const { isModalOpen, closeModal } = useModal();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"tests" | "checkups">("tests");
  const [cart, setCart] = useState<
    { id: number; name: string; price: number }[]
  >([]);
  const [query, setQuery] = useState("");

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isModalOpen, closeModal]);

  useEffect(() => {
    if (isModalOpen) {
      setTimeout(() => searchRef.current?.focus(), 50);
    }
  }, [isModalOpen]);

  const tests: Item[] = [
    {
      id: 1,
      name: "Complete Blood Count (CBC)",
      price: 380,
      originalPrice: 420,
    },
    {
      id: 2,
      name: "Glycosylated Haemoglobin (HbA1c)",
      price: 490,
      originalPrice: 618,
    },
    { id: 3, name: "Lipid Profile", price: 700, originalPrice: 850 },
    {
      id: 4,
      name: "Liver Function Test (LFT)",
      price: 600,
      originalPrice: 750,
    },
    {
      id: 5,
      name: "Thyroid Function Test (TFT)",
      price: 550,
      originalPrice: 700,
    },
  ];

  const checkups: Item[] = [
    { id: 6, name: "Full Body Checkup", price: 1200, originalPrice: 1500 },
    { id: 7, name: "Heart Health Checkup", price: 900, originalPrice: 1100 },
    { id: 8, name: "Diabetes Screening", price: 800, originalPrice: 950 },
    { id: 9, name: "Kidney Function Test", price: 700, originalPrice: 850 },
    {
      id: 10,
      name: "Vitamin Deficiency Panel",
      price: 1300,
      originalPrice: 1600,
    },
  ];

  const list = activeTab === "tests" ? tests : checkups;

  const filtered = useMemo(() => {
    if (!query.trim()) return list;
    const q = query.toLowerCase();
    return list.filter((i) => i.name.toLowerCase().includes(q));
  }, [list, query]);

  // Add / remove
  const toggleCart = (item: { id: number; name: string; price: number }) => {
    setCart((prev) =>
      prev.some((p) => p.id === item.id)
        ? prev.filter((p) => p.id !== item.id)
        : [...prev, item]
    );
  };

  const handleProceed = () => {
    closeModal();
    router.push("/login-city");
  };

  if (!isModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-2 sm:p-3"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-test-title"
      onClick={closeModal}
    >
      <div
        ref={dialogRef}
        className="
          bg-white shadow-lg relative
          w-full h-full rounded-none
          sm:h-auto sm:max-h-[90vh] sm:rounded-lg
          sm:w-[95%] md:w-[80%] lg:w-[60%] xl:w-[50%] 2xl:w-[45%]
          flex flex-col
        "
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header (sticky) */}
        <div className="sticky top-0 z-10 bg-white border-b">
          <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4">
            <h2 id="add-test-title" className="sr-only">
              Add tests or checkups
            </h2>
            <input
              ref={searchRef}
              type="text"
              placeholder="Search for tests or checkups"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full p-2 sm:p-2.5 border rounded-lg text-sm sm:text-base"
              aria-label="Search tests or checkups"
            />
            <button
              onClick={closeModal}
              aria-label="Close"
              className="ml-1 inline-flex items-center justify-center rounded-md p-2 hover:bg-gray-100"
            >
              <X className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          {/* Tabs */}
          <div className="px-3 sm:px-4 pb-3">
            <div className="grid grid-cols-2 gap-2">
              <button
                className={`py-2 text-center rounded-lg text-sm sm:text-base ${
                  activeTab === "tests"
                    ? "bg-[#00B7AB] text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
                onClick={() => setActiveTab("tests")}
              >
                Tests
              </button>
              <button
                className={`py-2 text-center rounded-lg text-sm sm:text-base ${
                  activeTab === "checkups"
                    ? "bg-[#00B7AB] text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
                onClick={() => setActiveTab("checkups")}
              >
                Checkups
              </button>
            </div>
          </div>
        </div>

        {/* List  */}
        <div className="flex-1 overflow-y-auto px-3 sm:px-4 pt-3 pb-24 sm:pb-4">
          {filtered.length === 0 ? (
            <p className="text-sm text-gray-500 p-4">No matches found.</p>
          ) : (
            <div className="space-y-3">
              {filtered.map((item) => {
                const added = cart.some((i) => i.id === item.id);
                return (
                  <div
                    key={item.id}
                    className="p-3 sm:p-4 border rounded-lg hover:shadow-sm transition"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base">
                          {item.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-500">
                          Reports within 6 hours
                        </p>
                        <p className="text-xs sm:text-sm text-gray-500 mt-1">
                          <span className="line-through mr-2">
                            ₹{item.originalPrice}
                          </span>
                          <span className="font-semibold text-gray-900">
                            ₹{item.price}
                          </span>
                        </p>
                      </div>
                      <button
                        className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-base whitespace-nowrap ${
                          added
                            ? "bg-gray-400 text-white"
                            : "bg-[#00B7AB] text-white"
                        }`}
                        onClick={() =>
                          toggleCart({
                            id: item.id,
                            name: item.name,
                            price: item.price,
                          })
                        }
                      >
                        {added ? "Added" : "+ Add"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer  */}
        {cart.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 sm:static sm:rounded-b-lg border-t bg-white z-20">
            <div className="mx-auto w-full px-3 sm:px-4 py-3 sm:py-4 flex items-center justify-between">
              <div>
                <p className="text-base sm:text-lg font-bold">
                  ₹{cart.reduce((t, i) => t + i.price, 0)}
                </p>
                <p className="text-xs text-gray-500">
                  {cart.length} Item{cart.length > 1 ? "s" : ""}
                </p>
                <button className="text-xs sm:text-sm text-[#00B7AB] underline">
                  View Cart
                </button>
              </div>
              <button
                className="px-4 py-2 sm:px-5 sm:py-2.5 bg-[#00B7AB] text-white rounded-lg text-sm sm:text-base"
                onClick={handleProceed}
              >
                Proceed
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
