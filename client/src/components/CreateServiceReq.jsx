import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect } from "react";
import { supabase } from "@/helper/supabase";
import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";

const providerSkills = [
  "home_cleaning",
  "deep_cleaning",
  "bathroom_cleaning",

  "plumbing",
  "pipe_repair",
  "water_leakage",

  "smart_locks",
  "painting_waterproofing",

  "electrical",
  "wiring",
  "fan_installation",
  "light_fixture",

  "ac_repair",
  "ac_installation",
  "refrigerator_repair",
  "washing_machine_repair",

  "carpentry",
  "furniture_repair",
  "door_installation",

  "painting",

  "beauty",
  "haircut",
  "makeup",
  "skincare",

  "massage",

  "pest_control",

  "moving_help",
  "packing",

  "computer_repair",
  "mobile_repair",
  "network_setup",
];

const skillLabels = {
  home_cleaning: "Home Cleaning",
  deep_cleaning: "Deep Cleaning",
  bathroom_cleaning: "Bathroom Cleaning",

  plumbing: "Plumbing",
  pipe_repair: "Pipe Repair",
  water_leakage: "Water Leakage",

  smart_locks: "Smart Locks",
  painting_waterproofing: "Painting Waterproofing",

  electrical: "Electrical",
  wiring: "Wiring",
  fan_installation: "Fan Installation",
  light_fixture: "Light Fixture",

  ac_repair: "AC Repair",
  ac_installation: "AC Installation",
  refrigerator_repair: "Refrigerator Repair",
  washing_machine_repair: "Washing Machine Repair",

  carpentry: "Carpentry",
  furniture_repair: "Furniture Repair",
  door_installation: "Door Installation",

  painting: "Painting",

  beauty: "Beauty",
  haircut: "Haircut",
  makeup: "Makeup",
  skincare: "Skincare",

  massage: "Massage",

  pest_control: "Pest Control",

  moving_help: "Moving Help",
  packing: "Packing",

  computer_repair: "Computer Repair",
  mobile_repair: "Mobile Repair",
  network_setup: "Network Setup",
};

const serviceRequestValidation = z.object({
  skill: z.enum(providerSkills, {
    required_error: "Please select a service type",
  }),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description too long"),
  city: z.string().min(2, "City is required").max(100),
  address: z.string().min(5, "Address is required").max(500),
  area: z.string().min(5, "Area is required").max(500),
  preferredDate: z
    .string()
    .min(1, "Preferred date is required")
    .refine(
      (val) => {
        const d = new Date(val);
        return !isNaN(d.getTime()) && d > new Date();
      },
      { message: "Preferred date must be in the future" },
    ),
});

function getMinDatetime() {
  const now = new Date();
  now.setMinutes(now.getMinutes() + 5);
  return now.toISOString().slice(0, 16);
}

// ─── Shared input className
const inputCls =
  "h-[46px] rounded-none border border-neutral-300 bg-white text-black text-sm px-3.5 " +
  "focus:border-black focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 " +
  "focus-visible:outline-none hover:border-neutral-500 transition-colors w-full placeholder:text-neutral-400";

