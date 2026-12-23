
"use client";

import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import Lorry from "../../../public/image assets/lorry.jpeg";
import { Button } from "@base-ui/react";
import Logo from "../../../public/logo assets/Asset 3@4x.png";
import { useRouter } from "next/navigation";
import * as z from "zod";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";

import { CheckCircle2, AlertCircle } from "lucide-react";
import { getUserData, login, loginWithGmail } from "@/services/auth.service";
import UserContext from "@/context/UserContext";

export default function LogIn() {
    const [showPassword, setShowPassword] = useState(false);
    const [visible, setVisible] = useState(false);

    const router = useRouter();

    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [checkBox, setcheckBox] = useState<boolean>(false);

    // POPUP STATE
    const [popup, setPopup] = useState({
        open: false,
        title: "",
        description: "",
        type: "error" as "error" | "success",
    });

    // SHOW POPUP FUNCTION
    function showPopup(
        title: string,
        description: string,
        type: "error" | "success"
    ) {
        setPopup({
            open: true,
            title,
            description,
            type,
        });
    }

    const context = useContext(UserContext);

    // PAGE LOAD & SCROLL ANIMATION
    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(true);
        }, 300);

        const handleScroll = () => {
            setVisible(window.scrollY <= 50);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            clearTimeout(timer);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // LOGIN VALIDATION
    async function handleLogin() {
        if (!email.trim() || !password) {
            showPopup(
                "All Fields Are Required",
                "Please enter your email address and password to continue.",
                "error"
            );
            return;
        }

        // EMAIL VALIDATION
        const emailValidation = z.string().email().safeParse(email.trim());

        if (!emailValidation.success) {
            showPopup(
                "Invalid Email Address",
                "Please enter a valid email address and try again.",
                "error"
            );
            return;
        }

        try{
            const result = await login(email,password);
            const userDetails = getUserData(result.uid);
            
            userDetails.then((data) =>{
                context?.setUser({
                    uid:result.uid,
                    fullName:data?.fullName,
                    email:data?.email
                })
            })

            showPopup(
                "Validation Successful!",
                "Your login details have passed validation successfully.",
                "success"
            );

            router.push("/dashboard");
        }catch(e){
            showPopup(
                "Login Failed!",
                "Invalid email or password. Please try again.",
                "error"
            );
        }
    }

    async function handleGoogleLogin(){
        try{
            const result = await loginWithGmail();
            const userDetails = getUserData(result.uid);
            
            userDetails.then((data) =>{
                context?.setUser({
                    uid:result.uid,
                    fullName:data?.fullName,
                    email:data?.email
                })
            })

            showPopup(
                "Validation Successful!",
                "Your login details have passed validation successfully.",
                "success"
            );

            router.push("/dashboard");
        }catch(e){
            showPopup(
                "ERROR",
                "Something went Wrong",
                "error"
            );
        }
    }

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
                <div
                    className={`
                        absolute bottom-5 left-6
                        md:bottom-10 md:left-12
                        text-white z-10
                        transition-all duration-700 ease-out
                        ${
                            visible
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-10"
                        }
                    `}
                >
                    <h1 className="text-2xl md:text-5xl font-extrabold tracking-wide">
                        ND PRODUCTS
                    </h1>

                    <p className="text-xs md:text-lg mt-2 text-white/90">
                        Delivering Quality. Building Trust.
                    </p>

                    <div className="bg-green-400 h-2 rounded-full w-1/4 mt-3" />
                </div>

            </div>

            {/* RIGHT LOGIN SECTION */}
            <div className="w-full md:w-1/2 flex-1 flex items-center justify-center px-6 py-8 md:px-12">

                <div className="w-full max-w-md">

                    {/* HEADER */}
                    <div className="mb-8">

                        <div className="w-16 h-16 bg-green-800 rounded-xl flex items-center justify-center mb-5 shadow-lg shadow-green-900/20">
                            <Image
                                src={Logo}
                                alt="ND Products Logo"
                                className="w-8"
                            />
                        </div>

                        <h1 className="text-3xl font-bold text-gray-900">
                            Welcome Back!
                        </h1>

                        <p className="text-gray-500 mt-2 text-sm">
                            Please enter your details to sign in to your account.
                        </p>

                    </div>

                    {/* LOGIN FORM */}
                    <form
                        className="space-y-5"
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleLogin();
                        }}
                    >

                        {/* EMAIL */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Email Address
                            </label>

                            <input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                type="email"
                                placeholder="Enter your email address"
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
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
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

                        {/* REMEMBER ME & FORGOT PASSWORD */}
                        <div className="flex items-center justify-between gap-3">

                            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={checkBox}
                                    onChange={(e) => setcheckBox(e.target.checked)}
                                    className="accent-green-800"
                                />
                                Remember me
                            </label>

                            <Link
                                href="/forgot-password"
                                className="text-sm font-semibold text-green-800 hover:underline"
                            >
                                Forgot password?
                            </Link>

                        </div>

                        {/* LOGIN BUTTON */}
                        <Button
                            type="submit"
                            className="w-full h-12 bg-green-800 hover:bg-green-900 text-white font-bold rounded-xl shadow-lg shadow-green-900/20 transition duration-300 active:scale-[0.98]"
                        >
                            Sign In
                        </Button>

                    </form>

                    {/* DIVIDER */}
                    <div className="flex items-center gap-4 my-6">

                        <div className="flex-1 h-px bg-gray-200" />

                        <span className="text-xs text-gray-400 font-medium">
                            OR CONTINUE WITH
                        </span>

                        <div className="flex-1 h-px bg-gray-200" />

                    </div>

                    {/* GOOGLE LOGIN */}
                    <Button
                        type="button"
                        onClick={handleGoogleLogin}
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

                    {/* SIGNUP LINK */}
                    <p className="text-center text-sm text-gray-500 mt-7">

                        Don't have an account?{" "}

                        <Button
                            type="button"
                            onClick={() => router.push("/auth/signup")}
                            className="text-green-800 font-bold hover:underline"
                        >
                            Create an account
                        </Button>

                    </p>

                    {/* FOOTER */}
                    <p className="text-center text-xs text-gray-400 mt-8">
                        © 2026 ND Products. All rights reserved.
                    </p>

                </div>

            </div>

            {/* CENTER POPUP DIALOG */}
            <Dialog
                open={popup.open}
                onOpenChange={(open) =>
                    setPopup((prev) => ({
                        ...prev,
                        open,
                    }))
                }
            >

                <DialogContent className="sm:max-w-md rounded-2xl p-7 bg-white">

                    <DialogHeader>

                        <div className="flex items-center gap-4">

                            {/* POPUP ICON */}
                            <div
                                className={`w-16 h-16 shrink-0 rounded-full flex items-center justify-center ${
                                    popup.type === "success"
                                        ? "bg-green-100"
                                        : "bg-red-100"
                                }`}
                            >
                                {popup.type === "success" ? (
                                    <CheckCircle2 className="w-9 h-9 text-green-700" />
                                ) : (
                                    <AlertCircle className="w-9 h-9 text-red-600" />
                                )}
                            </div>

                            {/* TITLE AND DESCRIPTION */}
                            <div className="flex-1 space-y-2">

                                <DialogTitle className="text-xl font-bold text-gray-900">
                                    {popup.title}
                                </DialogTitle>

                                <DialogDescription className="text-gray-500 text-sm leading-relaxed">
                                    {popup.description}
                                </DialogDescription>

                            </div>

                        </div>

                    </DialogHeader>

                    {/* POPUP BUTTON */}
                    <DialogFooter className="sm:justify-center">

                        <Button
                            type="button"
                            onClick={() =>
                                setPopup((prev) => ({
                                    ...prev,
                                    open: false,
                                }))
                            }
                            className={`w-full h-11 rounded-xl text-white font-semibold transition ${
                                popup.type === "success"
                                    ? "bg-green-800 hover:bg-green-900"
                                    : "bg-red-600 hover:bg-red-700"
                            }`}
                        >
                            {popup.type === "success" ? "Continue" : "Try Again"}
                        </Button>

                    </DialogFooter>

                </DialogContent>

            </Dialog>

        </div>
    );
}
