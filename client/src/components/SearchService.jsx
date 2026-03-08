import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import SkeletonHero from "./SkeletonHero";
import ServiceCard from "./ServiceCard";

export default function SearchService() {
  const [searchParams] = useSearchParams();
  const service = searchParams.get("service");

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    setLoading(true);
    setError(null);

    async function fetchData() {
      try {
        const res = await axios.get(`/api/search?service=${service}`);
        setServices(res.data.data);
      } catch (err) {
        console.error("Failed to fetch services", err);
        setError("Failed to load services. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [service]);

  const heroService = services[0];

  const filters = [
    "All",
    ...new Set(services.map((s) => s.subcategory).filter(Boolean)),
  ];

  const filtered =
    activeFilter === "All"
      ? services
      : services.filter((s) => s.subcategory === activeFilter);

  const displayName = heroService?.title || service || "Services";

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="border-b border-gray-100 bg-white sticky top-0 z-40 shadow-[0_1px_0_rgba(0,0,0,0.06)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center gap-2 text-xs text-gray-400">
          <Link
            to="/"
            className="hover:text-gray-700 transition-colors font-medium"
          >
            Home
          </Link>

          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>

          <span className="text-gray-900 font-semibold capitalize">
            {displayName}
          </span>
        </div>
      </div>

      {/* Hero */}
      {loading ? (
        <SkeletonHero />
      ) : (
        <div className="relative bg-gray-950 overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "radial-gradient(circle, #fff 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {heroService?.image_url && (
            <img
              src={heroService.image_url}
              alt={displayName}
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />
          )}

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse" />
                <span className="text-xs font-semibold text-white/50 uppercase tracking-[0.18em]">
                  Professional Services
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-white leading-[1.06] tracking-tight mb-4">
                {displayName}
              </h1>

              <p className="text-white/50 text-sm sm:text-base leading-relaxed mb-8 max-w-lg">
                {heroService?.description ||
                  "Expert professionals at your doorstep. Verified, insured, and background-checked."}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {!loading && filters.length > 1 && (
          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-1 scrollbar-hide">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-semibold border transition-all duration-200 ${
                  activeFilter === filter
                    ? "bg-gray-950 text-white border-gray-950"
                    : "bg-white text-gray-500 border-gray-200 hover:border-gray-400 hover:text-gray-800"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        )}

        {!loading && (
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-xl font-extrabold text-gray-950 tracking-tight">
                {activeFilter === "All" ? "All Services" : activeFilter}
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">
                {filtered.length} service{filtered.length !== 1 ? "s" : ""} available
              </p>
            </div>
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonHero key={i} />
            ))}
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}