export default function ServiceRequestPage() {
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(null);
  //   const [response, setResponse] = useState(null);

  function formatWord(word) {
    if (!word || typeof word !== "string") return "";
    return word[0].toUpperCase() + word.slice(1).toLowerCase();
  }
  const form = useForm({
    resolver: zodResolver(serviceRequestValidation),
    defaultValues: {
      skill: "",
      description: "",
      city: "",
      address: "",
      area: "",
      preferredDate: "",
    },
  });
  useEffect(() => {
    const fetchToken = async () => {
      const response = await supabase.auth.getSession();
      setToken(response.data.session.access_token);
    };

    fetchToken();
  }, []);

  const descLen = form.watch("description")?.length ?? 0;

  async function onSubmit(values) {
    setLoading(true);
    values.skill = values.skill.toUpperCase();
    values.preferredDate = new Date(values.preferredDate).toISOString();
    console.log(values);
    try {
      const response = await axios.post("/api/service/create-service", values, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(response.data.message);
      toast.success(response.data.message);
    } catch (error) {
      console.log(error.response?.data.message);
      const err = error.response?.data.message ?? "Something went wrong!!";
      toast.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white flex justify-center px-4 py-16">
      <div className="w-full max-w-[600px]">
        {/* Page Header */}
        <div className="mb-8">
          <p
            className="text-[11px] font-medium tracking-[0.18em] uppercase text-neutral-400 mb-3.5"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Service Request
          </p>
          <h1
            className="text-[44px] font-bold text-black leading-[1.1] tracking-tight mb-3.5"
            style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
          >
            Book a Professional
          </h1>
          <p className="text-[15px] text-neutral-500 leading-relaxed">
            Fill in the details below. Your request will be matched with a
            verified local provider.
          </p>
        </div>

        {/* Rule */}
        <div className="border-t-2 border-black mb-10" />

        {/* Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-7">
            {/* Service Type */}
            <FormField
              control={form.control}
              name="skill"
              render={({ field }) => (
                <FormItem>
                  <FormLabel
                    className="block text-[11px] font-semibold tracking-widest uppercase text-black mb-2"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    Service Type <span>*</span>
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="h-[46px] rounded-none border border-neutral-300 bg-white text-sm text-black focus:border-black focus:ring-0 focus-visible:ring-0 focus-visible:outline-none hover:border-neutral-500 transition-colors w-full ">
                        <SelectValue placeholder="Select a service…" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="rounded-none border border-black bg-white shadow-[4px_4px_0px_#000]">
                      {providerSkills.map((skill) => (
                        <SelectItem
                          key={skill}
                          value={skill}
                          className="rounded-none text-sm cursor-pointer focus:bg-neutral-100 focus:text-black"
                        >
                          {skillLabels[skill]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-[12px] text-black font-medium border-l-2 border-black pl-2 mt-1.5" />
                </FormItem>
              )}
            />

            {/* Description */}
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel
                    className="block text-[11px] font-semibold tracking-widest uppercase text-black mb-2"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    Issue Description <span>*</span>
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Textarea
                        onChange={(e) => {
                          const formatted = formatWord(e.target.value);
                          field.onChange(formatted);
                        }}
                        {...field}
                        placeholder="Describe the problem — when it started, what you've tried, any relevant context…"
                        rows={5}
                        maxLength={1000}
                        className="rounded-none border border-neutral-300 bg-white text-black text-sm px-3.5 py-3 pb-7 focus:border-black focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none hover:border-neutral-500 transition-colors resize-y w-full placeholder:text-neutral-400"
                      />
                      <span
                        className="absolute bottom-2.5 right-3 text-[11px] text-neutral-300 pointer-events-none"
                        style={{ fontFamily: "'DM Mono', monospace" }}
                      >
                        {descLen}/1000
                      </span>
                    </div>
                  </FormControl>
                  <FormMessage className="text-[12px] text-black font-medium border-l-2 border-black pl-2 mt-1.5" />
                </FormItem>
              )}
            />

            {/* City + Area */}
            <div className="grid grid-cols-2 gap-5">
              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel
                      className="block text-[11px] font-semibold tracking-widest uppercase text-black mb-2"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      City <span>*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        onChange={(e) =>
                          field.onChange(formatWord(e.target.value))
                        }
                        placeholder="e.g. Mumbai"
                        className={inputCls}
                      />
                    </FormControl>
                    <FormMessage className="text-[12px] text-black font-medium border-l-2 border-black pl-2 mt-1.5" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="area"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel
                      className="block text-[11px] font-semibold tracking-widest uppercase text-black mb-2"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      Area / Locality <span>*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="e.g. Bandra West"
                        onChange={(e) =>
                          field.onChange(formatWord(e.target.value))
                        }
                        className={inputCls}
                      />
                    </FormControl>
                    <FormMessage className="text-[12px] text-black font-medium border-l-2 border-black pl-2 mt-1.5" />
                  </FormItem>
                )}
              />
            </div>

            {/* Address */}
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel
                    className="block text-[11px] font-semibold tracking-widest uppercase text-black mb-2"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    Street Address <span>*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      onChange={(e) =>
                        field.onChange(formatWord(e.target.value))
                      }
                      placeholder="House / flat no., building, street name"
                      className={inputCls}
                    />
                  </FormControl>
                  <FormMessage className="text-[12px] text-black font-medium border-l-2 border-black pl-2 mt-1.5" />
                </FormItem>
              )}
            />

            {/* Preferred Date */}
            <FormField
              control={form.control}
              name="preferredDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel
                    className="block text-[11px] font-semibold tracking-widest uppercase text-black mb-2"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    Preferred Date & Time <span>*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="datetime-local"
                      min={getMinDatetime()}
                      className={inputCls + " [color-scheme:light]"}
                    />
                  </FormControl>
                  <FormMessage className="text-[12px] text-black font-medium border-l-2 border-black pl-2 mt-1.5" />
                </FormItem>
              )}
            />

            {/* Privacy note */}
            <div className="flex items-start gap-2 text-[12px] text-neutral-400 leading-relaxed">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-0.5 shrink-0"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              Your address is only shared with the assigned provider after
              confirmation.
            </div>

            {/* Divider */}
            <div className="border-t border-neutral-200" />

            {/* Actions */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => form.reset()}
                className="text-[13px] text-neutral-400 underline underline-offset-4 hover:text-black transition-colors cursor-pointer bg-transparent border-none"
              >
                Clear Form
              </button>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 h-12 px-7 bg-black text-white text-[14px] font-semibold tracking-wide border-none cursor-pointer hover:bg-neutral-900 hover:shadow-[4px_4px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:shadow-none transition-all duration-150"
              >
                <span className="flex items-center justify-center min-w-[120px]">
                  {loading ? (
                    <Loader className="animate-spin h-5 w-5" />
                  ) : (
                    "Submit Request"
                  )}
                </span>

                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </form>
        </Form>

        {/* Trust bar */}
        <div
          className="flex items-center gap-3 mt-12 pt-6 border-t border-neutral-100 text-[11px] text-neutral-300 tracking-wide flex-wrap"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          <span className="w-1 h-1 rounded-full bg-neutral-300 inline-block" />
          <span>Background-verified providers</span>
          <span className="w-1 h-1 rounded-full bg-neutral-300 inline-block" />
          <span>Response within 2 hours</span>
          <span className="w-1 h-1 rounded-full bg-neutral-300 inline-block" />
          <span>Satisfaction guarantee</span>
        </div>
      </div>
    </div>
  );
}
