import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { orders, statusStyles } from "@/lib/dashboard-data";

export function RecentOrders() {
  return (
    <section className="rounded-[8px] border border-[#ECEFEC] bg-white p-5">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h2 className="font-bold">Recent Orders</h2>
          <p className="text-xs text-[#A1A7A0]">An overview of your most recent orders.</p>
        </div>
        <div className="flex items-center gap-5 text-sm">
          <button className="flex h-8 w-9 items-center justify-center rounded-[6px] bg-[#F3F4F3] text-[#A8AEA7]">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span>1</span>
          <span className="text-[#A8AEA7]">2</span>
          <span className="text-[#A8AEA7]">...</span>
          <span className="text-[#A8AEA7]">5</span>
          <button className="flex h-8 w-9 items-center justify-center rounded-[6px] border border-[#ECEFEC]">
            <ChevronRight className="h-4 w-4" />
          </button>
          <button className="flex items-center gap-2 font-medium text-[#4FCA6A]">
            View All
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-[#F5F5F5] text-[#A1A7A0]">
              {["Order ID", "Customer", "Country", "Date", "Total", "Status", "Actions"].map((heading) => (
                <th key={heading} className="px-3 py-4 font-semibold">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-[#F3F4F3] last:border-b-0">
                <td className="px-3 py-5 font-medium text-[#4FCA6A] underline">{order.id}</td>
                <td className="px-3 py-5 font-medium">{order.customer}</td>
                <td className="px-3 py-5">{order.country}</td>
                <td className="px-3 py-5">{order.date}</td>
                <td className="px-3 py-5 font-medium">{order.total}</td>
                <td className="px-3 py-5">
                  <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 before:h-2 before:w-2 before:rounded-full ${statusStyles[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-3 py-5">
                  <MoreHorizontal className="h-5 w-5" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
