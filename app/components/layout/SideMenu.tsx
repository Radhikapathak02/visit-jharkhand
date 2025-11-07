"use client";

import Link from "next/link";
import { useNavbar } from "./NavbarContext";
import Image from "next/image";

export default function SideMenu() {
  const { sideOpen, setSideOpen } = useNavbar();

  return (
    <div
      className={`side-menu ${sideOpen ? "open" : ""}`}
      onClick={(e) => {
        // Close only when clicking background, not inside menu
        if (e.target === e.currentTarget) {
          setSideOpen(false);
        }
      }}
    >
      {/* Close Button */}
      <span className="close-btn" onClick={() => setSideOpen(false)}>
        &times;
      </span>

      {/* Logo */}
      <div className="auth-section">
        <Image src="/images/jtdc-logo.png" width={80} height={80} alt="Logo" />
      </div>

      {/* Login Button */}
      <button className="login-btn">Login</button>
      <p className="signup-link">Create Account</p>

      {/* Side Nav Links */}
      <div className="side-nav-links">
        <Link href="/">Home</Link>
        <Link href="/assets/explore.html">Explore</Link>
        <Link href="/assets/marketplace.html">Marketplace</Link>
        <Link href="#planner">Plan Trip</Link>
        <Link href="/assets/vr.html">AR/VR</Link>
      </div>

      {/* Footer */}
      <div className="side-menu-footer">
        <div className="footer-text">© Jharkhand Tourism</div>
      </div>
    </div>
  );
}
