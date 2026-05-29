import { Search, Bell, ChevronDown } from "lucide-react";

function TopNavbar() {
    return (
        <header className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
            <div className="flex items-center gap-4">
                {/* Search */}
                <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm w-56">
                    <Search size={15} className="text-gray-400" />
                    <input
                        className="text-sm text-gray-500 outline-none bg-transparent w-full placeholder-gray-400"
                        placeholder="Search here..."
                    />
                </div>
                {/* Lang */}
                <div className="flex items-center gap-1 bg-white rounded-full px-3 py-2 shadow-sm text-sm text-gray-600 cursor-pointer">
                    🇺🇸 Eng (US) <ChevronDown size={13} className="ml-1" />
                </div>
                {/* Bell */}
                <div className="relative">
                    <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm cursor-pointer">
                        <Bell size={17} className="text-gray-500" />
                    </div>
                    <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-orange-400 rounded-full border-2 border-white" />
                </div>
                {/* User */}
                <div className="flex items-center gap-2 bg-white rounded-full pl-1 pr-3 py-1 shadow-sm cursor-pointer">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold">
                        M
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-gray-700 leading-none">Musfiq</p>
                        <p className="text-[10px] text-gray-400">Admin</p>
                    </div>
                    <ChevronDown size={13} className="text-gray-400" />
                </div>
            </div>
        </header>
    );
}


export default TopNavbar;