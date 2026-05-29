import StatCard from "../../statscard";
import {
    Upload, Users,
    TagIcon,
    File,
    LucideBarChart
} from "lucide-react";


function TodaysSales() {
    return (
        <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="font-bold text-gray-800">Today's Sales</h2>
                    <p className="text-xs text-gray-400">Sales Summary</p>
                </div>
                <button className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50 transition">
                    <Upload size={13} /> Export
                </button>
            </div>
            <div className="grid grid-cols-4 gap-3">
                <StatCard icon={LucideBarChart} value="$1k" label="Total Sales" change="+8% from yesterday" positive bg="bg-rose-100" iconColor="bg-rose-400" />
                <StatCard icon={File} value="300" label="Total Order" change="+5% from yesterday" positive bg="bg-amber-50" iconColor="bg-amber-400" />
                <StatCard icon={TagIcon} value="5" label="Product Sold" change="+1.2% from yesterday" positive bg="bg-green-100" iconColor="bg-green-500" />
                <StatCard icon={Users} value="8" label="New Customers" change="0.5% from yesterday" positive={false} bg="bg-violet-100" iconColor="bg-violet-400" />
            </div>
        </div>
    );
}

export default TodaysSales