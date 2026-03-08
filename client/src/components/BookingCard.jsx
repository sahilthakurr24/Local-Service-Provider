import { useState } from "react";
import { ChevronDown } from "lucide-react";
import InfoTile from "./InfoTile";
import { Alert } from "./AlertDialog";

const skillMeta = {
  HOME_CLEANING: { label: "Home Cleaning", icon: "🧹" },
  DEEP_CLEANING: { label: "Deep Cleaning", icon: "🧼" },
  BATHROOM_CLEANING: { label: "Bathroom Cleaning", icon: "🚿" },

  PLUMBING: { label: "Plumbing", icon: "🔧" },
  PIPE_REPAIR: { label: "Pipe Repair", icon: "🪠" },
  WATER_LEAKAGE: { label: "Water Leakage", icon: "💧" },

  SMART_LOCKS: { label: "Smart Locks", icon: "🔐" },
  PAINTING_WATERPROOFING: { label: "Painting & Waterproofing", icon: "🎨" },

  ELECTRICAL: { label: "Electrical", icon: "⚡" },
  WIRING: { label: "Wiring", icon: "🔌" },
  FAN_INSTALLATION: { label: "Fan Installation", icon: "🌀" },
  LIGHT_FIXTURE: { label: "Light Fixture", icon: "💡" },

  AC_REPAIR: { label: "AC Repair", icon: "❄️" },
  AC_INSTALLATION: { label: "AC Installation", icon: "🧊" },
  REFRIGERATOR_REPAIR: { label: "Refrigerator Repair", icon: "🧊" },
  WASHING_MACHINE_REPAIR: { label: "Washing Machine Repair", icon: "🧺" },

  CARPENTRY: { label: "Carpentry", icon: "🪚" },
  FURNITURE_REPAIR: { label: "Furniture Repair", icon: "🪑" },
  DOOR_INSTALLATION: { label: "Door Installation", icon: "🚪" },

  PAINTING: { label: "Painting", icon: "🎨" },

  BEAUTY: { label: "Beauty Service", icon: "💄" },
  HAIRCUT: { label: "Haircut", icon: "✂️" },
  MAKEUP: { label: "Makeup", icon: "💋" },
  SKINCARE: { label: "Skincare", icon: "🧴" },

  MASSAGE: { label: "Massage", icon: "💆" },

  PEST_CONTROL: { label: "Pest Control", icon: "🐛" },

  MOVING_HELP: { label: "Moving Help", icon: "📦" },
  PACKING: { label: "Packing Service", icon: "📦" },

  COMPUTER_REPAIR: { label: "Computer Repair", icon: "💻" },
  MOBILE_REPAIR: { label: "Mobile Repair", icon: "📱" },
  NETWORK_SETUP: { label: "Network Setup", icon: "🌐" },
};

const statusConfig = {
  pending: {
    label: "Pending",
    pillCls: "bg-neutral-200 text-neutral-700",
  },
  accepted: {
    label: "accepted",
    pillCls: "bg-black text-white",
  },
  completed: {
    label: "Completed",
    pillCls: "bg-green-600 text-white",
  },
  cancelled: {
    label: "Cancelled",
    pillCls: "bg-red-500 text-white",
  },
};

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(iso) {
  return new Date(iso).toLocaleString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function BookingCard({ booking }) {
  const [expanded, setExpanded] = useState(false);

  if (!booking) return null;

  const statusKey = booking?.status?.toLowerCase();
  const cfg = statusConfig[statusKey] || statusConfig.pending;

  const meta = skillMeta[booking?.skill] || {
    label: booking?.skill || "Service",
    icon: "🔨",
  };

  return (
    <div className="border border-neutral-200 bg-white overflow-hidden hover:shadow-md">
      {/* Header */}
      <div className="px-6 pt-5 pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-neutral-950 text-white flex items-center justify-center text-xl">
              {meta.icon}
            </div>

            <div>
              <p className="text-[10px] uppercase text-neutral-400">
                {booking.id}
              </p>

              <h3 className="text-lg font-bold">{meta.label}</h3>
            </div>
          </div>

          {/* Status */}
          <div
            className={`px-3 py-1 text-[11px] font-bold uppercase rounded ${cfg.pillCls}`}
          >
            {cfg.label}
          </div>
        </div>

        <p className="text-sm text-neutral-500 mt-3">{booking?.description}</p>

        <div className="grid grid-cols-3 gap-2 mt-4">
          <InfoTile label="Area" value={booking?.area} />
          <InfoTile label="City" value={booking?.city} />
          <InfoTile
            label="Scheduled"
            value={
              booking?.preferredDate
                ? new Date(booking.preferredDate).toLocaleDateString("en-IN")
                : "-"
            }
          />
        </div>

        <p className="text-xs text-neutral-400 mt-3">
          Submitted {booking?.createdAt ? formatDate(booking.createdAt) : "-"}
        </p>
      </div>

      {/* Expand Toggle */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-6 py-3 text-xs uppercase text-neutral-500 hover:bg-neutral-50"
      >
        {expanded ? "Hide details" : "Full details"}

        <ChevronDown
          size={16}
          className={`transition-transform ${expanded ? "rotate-180" : ""}`}
        />
      </button>

      {/* Expanded Section */}
      {expanded && (
        <div className="px-6 py-5 bg-neutral-50 border-t space-y-4">
          <div>
            <p className="text-xs uppercase text-neutral-400 mb-1">
              Full Address
            </p>

            <p className="text-sm">
              {booking?.address}, {booking?.area}, {booking?.city}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase text-neutral-400 mb-1">
              Preferred Time
            </p>

            <p className="text-sm">
              {booking?.preferredDate
                ? formatDateTime(booking.preferredDate)
                : "-"}
            </p>
          </div>

          {(statusKey === "pending" || statusKey === "confirmed") && (
            // <button className="text-red-600 text-xs font-semibold hover:text-red-700">
            //   Cancel Booking
            // </button>
            <Alert id={booking.id} />
          )}
        </div>
      )}
    </div>
  );
}
