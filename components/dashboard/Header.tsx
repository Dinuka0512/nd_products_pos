"use client"

import UserContext from "@/context/UserContext";
import { useContext } from "react";

export default function Header() {
    const context = useContext(UserContext);
    
    return (
        <header className="h-16 bg-white border-b flex items-center justify-between px-6">

            <h2 className="font-semibold text-gray-800">
                Dashboard
            </h2>

            <div className="flex items-center gap-3">
                <div className="flex flex-col text-right">
                    <span className="text-gray-900 font-bold">
                        {context?.user?.fullName}
                    </span>

                    <span className="text-xs text-gray-600">
                        {context?.user?.email}
                    </span>
                </div>

                <div className="w-9 h-9 bg-gray-200 rounded-full" />
            </div>

        </header>
    );
}