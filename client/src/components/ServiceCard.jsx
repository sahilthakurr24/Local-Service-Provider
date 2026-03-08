import { Button } from "./ui/button";
import { Link } from "react-router-dom";

export default function ServiceCard({ service, index }) {
  return (
    <div
      className="group bg-white border border-gray-200/80 rounded-2xl overflow-hidden hover:shadow-[0_8px_40px_rgba(0,0,0,0.10)] hover:-translate-y-1 transition-all duration-300"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-gray-100">
        {service.image_url ? (
          <img
            src={service.image_url}
            alt={service.name}
            loading="lazy"
            className="w-full h-full object-cover  group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300 text-5xl">
            🛠️
          </div>
        )}
        {/* Badge */}
        {service.is_popular && (
          <div className="absolute top-3 left-3 bg-black text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg">
            Popular
          </div>
        )}
        {service.discount && (
          <div className="absolute top-3 right-3 bg-white border border-gray-200 text-gray-900 text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-sm">
            {service.discount}% OFF
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="text-sm font-bold text-gray-900 leading-snug mb-1.5 group-hover:text-black transition-colors">
          {service.name}
        </h3>
        <p className="text-xs text-gray-400 leading-relaxed line-clamp-2 mb-4">
          {service.description ||
            "Professional service at your doorstep by verified experts."}
        </p>

        {/* Meta row */}
        <div className="flex items-center gap-3 mb-4">
          {service.rating && (
            <div className="flex items-center gap-1">
              <span className="text-xs">⭐</span>
              <span className="text-xs font-semibold text-gray-700">
                {service.rating}
              </span>
              {service.review_count && (
                <span className="text-xs text-gray-400">
                  ({service.review_count})
                </span>
              )}
            </div>
          )}
          {service.duration && (
            <>
              <span className="w-1 h-1 rounded-full bg-gray-300" />
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <span>🕐</span>
                {service.duration}
              </div>
            </>
          )}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            {service.original_price && (
              <p className="text-xs text-gray-400 line-through leading-none">
                ₹{service.original_price}
              </p>
            )}
            <p className="text-base font-extrabold text-gray-950 leading-tight">
              {service.basePrice ? `₹${service.basePrice}` : "View Pricing"}
            </p>
          </div>
          <Link to={`/service-req/${service.slug}`}>
            <Button className="text-xs font-bold text-white bg-gray-950 hover:bg-gray-700 px-4 py-2.5 rounded-xl transition-colors duration-200 cursor-pointer">
              Book Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
