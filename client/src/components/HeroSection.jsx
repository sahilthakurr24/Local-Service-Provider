import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function HeroSection() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getCategories() {
      try {
        const res = await axios.get("/api/category/categories");
        setCategories(res.data.data);
      } catch (error) {
        console.error("Failed to fetch categories", error);
      } finally {
        setIsLoading(false);
      }
    }
    getCategories();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-24 pb-16 font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
        <div className="flex flex-col z-10 w-full max-w-xl mx-auto lg:mx-0">
          <h1 className="text-5xl sm:text-6xl lg:text-[64px] font-extrabold leading-[1.05] text-slate-900 tracking-tight text-center lg:text-left">
            Home services <br />
            <span className="text-slate-700">at your doorstep</span>
          </h1>

          <div className="bg-white rounded-[24px] p-6 sm:p-8 mt-10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)] border border-slate-100">
            <h2 className="text-lg font-semibold text-slate-800 mb-6 text-center lg:text-left">
              What are you looking for?
            </h2>

            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {isLoading
                ? Array.from({ length: 6 }).map((_, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center gap-2.5 p-3 rounded-xl bg-gray-50 border border-transparent"
                    >
                      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gray-200 rounded-xl animate-pulse"></div>
                      <div className="w-16 h-3 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                  ))
                : categories.map((category) => (
                    <Link
                      key={category.id}
                      to={`/service/${category.slug}`}
                      className="group flex flex-col items-center gap-2.5 p-3 rounded-xl bg-gray-50 border border-transparent hover:border-gray-300 hover:bg-white hover:shadow-md transition-all duration-200 cursor-pointer"
                    >
                      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                        <img
                          src={category.image_url}
                          alt={category.name}
                          className="w-10 h-10 sm:w-12 sm:h-12 object-contain transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                      <p className="text-[11px] sm:text-xs text-center text-gray-600 font-medium leading-tight group-hover:text-gray-900 transition-colors">
                        {category.name}
                      </p>
                    </Link>
                  ))}
            </div>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-8 mt-10 text-sm font-medium text-slate-600 divide-x divide-slate-200">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-8 h-8 bg-amber-50 rounded-full">
                <svg
                  className="w-4 h-4 text-amber-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <div>
                <span className="font-bold text-slate-900 text-base block leading-none mb-1">
                  0
                </span>
                <span className="text-xs text-slate-500">Service Rating</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pl-8">
              <div className="flex items-center justify-center w-8 h-8 bg-blue-50 rounded-full">
                <svg
                  className="w-4 h-4 text-blue-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <span className="font-bold text-slate-900 text-base block leading-none mb-1">
                  0
                </span>
                <span className="text-xs text-slate-500">
                  Customers Globally
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex justify-end w-full pl-8">
          <div className="relative w-full max-w-[540px]">
            <div className="absolute inset-0 bg-slate-100 rounded-[32px] transform translate-x-4 translate-y-4 -z-10"></div>

            <img
              src="https://www.urbancompany.com/img?quality=90&format=auto/dpr_2,fl_progressive:steep,q_auto:low,f_auto,c_limit/images/growth/home-screen/1696852847761-574450.jpeg"
              alt="Professional Home Services"
              className="rounded-[32px] w-full h-auto object-cover shadow-2xl relative z-10 border-4 border-white"
            />

            <div className="absolute -bottom-6 -left-6 z-20 bg-white/95 backdrop-blur-xl border border-gray-100 rounded-2xl shadow-[0_12px_40px_-10px_rgba(0,0,0,0.15)] p-3.5 pr-5 flex items-center gap-3.5 transition-transform duration-300 hover:-translate-y-1 cursor-default">
              <div className="w-11 h-11 rounded-full bg-gray-900 flex items-center justify-center  shadow-md">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div className="flex flex-col">
                <p className="text-[13px] font-bold text-gray-900 tracking-tight leading-tight">
                  Verified Pros
                </p>
                <p className="text-[11px] font-medium text-gray-500 mt-0.5 leading-tight">
                  Background checked
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}