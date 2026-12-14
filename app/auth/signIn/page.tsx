"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Lorry from "../../../public/image assets/lorry.jpeg";
import { Button } from "@base-ui/react";
import Logo from "../../../public/logo assets/Asset 3@4x.png";
import { useRouter } from "next/navigation";


export default function SignUp() {
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    return (
        <div className="w-full min-h-screen bg-white flex">

            {/* LEFT IMAGE SECTION */}
            <div className="hidden md:block relative w-1/2 min-h-screen shrink-0 overflow-hidden rounded-tr-4xl">

                <Image
                    src={Lorry}
                    alt="ND Products Delivery Truck"
                    fill
                    priority
                    className="object-cover"
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-green-900/20 to-transparent" />

                {/* BRAND TEXT */}
                <div className="absolute bottom-5 left-6 md:bottom-12 md:left-12 text-white z-10">

                    <h1 className="text-2xl md:text-5xl font-extrabold tracking-wide">
                        ND PRODUCTS
                    </h1>

                    <p className="text-xs md:text-lg mt-2 text-white/90">
                        Delivering Quality. Building Trust.
                    </p>

                    <div className="bg-green-400 h-2 rounded-full w-1/4" />
                </div>

            </div>

            {/* RIGHT SIGNUP SECTION */}
            <div className="w-full md:w-1/2 flex-1 flex items-center justify-center px-6 py-8 md:px-12">

                <div className="w-full max-w-md">

                    {/* HEADER */}
                    <div className="mb-6">

                        <div className="w-16 h-16 bg-green-800 rounded-xl flex items-center justify-center mb-5 shadow-lg shadow-green-900/20">
                            <Image
                                src={Logo}
                                alt="ND Products Logo"
                                className="w-8"
                            />
                        </div>

                        <h1 className="text-3xl font-bold text-gray-900">
                            Create Account
                        </h1>

                        <p className="text-gray-500 mt-2 text-sm">
                            Welcome! Please enter your details to get started.
                        </p>

                    </div>

                    {/* SIGNUP FORM */}
                    <form className="space-y-4">

                        {/* FULL NAME */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Full Name
                            </label>

                            <input
                                type="text"
                                placeholder="Enter your full name"
                                required
                                className="w-full h-12 px-4 border border-gray-200 rounded-xl outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 transition"
                            />
                        </div>

                        {/* EMAIL */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                placeholder="Enter your email address"
                                required
                                className="w-full h-12 px-4 border border-gray-200 rounded-xl outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 transition"
                            />
                        </div>

                        {/* PHONE */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Phone Number
                            </label>

                            <input
                                type="tel"
                                placeholder="Enter your phone number"
                                required
                                className="w-full h-12 px-4 border border-gray-200 rounded-xl outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 transition"
                            />
                        </div>

                        {/* PASSWORD */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create a password"
                                    required
                                    className="w-full h-12 px-4 pr-20 border border-gray-200 rounded-xl outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 transition"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-green-800"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        {/* TERMS */}
                        <div className="flex items-start gap-2 pt-1">
                            <input
                                type="checkbox"
                                required
                                className="mt-1 accent-green-800"
                            />

                            <p className="text-xs text-gray-500">
                                I agree to the{" "}
                                <Link href="/terms" className="text-green-800 font-semibold hover:underline">
                                    Terms of Service
                                </Link>
                                {" "}and{" "}
                                <Link href="/privacy" className="text-green-800 font-semibold hover:underline">
                                    Privacy Policy
                                </Link>.
                            </p>
                        </div>

                        {/* SIGNUP BUTTON */}
                        <button
                            type="submit"
                            className="w-full h-12 bg-green-800 hover:bg-green-900 text-white font-bold rounded-xl shadow-lg shadow-green-900/20 transition duration-300 active:scale-[0.98]"
                        >
                            Create Account
                        </button>

                    </form>

                    {/* DIVIDER */}
                    <div className="flex items-center gap-4 my-6">
                        <div className="flex-1 h-px bg-gray-200" />

                        <span className="text-xs text-gray-400 font-medium">
                            OR CONTINUE WITH EMAIL
                        </span>

                        <div className="flex-1 h-px bg-gray-200" />
                    </div>

                    {/* GOOGLE SIGNUP */}
                    <Button
                        type="button"
                        className="w-full h-12 border border-gray-200 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 transition duration-200 font-semibold text-gray-700"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 48 48"
                            className="w-5 h-5"
                        >
                            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 3.56 13.22l7.98 6.19C13.43 13.72 18.22 9.5 24 9.5z" />
                            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.18l7.72 5.99c4.51-4.17 7.06-10.31 7.06-17.64z" />
                            <path fill="#FBBC05" d="M11.53 28.59A14.4 14.4 0 0 1 10.75 24c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 1 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19z" />
                            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.92-5.81l-7.72-5.99c-2.14 1.45-4.89 2.3-8.2 2.3-5.78 0-10.57-4.22-12.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                        </svg>

                        Continue with Google
                    </Button>

                    {/* LOGIN LINK */}
                    <p className="text-center text-sm text-gray-500 mt-7">
                        Already have an account?{" "}
                        <Button
                            onClick={()=>router.push("/auth/login")}
                            className="text-green-800 font-bold hover:underline"
                        >
                            Sign in
                        </Button>
                    </p>

                    {/* FOOTER */}
                    <p className="text-center text-xs text-gray-400 mt-8">
                        © 2026 ND Products. All rights reserved.
                    </p>

                </div>
            </div>
        </div>
    );
}
