export interface UserType {
    fullName: string;
    email: string;
    phone: string;
    password: string;
}

export interface UserProfileType {
    uid: string;
    fullName: string;
    email: string;
    phone: string;
    createdAt: unknown;
}

export interface UserDetails{
    uid: string;
    fullName: string;
    email: string;
}