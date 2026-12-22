
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../../public/logo assets/Asset 4@4x.png";

import {
    House,
    Package,
    ShoppingCart,
    UserRound,
    LogOut,
} from "lucide-react";

const menuItems = [
    { name: "Home", path: "/dashboard", icon: House },
    { name: "Products", path: "/dashboard/products", icon: Package },
    { name: "Sales", path: "/dashboard/sales", icon: ShoppingCart },
    { name: "Profile", path: "/dashboard/profile", icon: UserRound },
];

export default function Sidebar() {

    const pathname = usePathname();

    const isActive = (path: string) => {
        return path === "/dashboard"
            ? pathname === path
            : pathname.startsWith(path);
    };

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex w-64 min-h-screen bg-green-950 text-white p-5 flex-col justify-between">

                <div>
                    <Link href="/dashboard">
                        <Image
                            src={Logo}
                            alt="ND Products Logo"
                            className="w-[200px] h-10 object-contain object-left"
                        />
                    </Link>

                    <nav className="space-y-2 mt-8">

                        {menuItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    className={`flex items-center gap-3 p-3 rounded-lg transition ${
                                        isActive(item.path)
                                            ? "bg-green-700 text-white"
                                            : "text-green-100 hover:bg-green-800"
                                    }`}
                                >
                                    <Icon size={20} />
                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}

                    </nav>
                </div>

                <button className="flex items-center gap-3 p-3 rounded-lg w-full text-left bg-red-700 hover:bg-red-800 transition">
                    <LogOut size={20} />
                    Log Out
                </button>

            </aside>


            {/* Mobile Bottom Navigation */}
            <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-green-950 border-t border-green-800 px-2 pt-2 pb-[env(safe-area-inset-bottom)]">

                <div className="flex justify-around items-center">

                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.path);

                        return (
                            <Link
                                key={item.path}
                                href={item.path}
                                className={`flex flex-col items-center justify-center gap-1 w-full py-2 rounded-xl transition ${
                                    active
                                        ? "text-white"
                                        : "text-green-300 hover:text-white"
                                }`}
                            >
                                <Icon
                                    size={23}
                                    strokeWidth={active ? 2.5 : 1.8}
                                />

                                <span className={`text-xs ${
                                    active ? "font-semibold" : "font-normal"
                                }`}>
                                    {item.name}
                                </span>

                                {active && (
                                    <span className="w-1 h-1 rounded-full bg-white" />
                                )}
                            </Link>
                        );
                    })}

                </div>

            </nav>
        </>
    );
}
