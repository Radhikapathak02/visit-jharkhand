"use client";

import Image from "next/image";
import Link from "next/link";
import { useNavbar } from "./NavbarContext";

export default function Navbar() {
  const { setSideOpen } = useNavbar();

  return (
    <nav
      className="
        flex justify-between items-center
        w-full px-[60px] py-[15px]
        absolute top-0 left-0 z-[10]
      "
    >
      {/* LOGO */}
      <div className="logo flex flex-col items-center gap-1">
        <Image
          src="/images/jtdc-logo.png"
          width={90}
          height={90}
          alt="Jharkhand Tourism Logo"
        />
        <div className="logo-text">
          <h1>Jharkhand Tourism</h1>
        </div>
      </div>

      {/* CENTER NAV LINKS */}
      <div className="nav-links flex gap-[80px]">
        <Link href="/assets/explore.html">Explore</Link>
        <Link href="/assets/marketplace.html">Marketplace</Link>
        <a href="#planner" className="plan-trip-link">PLAN YOUR TRIP</a>
        <Link href="/assets/vr.html" className="plan-trip-link">AR/VR</Link>
      </div>

      {/* HAMBURGER */}
      <div className="hamburger cursor-pointer" onClick={() => setSideOpen(true)}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>
    </nav>
  );
}
