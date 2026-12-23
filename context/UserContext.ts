"use client"

import { UserDetails } from "@/types/userType";
import { createContext } from "react";

interface UserContextType{
    user: UserDetails | null;
    setUser:(user: UserDetails|null) =>void;
}

const UserContext = createContext<UserContextType | null>(null);

export default UserContext;