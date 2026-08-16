"use client";

import { ChevronDown } from "lucide-react";
import dynamic from "next/dynamic";

const CustomerCountryMap = dynamic(
  () => import("./customer-country-map").then((module) => module.CustomerCountryMap),
  {
    ssr: false,
    loading: () => <div className="h-[338px] bg-[#F2F2F2]" />,
  }
);

export function CountryCard() {
  return (
    <section className="overflow-hidden rounded-[8px] border border-[#ECEFEC] bg-white">
      <div className="flex items-start justify-between p-5">
        <div>
          <h2 className="font-bold">Customer by Country</h2>
          <p className="text-xs text-[#A1A7A0]">Your best performing products this month.</p>
        </div>
        <button className="inline-flex items-center gap-3 rounded-[6px] border border-[#EDF0ED] px-3 py-2 text-sm">
          Today
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>

      <CustomerCountryMap />
    </section>
  );
}
