"use client";
import { createContext, useContext, useState } from "react";

type NavbarContextType = {
  sideOpen: boolean;
  setSideOpen: (v: boolean) => void;
};

const NavbarContext = createContext<NavbarContextType | null>(null);

export function NavbarProvider({ children }: { children: React.ReactNode }) {
  const [sideOpen, setSideOpen] = useState(false);

  return (
    <NavbarContext.Provider value={{ sideOpen, setSideOpen }}>
      {children}
    </NavbarContext.Provider>
  );
}

export function useNavbar() {
  const ctx = useContext(NavbarContext);
  if (!ctx) throw new Error("useNavbar must be inside NavbarProvider");
  return ctx;
}
