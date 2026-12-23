"use client";
import { useGetMeQuery } from "@/redux/actions/auth-slice";
import { IUser } from "@/types/user-types";
import React, { createContext, useContext } from "react";

interface AuthState {
  user?: IUser | null;
  userLoading?: boolean;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const { data: user, isLoading: userLoading } = useGetMeQuery();
  return (
    <AuthContext.Provider value={{ user, userLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
