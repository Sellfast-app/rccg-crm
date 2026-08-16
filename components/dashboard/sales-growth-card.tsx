import { growth } from "@/lib/dashboard-data";

export function SalesGrowthCard() {
  return (
    <section className="rounded-[8px] border border-[#ECEFEC] bg-white p-5">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h2 className="font-bold">Sales Count vs Revenue Growth</h2>
          <p className="text-xs text-[#A1A7A0]">An overview of your sales count and revenue growth.</p>
        </div>
        <div className="flex rounded-[8px] bg-[#F7F8F7] p-1 text-xs text-[#9DA39C]">
          {["1D", "1W", "1M", "1Y", "Max"].map((item) => (
            <button key={item} className={`rounded-[6px] px-3 py-2 ${item === "Max" ? "bg-white text-[#071706] shadow-sm" : ""}`}>
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-[330px] overflow-hidden px-1">
        <div className="absolute left-0 top-0 grid h-[252px] w-full grid-rows-6 text-xs text-[#647060]">
          {[30, 25, 20, 15, 10, 0].map((tick) => (
            <div key={tick} className="flex items-start border-b border-dashed border-[#E8EEE8]">
              <span className="w-8 -translate-y-2">{tick}</span>
            </div>
          ))}
        </div>

        <div className="ml-10 flex h-[252px] items-end justify-between gap-3">
          {growth.map((item) => (
            <div key={item.month} className="flex h-full flex-1 flex-col justify-end">
              <div className="flex h-full items-end justify-center gap-1">
                <span className="w-[34%] rounded-t-sm bg-[#E4F0FD]">
                  <span className="block rounded-t-sm bg-[#64A9F4]" style={{ height: `${Math.max(item.sales * 8.2, 1)}px` }} />
                </span>
                <span className="w-[34%] rounded-t-sm bg-[#E2F4E4]">
                  <span className="block rounded-t-sm bg-[#5DB96E]" style={{ height: `${Math.max(item.revenue * 8.2, 1)}px` }} />
                </span>
              </div>
              <p className="mt-3 text-center text-xs text-[#4A5548]">{item.month}</p>
            </div>
          ))}
        </div>

        <div className="absolute left-[23%] top-[58px] rounded-[8px] border border-[#DDE3DD] bg-white px-4 py-3 text-sm text-[#263022] shadow-lg">
          <p className="mb-3 text-[#9DA39C]">December 2025</p>
          <p><span className="text-[#64A9F4]">■</span> 12,000 <span className="text-[#4E5B4B]">• Sales Count</span></p>
          <p className="mt-2"><span className="text-[#5DB96E]">■</span> ₦27,908,000.00 <span className="text-[#4E5B4B]">• Revenue Growth</span></p>
        </div>
      </div>

      <div className="flex justify-center gap-8 text-xs text-[#A1A7A0]">
        <span><span className="text-[#64A9F4]">■</span> Sales Count</span>
        <span><span className="text-[#5DB96E]">■</span> Revenue Growth</span>
      </div>
    </section>
  );
}
