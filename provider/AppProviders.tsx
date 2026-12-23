"use client"

import { UserDetails } from "@/types/userType";
import React, { useState } from "react";
import UserContext from "@/context/UserContext";

export default function AppProdviders({children}:{children:React.ReactNode;}){
    const [user, setUser] = useState<UserDetails|null>(null);
    return(
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    )
}