import {
  BarChart3,
  Box,
  ChartPie,
  Clock3,
  Grid2X2,
  LogOut,
  Package,
  PackageCheck,
  Plus,
  Settings,
  ShoppingBag,
  Star,
  WalletCards,
} from "lucide-react";

export const navItems = [
  { label: "Overview", icon: Grid2X2, active: true },
  { label: "Products", icon: Package },
  { label: "Orders", icon: ShoppingBag },
  { label: "Analytics", icon: ChartPie },
  { label: "Payouts", icon: WalletCards },
];

export const footerItems = [
  { label: "Settings", icon: Settings },
  { label: "Logout", icon: LogOut, danger: true },
];

export const stats = [
  { label: "Total Sales", value: "22,000", change: "+12.5% from last month", tone: "green", icon: Plus, active: true, sparkline: [9, 14, 13, 24, 22, 32, 30, 36, 20, 26] },
  { label: "Total Products", value: "40", change: "+8.2% from last month", tone: "violet", icon: Box, sparkline: [7, 12, 10, 20, 18, 30, 28, 34, 18, 23] },
  { label: "Total Orders", value: "22,000", change: "+14.2% from last month", tone: "orange", icon: ShoppingBag, sparkline: [8, 13, 11, 24, 20, 31, 29, 35, 19, 25] },
  { label: "Total Revenue", value: "₦50,670,908.76", change: "+12.8% from last month", tone: "blue", icon: WalletCards, sparkline: [8, 13, 12, 25, 22, 33, 31, 38, 20, 27] },
  { label: "Cancelled Orders", value: "662", change: "-2.1% from last month", tone: "red", icon: Package, negative: true, sparkline: [5, 9, 8, 16, 14, 28, 27, 33, 18, 21] },
  { label: "Pending Orders", value: "548", change: "+7.2% from last month", tone: "yellow", icon: PackageCheck, sparkline: [6, 11, 9, 20, 18, 30, 29, 35, 17, 22] },
  { label: "Completed Orders", value: "20,790", change: "+16.4% from last month", tone: "mint", icon: PackageCheck, sparkline: [7, 13, 10, 22, 19, 32, 30, 37, 21, 25] },
  { label: "Average Store Rating", value: "4.6 /5.0", change: "+0.3% from last month", tone: "pink", icon: Star, sparkline: [7, 13, 11, 22, 20, 31, 30, 36, 22, 27] },
];

export const growth = [
  { month: "Nov", sales: 1, revenue: 8 },
  { month: "Dec", sales: 11, revenue: 28 },
  { month: "Jan", sales: 2, revenue: 10 },
  { month: "Feb", sales: 2, revenue: 10 },
  { month: "Mar", sales: 10, revenue: 9 },
  { month: "Apr", sales: 8, revenue: 12 },
  { month: "May", sales: 0, revenue: 0 },
  { month: "Jun", sales: 0, revenue: 0 },
  { month: "Jul", sales: 0, revenue: 0 },
  { month: "Aug", sales: 0, revenue: 0 },
  { month: "Sep", sales: 0, revenue: 0 },
  { month: "Oct", sales: 0, revenue: 0 },
];

export const orders = [
  { id: "#ORD12345", customer: "Howard .J. Franklin", country: "United Kingdom", date: "20/4/26 08:45:26AM", total: "₦5,000", status: "Completed" },
  { id: "#ORD12346", customer: "Andersoon Kurshika Smith", country: "United Kingdom", date: "19/4/26 12:20:12AM", total: "₦24,500", status: "Pending" },
  { id: "#ORD12347", customer: "Ogbonna Michael Chinedum", country: "Nigeria", date: "19/4/26 11:50:05PM", total: "₦7,000", status: "Shipped" },
  { id: "#ORD12348", customer: "Faith Adedewale", country: "Nigeria", date: "19/4/26 08:23:10PM", total: "₦3,500", status: "Processing" },
  { id: "#ORD12349", customer: "Karen Justina Siegel", country: "Australia", date: "19/4/26 06:15:44PM", total: "₦25,000", status: "Cancelled" },
  { id: "#ORD12350", customer: "Cassandra .J. Hummin", country: "United Kingdom", date: "19/4/26 02:34:24PM", total: "₦122,340", status: "Completed" },
];

export const toneClasses: Record<string, { bg: string; text: string; line: string; fill: string; border?: string }> = {
  green: { bg: "bg-[#D8FCDC]", text: "text-[#27AF4C]", line: "#58D876", fill: "rgba(88, 216, 118, .12)", border: "border-[#4FCA6A]" },
  violet: { bg: "bg-[#F0EAFE]", text: "text-[#8B5CF6]", line: "#A084FF", fill: "rgba(160, 132, 255, .14)" },
  orange: { bg: "bg-[#FFF0E8]", text: "text-[#FF8B3D]", line: "#FF9347", fill: "rgba(255, 147, 71, .14)" },
  blue: { bg: "bg-[#E5EAFF]", text: "text-[#5272FF]", line: "#5B7CFF", fill: "rgba(91, 124, 255, .14)" },
  red: { bg: "bg-[#FFE3E3]", text: "text-[#F3484E]", line: "#F3484E", fill: "rgba(243, 72, 78, .13)" },
  yellow: { bg: "bg-[#FFF6D6]", text: "text-[#D8A900]", line: "#F1C53A", fill: "rgba(241, 197, 58, .14)" },
  mint: { bg: "bg-[#DDFBF1]", text: "text-[#21C8A2]", line: "#26D7B1", fill: "rgba(38, 215, 177, .14)" },
  pink: { bg: "bg-[#FFE2F1]", text: "text-[#F33E97]", line: "#F853A6", fill: "rgba(248, 83, 166, .13)" },
};

export const statusStyles: Record<string, string> = {
  Completed: "border-[#9AEF7F] bg-[#EAFDE7] text-[#344333] before:bg-[#59F01F]",
  Pending: "border-[#FFD99C] bg-[#FFF7EC] text-[#554633] before:bg-[#FFB033]",
  Shipped: "border-[#95D6FF] bg-[#EAF7FF] text-[#304354] before:bg-[#23A8FF]",
  Processing: "border-[#EDA3FF] bg-[#FDEBFF] text-[#493154] before:bg-[#C02BFF]",
  Cancelled: "border-[#D1D1D1] bg-[#F0F0F0] text-[#474747] before:bg-[#B4B4B4]",
};

export const topIcons = { Bell: Clock3, Export: BarChart3 };
