import { Bell, ChevronDown, ExternalLink, Plus, Search, Upload } from "lucide-react";
import { footerItems, navItems } from "@/lib/dashboard-data";
import { SwiftreeLogo } from "./swiftree-logo";

function RccgBadge() {
  return (
    <div className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-[6px] border border-[#DDE5DD] bg-white">
      <div className="absolute inset-1 rounded-full border-2 border-[#4FCA6A]" />
      <div className="absolute h-4 w-4 rounded-full bg-[#4DA3FF]" />
      <span className="relative text-[8px] font-black text-white">R</span>
    </div>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FCFCFC] text-[#071706]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[246px] flex-col border-r border-[#ECEFEC] bg-white lg:flex">
        <div className="flex h-[104px] items-center px-6">
          <SwiftreeLogo className="h-[46px] w-[130px]" />
        </div>

        <div className="border-y border-[#F0F1F0] px-6 py-6">
          <p className="text-sm font-semibold">Store Setup Completed 🎉</p>
          <div className="mt-5 h-1.5 rounded-full bg-[#EDF8EF]">
            <div className="h-full w-full rounded-full bg-[#4FCA6A]" />
          </div>
          <p className="mt-3 text-xs text-[#A2A9A1]">Progress: 100%</p>
        </div>

        <nav className="flex-1 space-y-4 py-5">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`relative flex h-11 w-[calc(100%-38px)] items-center gap-3 rounded-[4px] px-3 text-left text-sm transition ${
                item.active
                  ? "ml-5 bg-[#CCFFD5] text-[#4FCA6A]"
                  : "mx-5 text-[#1D261C] hover:bg-[#F7FBF7]"
              }`}
            >
              {item.active && <span className="absolute -left-5 h-11 w-1.5 rounded-r-full bg-[#4FCA6A]" />}
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="space-y-3 px-5 pb-7">
          {footerItems.map((item) => (
            <button
              key={item.label}
              className={`flex h-10 w-full items-center gap-3 rounded-[8px] px-3 text-left text-sm ${
                item.danger ? "text-[#FF3333]" : "text-[#1D261C]"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex h-[92px] items-center gap-3 border-t border-[#ECEFEC] px-6">
          <RccgBadge />
          <p className="min-w-0 flex-1 truncate text-sm font-medium">CRMBOOKSHOP</p>
          <ChevronDown className="h-4 w-4" />
        </div>
      </aside>

      <div className="lg:pl-[246px]">
        <header className="sticky top-0 z-20 flex h-[104px] items-center justify-between border-b border-[#ECEFEC] bg-white px-4 md:px-8">
          <div className="flex w-full max-w-[372px] items-center gap-3 rounded-[8px] border border-[#ECEFEC] bg-white px-4 py-3 text-[#9EA49D]">
            <input className="w-full border-none bg-transparent text-sm outline-none placeholder:text-[#A7ADA6]" placeholder="Search..." />
            <Search className="h-4 w-4" />
          </div>

          <div className="flex items-center gap-5">
            <button className="relative hidden text-[#071706] sm:block">
              <Bell className="h-5 w-5" />
              <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-[#FF172E]" />
            </button>
            <button className="inline-flex h-10 items-center gap-2 rounded-full bg-[#F3F4F3] px-4 text-sm font-semibold">
              Visit Your Storefront
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>
        </header>

        <main className="soft-scrollbar mx-auto max-w-[1320px] px-4 py-9 md:px-8">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h1 className="text-2xl font-bold tracking-normal">Overview</h1>
            <div className="flex gap-3">
              <button className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-[#E4E7E4] bg-white px-4 text-sm font-medium">
                <Upload className="h-4 w-4" />
                Export
              </button>
              <button className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[#4FCA6A] px-4 text-sm font-medium text-white">
                <Plus className="h-4 w-4" />
                Add Product
              </button>
            </div>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
