import React from "react";

interface StatCardProps {
    icon: React.ComponentType<{ size?: number; className?: string }>;
    value: string;
    label: string;
    change: string;
    positive?: boolean;
    bg: string;
    iconColor: string;
}

function StatCard({ icon: Icon, value, label, change, bg, iconColor }: StatCardProps) {
    return (
        <div className={`rounded-2xl p-3 flex flex-col gap-2 ${bg} min-w-32`}>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${iconColor}`}>
                <Icon size={18} className="text-white" />
            </div>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
            <p className="text-xs text-gray-500 font-bold">{label}</p>
            <p className={`text-[10px] font-semibold text-blue-600`}>
                {change}
            </p>
        </div>
    );
}

export default StatCard;