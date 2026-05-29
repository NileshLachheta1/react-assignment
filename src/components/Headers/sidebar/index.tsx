import { Star } from "lucide-react";
import { useState } from "react";
import { navItems } from '../../../data/index'



function Sidebar() {
    const [active, setActive] = useState("Dashboard");
    return (
        <aside className="w-56 shrink-0 bg-white rounded-3xl flex flex-col py-6 px-4 shadow-sm gap-2">
            {/* Logo */}
            <div className="flex items-center gap-2 px-2 mb-4">
                <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center">
                    <Star size={18} className="text-white" />
                </div>
                <span className="font-bold text-gray-800 text-lg">Dabang</span>
            </div>

            {/* Nav */}
            <nav className="flex flex-col gap-1 flex-1">
                {navItems.map(({ icon: Icon, label }) => {
                    const isActive = active === label;
                    return (
                        <button
                            key={label}
                            onClick={() => setActive(label)}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                ${isActive
                                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                                    : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                                }`}
                        >
                            <Icon size={17} />
                            {label}
                        </button>
                    );
                })}
            </nav>

            {/* Promo */}
            <div className="rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 p-4 text-center text-white mt-2">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-2">
                    <Star size={20} className="text-white" />
                </div>
                <p className="font-bold text-sm">Dabang Pro</p>
                <p className="text-xs text-indigo-100 mt-0.5 mb-3">Get access to all features on tetumbas</p>
                <button className="bg-white text-indigo-600 text-xs font-bold px-4 py-1.5 rounded-full hover:bg-indigo-50 transition">
                    Get Pro
                </button>
            </div>
        </aside>
    );
}


export default Sidebar;