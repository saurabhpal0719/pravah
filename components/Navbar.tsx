"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_LINKS = [
    { href: "/", label: "Predict" },
    { href: "/insights", label: "Model Insights" },
];

/**
 * Top navigation bar with active route highlighting and mobile menu.
 */
export default function Navbar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <nav
            style={{
                position: "sticky",
                top: 0,
                zIndex: 50,
                background: "rgba(3, 7, 18, 0.85)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
            }}
        >
            <div
                style={{
                    maxWidth: "1180px",
                    margin: "0 auto",
                    padding: "0 1.5rem",
                    height: "64px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                {/* Logo */}
                <Link
                    href="/"
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.625rem",
                        textDecoration: "none",
                    }}
                >
                    <div
                        style={{
                            width: "34px",
                            height: "34px",
                            borderRadius: "10px",
                            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "18px",
                            boxShadow: "0 0 16px rgba(99,102,241,0.4)",
                        }}
                    >
                        🏠
                    </div>
                    <span
                        style={{
                            fontWeight: 700,
                            fontSize: "1rem",
                            letterSpacing: "-0.01em",
                            color: "#f1f5f9",
                        }}
                    >
                        NaviPredict
                        <span
                            style={{
                                marginLeft: "4px",
                                fontSize: "0.65rem",
                                fontWeight: 500,
                                background: "linear-gradient(135deg,#6366f1,#ec4899)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",

                            }}
                        >
                            AI
                        </span>
                    </span>
                </Link>

                {/* Desktop Links */}
                <div
                    style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}
                    className="hidden sm:flex"
                >
                    {NAV_LINKS.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                style={{
                                    padding: "0.4rem 0.875rem",
                                    borderRadius: "0.5rem",
                                    fontSize: "0.875rem",
                                    fontWeight: isActive ? 600 : 400,
                                    color: isActive ? "#a5b4fc" : "#9ca3af",
                                    background: isActive
                                        ? "rgba(99,102,241,0.12)"
                                        : "transparent",
                                    border: isActive
                                        ? "1px solid rgba(99,102,241,0.25)"
                                        : "1px solid transparent",
                                    textDecoration: "none",
                                    transition: "all 0.2s",
                                }}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            marginLeft: "0.5rem",
                            padding: "0.4rem 0.875rem",
                            borderRadius: "0.5rem",
                            fontSize: "0.875rem",
                            color: "#6b7280",
                            border: "1px solid rgba(255,255,255,0.08)",
                            textDecoration: "none",
                            transition: "all 0.2s",
                        }}
                    >
                        GitHub
                    </a>
                </div>

                {/* Mobile hamburger */}
                <button
                    className="sm:hidden"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    style={{
                        background: "none",
                        border: "none",
                        color: "#9ca3af",
                        cursor: "pointer",
                        fontSize: "1.5rem",
                        padding: "0.25rem",
                    }}
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? "✕" : "☰"}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div
                    style={{
                        borderTop: "1px solid rgba(255,255,255,0.06)",
                        padding: "1rem 1.5rem",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.5rem",
                    }}
                >
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            style={{
                                padding: "0.625rem 0.875rem",
                                borderRadius: "0.5rem",
                                fontSize: "0.9375rem",
                                color: pathname === link.href ? "#a5b4fc" : "#9ca3af",
                                background:
                                    pathname === link.href
                                        ? "rgba(99,102,241,0.12)"
                                        : "transparent",
                                textDecoration: "none",
                            }}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
}
