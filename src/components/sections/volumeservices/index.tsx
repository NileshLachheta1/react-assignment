import {
  BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer
} from "recharts";

import { volumeData } from '../../../data/index'

function VolumeVsService() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <h2 className="font-bold text-gray-800 mb-4">Volume vs Service Level</h2>
      <ResponsiveContainer width="100%" height={130}>
        <BarChart data={volumeData} margin={{ top: 4, right: 8, left: -28, bottom: 0 }} barSize={12}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
          <Bar dataKey="volume" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Volume" />
          <Bar dataKey="service" fill="#34d399" radius={[4, 4, 0, 0]} name="Services" />
        </BarChart>
      </ResponsiveContainer>
      <div className="flex items-center justify-around mt-3 text-xs text-gray-500">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />Volume <span className="font-bold text-gray-700 ml-1">1,135</span></span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400 inline-block" />Services <span className="font-bold text-gray-700 ml-1">635</span></span>
      </div>
    </div>
  );
}



export default VolumeVsService;