import React, { useState, useEffect } from "react";
import BookingCardSkeleton from "./BookingCardSkeleton";
import EmptyState from "./EmptyState";
import BookingCard from "./BookingCard";
import axios from "axios";
import { useAuth } from "@/hooks/auth.store";
import { useRealtimeTables } from "@/hooks/SupabaseRealtime";

export default function MyServiceRequests() {
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState([]);
  const { session } = useAuth();
  const token = session?.access_token;
  //reatime subscription

  useRealtimeTables((payload) => {
    if (payload.table !== "service_requests") {
      return;
    }

    if (payload.eventType === "UPDATE") {
      setBookings((prev) =>
        prev.map((item) => (item.id === payload.new.id ? payload.new : item)),
      );
    }
  }, session);

  useEffect(() => {
    if (!token) return;
    const fetchData = async () => {
      setLoading(true);

      try {
        const response = await axios.get("/api/service/get-my-services", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setBookings(response.data.data);
      } catch (error) {
        console.log(error?.response?.data?.message || error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);
  return (
    <div className="min-h-screen bg-white px-8 py-12">
      <div className="w-full">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-end justify-between gap-4">
            <h1 className="text-[46px] font-black text-black leading-[1.05] tracking-tighter">
              My Bookings
            </h1>
            {!loading && (
              <p
                className="text-[13px] font-semibold text-neutral-400 mb-1.5 shrink-0"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {bookings.length} request{bookings.length !== 1 ? "s" : ""}
              </p>
            )}
          </div>
          <p className="text-[15px] font-medium text-neutral-500 leading-relaxed mt-1">
            Track and manage all your service requests in one place.
          </p>
        </div>

        {/* Rule */}
        <div className="border-t-2 border-black mb-8" />

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <BookingCardSkeleton key={i} />
            ))
          ) : bookings.length === 0 ? (
            <div className="col-span-2">
              <EmptyState />
            </div>
          ) : (
            bookings.map((b) => <BookingCard key={b.id} booking={b} />)
          )}
        </div>

        {/* Footer */}
        {!loading && bookings.length > 0 && (
          <div
            className="flex items-center gap-3 mt-12 pt-6 border-t border-neutral-100 text-[11px] text-neutral-300 tracking-wide flex-wrap"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            <span className="w-1 h-1 rounded-full bg-neutral-300 inline-block" />
            <span>All providers are background-verified</span>
            <span className="w-1 h-1 rounded-full bg-neutral-300 inline-block" />
            <span>Support available 24/7</span>
          </div>
        )}
      </div>
    </div>
  );
}
