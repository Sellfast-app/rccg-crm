import { ChevronDown, MapPin, Minus, Plus } from "lucide-react";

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

      <div className="relative h-[338px] bg-[#F2F2F2]">
        <div className="absolute inset-0 opacity-80">
          <div className="absolute left-[2%] top-[7%] h-[150px] w-[170px] rounded-[45%_60%_55%_50%] bg-white" />
          <div className="absolute left-[27%] top-[6%] h-[230px] w-[205px] rounded-[58%_42%_55%_45%] bg-white" />
          <div className="absolute left-[57%] top-[-8%] h-[420px] w-[260px] rotate-[-16deg] rounded-[45%_60%_55%_50%] bg-white" />
          <div className="absolute right-[-3%] top-[2%] h-[310px] w-[180px] rotate-[12deg] rounded-[55%_40%_50%_60%] bg-white" />
          <div className="absolute left-[66%] top-[3%] h-[235px] w-[70px] border-4 border-[#F2F2F2] bg-transparent" />
        </div>

        <div className="absolute left-[50%] top-[42%] h-20 w-28 -translate-x-1/2">
          <div className="absolute left-2 top-8 h-5 w-3 rotate-[23deg] rounded-sm bg-[#37AF52]" />
          <div className="absolute left-4 top-4 h-9 w-7 rotate-[11deg] rounded-[12px] bg-[#37AF52]" />
          <div className="absolute left-9 top-10 h-8 w-10 rotate-[-8deg] rounded-[9px] bg-[#37AF52]" />
          <div className="absolute left-8 top-0 h-5 w-4 rotate-[25deg] rounded-sm bg-[#37AF52]" />
          <MapPin className="absolute left-11 top-7 h-12 w-12 fill-[#FFA733] text-[#FFA733]" />
          <span className="absolute bottom-[-2px] left-[-44px] rounded bg-white px-1 py-0.5 text-[8px] font-semibold text-[#4FCA6A] shadow-sm">
            UNITED KINGDOM - 124 Customers | 40 Products
          </span>
        </div>

        <div className="absolute bottom-5 right-5 overflow-hidden rounded-[6px] shadow-md">
          <button className="flex h-9 w-9 items-center justify-center bg-[#052004] text-white">
            <Plus className="h-4 w-4" />
          </button>
          <button className="flex h-9 w-9 items-center justify-center border-t border-[#E5E8E5] bg-white text-[#071706]">
            <Minus className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
