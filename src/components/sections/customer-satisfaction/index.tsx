import {
  AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer
} from "recharts";

import { satisfactionData } from '../../../data/index'

function CustomerSatisfaction() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <h2 className="font-bold text-gray-800 mb-4">Customer Satisfaction</h2>
      <ResponsiveContainer width="100%" height={170}>
        <AreaChart data={satisfactionData} margin={{ top: 4, right: 8, left: -28, bottom: 0 }}>
          <defs>
            <linearGradient id="curGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="m" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
          <Area type="monotone" dataKey="last" stroke="#94a3b8" strokeWidth={2} fill="none" dot={{ r: 4, fill: "#94a3b8" }} name="Last Month" />
          <Area type="monotone" dataKey="cur" stroke="#10b981" strokeWidth={2} fill="url(#curGrad)" dot={{ r: 4, fill: "#10b981" }} name="This Month" />
        </AreaChart>
      </ResponsiveContainer>
      <div className="flex items-center justify-around mt-3 text-xs text-gray-500">
        <span>← Last Month <span className="font-bold text-gray-700">$3,004</span></span>
        <span>This Month → <span className="font-bold text-gray-700">$4,504</span></span>
      </div>
    </div>
  );
}


export default CustomerSatisfaction;
