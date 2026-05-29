import {
  LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer
} from "recharts";

import { visitorData } from '../../../data/index'


function VisitorInsights() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <h2 className="font-bold text-gray-800 mb-4">Visitor Insights</h2>
      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={visitorData} margin={{ top: 4, right: 8, left: -28, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
          <Line type="monotone" dataKey="loyal" stroke="#f87171" strokeWidth={2} dot={false} name="Loyal Customers" />
          <Line type="monotone" dataKey="new" stroke="#818cf8" strokeWidth={2} dot={false} name="New Customers" />
          <Line type="monotone" dataKey="unique" stroke="#34d399" strokeWidth={2} dot={false} name="Unique Customers" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}


export default VisitorInsights;

