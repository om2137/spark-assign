// components/IncomeTrendChart.tsx
"use client";

import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface DataPoint {
  name: string;
  income: number;
  momGrowth: number;
}

interface Props {
  data: DataPoint[];
}

export default function IncomeTrendChart({ data }: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-1 mb-4 border border-gray-300">
      <p className="w-[90%] text-gray-600 mb-2 p-2">
        Income Trend
        <br />
        <span className="text-sm text-gray-400">
          Your monthly income and growth for the last 6 months.
        </span>
      </p>
      <div className="h-80 sm:h-96 p-1 xl:px-10 text-purple-950">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ dy: 14 }} />
            <YAxis yAxisId="left" tickCount={5} />
            <YAxis yAxisId="right" orientation="right" tickCount={5} stroke="#b91c1c" />
            <Tooltip />
            <Legend wrapperStyle={{ paddingTop: "8px" }} />
            <Bar yAxisId="left" dataKey="income" fill="#a855f7" radius={6} />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="momGrowth"
              dot={false}
              stroke="#b91c1c"
              strokeWidth={2}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
