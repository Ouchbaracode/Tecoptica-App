"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    ShoppingCart,
    Users,
    Glasses,
    ScanFace,
    Settings,
    LogOut,
    ChevronDown,
    Store,
    PieChart,
    Bell
} from 'lucide-react';
import { clsx } from 'clsx'; // Optional: helpful for conditional classes

// --- NAVIGATION CONFIG ---
// Easy to extend as you build more modules
const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Orders', href: '/orders', icon: ShoppingCart },
    { label: 'Clients', href: '/clients', icon: Users },
    { label: 'Inventory', href: '/inventory', icon: Glasses }, // "Glasses" icon fits perfectly
    { label: 'AI Consultations', href: '/ai-consultations', icon: ScanFace }, // Your Unique Selling Point
    { label: 'Analytics', href: '/analytics', icon: PieChart },
    { label: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
    const pathname = usePathname();
    // Mock state for the Store Switcher (PFE Multi-tenant requirement)
    const [currentStore, setCurrentStore] = useState("Optique Al Azhar");
    const [isStoreDropdownOpen, setIsStoreDropdownOpen] = useState(false);

    // Mock list of stores (for multi-tenant scenario)
    const stores = ["Optique Al Azhar", "Vision Plus Rabat", "Optical Center Casa"];

    const handleStoreChange = (storeName: string) => {
        setCurrentStore(storeName);
        setIsStoreDropdownOpen(false);
    };

    return (
        <aside className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col fixed left-0 top-0 z-50">

            {/* 1. BRANDING & STORE SWITCHER */}
            <div className="p-6 border-b border-gray-100">
                <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <ScanFace className="text-white w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold text-gray-900 tracking-tight">Tecoptica</span>
                </div>

                {/* Store Switcher Dropdown */}
                <div className="relative">
                    <button
                        onClick={() => setIsStoreDropdownOpen(!isStoreDropdownOpen)}
                        className="w-full flex items-center justify-between px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors group"
                    >
                        <div className="flex items-center gap-3 overflow-hidden">
                            <div className="p-1.5 bg-white rounded-md border border-gray-200 shadow-sm text-gray-500">
                                <Store className="w-4 h-4" />
                            </div>
                            <div className="text-left">
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Current Store</p>
                                <p className="text-sm font-semibold text-gray-900 truncate">{currentStore}</p>
                            </div>
                        </div>
                        <ChevronDown className={`w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-transform ${isStoreDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Dropdown Menu */}
                    {isStoreDropdownOpen && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                            {stores.map((store) => (
                                <button
                                    key={store}
                                    onClick={() => handleStoreChange(store)}
                                    className={`w-full px-3 py-2 text-left text-sm transition-colors first:rounded-t-lg last:rounded-b-lg ${store === currentStore
                                            ? 'bg-blue-50 text-blue-700 font-semibold'
                                            : 'text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    {store}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* 2. NAVIGATION LINKS */}
            <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                    Platform
                </p>

                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={clsx(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group",
                                isActive
                                    ? "bg-blue-50 text-blue-700 shadow-sm ring-1 ring-blue-100"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            )}
                        >
                            <Icon
                                className={clsx(
                                    "w-5 h-5 transition-colors",
                                    isActive ? "text-blue-600" : "text-gray-400 group-hover:text-gray-600"
                                )}
                            />
                            {item.label}

                            {/* Optional: Badge for AI Consultations if new ones exist */}
                            {item.label === 'AI Consultations' && (
                                <span className="ml-auto bg-blue-100 text-blue-700 py-0.5 px-2 rounded-full text-[10px] font-bold">
                                    New
                                </span>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* 3. FOOTER & USER PROFILE */}
            <div className="p-4 border-t border-gray-100 bg-gray-50/50">

                {/* Notifications Mock */}
                <div className="mb-4 px-2">
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                        <span>Storage Used</span>
                        <span>85%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div className="bg-blue-600 h-1.5 rounded-full w-[85%]"></div>
                    </div>
                </div>

                <div className="flex items-center justify-between gap-3 px-2">
                    <div className="flex items-center gap-3">
                        {/* Avatar Placeholder */}
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                            MO
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-semibold text-gray-900">M. Ouchbara</span>
                            <span className="text-xs text-gray-500">Admin Owner</span>
                        </div>
                    </div>
                    <button className="text-gray-400 hover:text-red-600 transition-colors p-1.5 hover:bg-red-50 rounded-md">
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </div>

        </aside>
    );
}