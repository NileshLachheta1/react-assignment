import {
    BarChart, Bar,
    XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer
} from "recharts";

import { targetData } from '../../../data/index'

function TargetVsReality() {
    return (
        <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h2 className="font-bold text-gray-800 mb-4">Target vs Reality</h2>
            <ResponsiveContainer width="100%" height={130}>
                <BarChart data={targetData} margin={{ top: 4, right: 8, left: -28, bottom: 0 }} barSize={9}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="m" tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 9, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
                    <Bar dataKey="reality" fill="#34d399" radius={[4, 4, 0, 0]} name="Reality Sales" />
                    <Bar dataKey="target" fill="#fbbf24" radius={[4, 4, 0, 0]} name="Target Sales" />
                </BarChart>
            </ResponsiveContainer>
            <div className="mt-3 flex flex-col gap-1.5 text-xs">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded bg-green-400 inline-block" />
                        <span className="text-gray-500">Reality Sales <span className="text-gray-400 text-[10px]">Global</span></span>
                    </div>
                    <span className="font-bold text-green-500">8,823</span>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded bg-yellow-400 inline-block" />
                        <span className="text-gray-500">Target Sales <span className="text-gray-400 text-[10px]">Commercial</span></span>
                    </div>
                    <span className="font-bold text-yellow-500">12,122</span>
                </div>
            </div>
        </div>
    );
}


export default TargetVsReality