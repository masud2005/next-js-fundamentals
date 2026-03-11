"use client"
import Link from "next/link";
import { useState } from "react";

const navItems = [
    { icon: "⊞", label: "Dashboard", active: true },
    { icon: "📊", label: "Analytics" },
    { icon: "📁", label: "Projects" },
    { icon: "👤", label: "Profile" },
    { icon: "⚙️", label: "Settings" },
];

const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(false);
    const [active, setActive] = useState("Dashboard");

    return (
        <div className={`flex flex-col h-screen bg-white border-r border-gray-200 transition-all duration-300 ${collapsed ? "w-16" : "w-56"}`}>

            {/* Header */}
            <div className="flex items-center justify-between px-4 py-4 border-b border-gray-200">
                {!collapsed && <Link href="/" className="font-semibold text-gray-900 text-sm">MyApp</Link>}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="text-gray-400 hover:text-gray-600 transition-colors ml-auto"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d={collapsed ? "M9 5l7 7-7 7" : "M15 19l-7-7 7-7"} />
                    </svg>
                </button>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 px-2 py-3 flex flex-col gap-1">
                {navItems.map(({ icon, label }) => (
                    <Link href={`/${label.toLowerCase()}`} passHref
                        key={label}
                        onClick={() => setActive(label)}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors w-full text-left
              ${active === label
                                ? "bg-gray-100 text-gray-900 font-medium"
                                : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                            }`}
                    >
                        <span className="text-base shrink-0">{icon}</span>
                        {!collapsed && <span>{label}</span>}
                    </Link>
                ))}
            </nav>

            {/* Footer */}
            <div className="border-t border-gray-200 px-3 py-4">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 shrink-0" />
                    {!collapsed && (
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium text-gray-900 truncate">John Doe</p>
                            <p className="text-xs text-gray-400 truncate">john@example.com</p>
                        </div>
                    )}
                </div>
            </div>

        </div>
    );
};

export default Sidebar;