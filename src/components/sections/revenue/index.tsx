import {
    BarChart, Bar,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend,
    ResponsiveContainer
} from "recharts";

import {revenueData} from '../../../data/index'

function TotalRevenue() {
    return (
        <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-gray-800 mb-4">Total Revenue</h2>
            <ResponsiveContainer width="100%" height={170}>
                <BarChart data={revenueData} margin={{ top: 4, right: 8, left: -28, bottom: 0 }} barSize={10}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                    <Tooltip formatter={(v: any) => `$${(v / 1000).toFixed(0)}k`} contentStyle={{ borderRadius: 10, fontSize: 12 }} />
                    <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="online" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Online Sales" />
                    <Bar dataKey="offline" fill="#34d399" radius={[4, 4, 0, 0]} name="Offline Sales" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}


export default TotalRevenue;