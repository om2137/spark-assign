// components/EarningsSummary.tsx
"use client";

import { useEffect, useState } from "react";

interface Earnings {
  total: number;
  awaited: number;
  overdue: number;
}

interface Props {
  period: string;
}

export default function EarningsSummary({ period }: Props) {
  const [earnings, setEarnings] = useState<Earnings>({
    total: 0,
    awaited: 0,
    overdue: 0,
  });

  // Simulate fetching data based on period
  const fetchEarnings = (selectedPeriod: string): Earnings => {
    switch (selectedPeriod) {
      case "1Month":
        return { total: 125000, awaited: 25000, overdue: 25000 };
      case "3Months":
        return { total: 350000, awaited: 75000, overdue: 50000 };
      case "1Year":
        return { total: 1500000, awaited: 200000, overdue: 100000 };
      default:
        return { total: 125000, awaited: 25000, overdue: 25000 };
    }
  };

  useEffect(() => {
    setEarnings(fetchEarnings(period));
  }, [period]);

  return (
    <div className="flex flex-col lg:flex-row  mb-4 text-left">
      {/* Total Earnings */}
      <div className="lg:w-1/2 p-2">
      <div className=" bg-white rounded-xl shadow p-4 border border-gray-300 flex-1 ">
        <p className="text-sm text-gray-500 pb-1">Total Earnings</p>
        <p className="font-bold text-xl text-purple-600">
          ${earnings.total.toLocaleString()}
        </p>
      </div>
      </div>

      {/* Awaited & Overdue */}
      <div className="lg:w-1/2 grid grid-cols-2 lg:grid-cols-2 gap-3 flex-1 p-2">
        <div className="bg-white rounded-xl shadow p-4 border border-gray-300">
          <p className="text-sm text-gray-500">Payment Awaited</p>
          <p className="font-bold text-lg text-purple-600">
            ${earnings.awaited.toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 border border-gray-300">
          <p className="text-sm text-gray-500">Payment Overdue</p>
          <p className="font-bold text-lg text-purple-600">
            ${earnings.overdue.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}
