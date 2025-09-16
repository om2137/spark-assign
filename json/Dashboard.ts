export const data = [
  { name: "Jan", income: 3000, momGrowth: 20 },
  { name: "Feb", income: 4000, momGrowth: 40 },
  { name: "Mar", income: 7000, momGrowth: -10 },
  { name: "Apr", income: 3500, momGrowth: -20 },
  { name: "May", income: 6000, momGrowth: 60 },
  { name: "Jun", income: 1000, momGrowth: -80 },
];

export const invoices = [
  { label: "Client Name", amount: "₹1,25,000", due: "2024-06-15", status: "Update Status" },
  { label: "Client Name", amount: "₹1,25,000", due: "2024-06-15", status: "Unpaid" },
  { label: "Income Trend", amount: "₹1,25,000", due: "2024-06-15", status: "Disputed" },
  { label: "Income Trend", amount: "₹1,25,000", due: "2024-06-15", status: "Paid" },
  { label: "Income Trend", amount: "₹1,25,000", due: "2024-06-15", status: "Paid" },
  { label: "Income Trend", amount: "₹1,25,000", due: "2024-06-15", status: "Partially Paid" },
  { label: "Income Trend", amount: "₹1,25,000", due: "2024-06-15", status: "Overdue" },
  { label: "Income Trend", amount: "₹1,25,000", due: "2024-06-15", status: "Awaited" },
  { label: "Income Trend", amount: "₹1,25,000", due: "2024-06-15", status: "Draft" },
  { label: "Income Trend", amount: "₹1,25,000", due: "2024-06-15", status: "Paid" },
];

export const statusColors: Record<string, string> = {
  "Update Status": "bg-purple-600 text-white",
  Unpaid: "bg-gray-200 text-gray-500",
  Disputed: "bg-red-200 text-red-500 border border-red-200",
  Paid: "bg-green-200 text-green-500 border border-green-200",
  "Partially Paid": "bg-yellow-50 text-yellow-500 border border-yellow-50",
  Overdue: "bg-red-200 text-red-500 border border-red-200",
  Awaited: "bg-yellow-50 text-yellow-500 border border-yellow-50",
  Draft: "bg-gray-200 text-gray-500",
};