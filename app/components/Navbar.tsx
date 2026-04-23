"use client"
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="max-w-5xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="text-lg font-semibold text-gray-900">
                    MyApp
                </a>

                {/* Desktop Links */}
                <ul className="hidden md:flex items-center gap-6 text-sm text-gray-600">
                    <li><Link href="/" className="hover:text-gray-900 transition-colors">Home</Link></li>
                    <li><Link href="/about" className="hover:text-gray-900 transition-colors">About</Link></li>
                    <li><Link href="/services" className="hover:text-gray-900 transition-colors">Services</Link></li>
                    <li><Link href="/contact" className="hover:text-gray-900 transition-colors">Contact</Link></li>
                    <li><Link href="/dashboard" className="hover:text-gray-900 transition-colors">Dashboard</Link></li>
                    <li><Link href="/image" className="hover:text-gray-900 transition-colors">Image</Link></li>
                    <li><Link href="/products" className="hover:text-gray-900 transition-colors">Products</Link></li>
                </ul>

                {/* Search Input */}
                <div className="hidden md:flex items-center gap-2 border border-gray-200 rounded px-3 py-1.5">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search..."
                        className="text-sm text-gray-700 outline-none w-36 placeholder-gray-400"
                    />
                </div>

                {/* Hamburger */}
                <button
                    className="md:hidden text-gray-600"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {menuOpen
                            ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        }
                    </svg>
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <ul className="md:hidden mt-3 flex flex-col gap-3 text-sm text-gray-600 px-2 pb-2">
                    <li><Link href="/" className="hover:text-gray-900">Home</Link></li>
                    <li><Link href="/about" className="hover:text-gray-900">About</Link></li>
                    <li><Link href="/services" className="hover:text-gray-900">Services</Link></li>
                    <li><Link href="/contact" className="hover:text-gray-900">Contact</Link></li>
                    <li><Link href="/dashboard" className="hover:text-gray-900">Dashboard</Link></li>
                    <li><Link href="/image" className="hover:text-gray-900">Image</Link></li>
                    <li><Link href="/products" className="hover:text-gray-900">Products</Link></li>
                    <li>
                        <div className="flex items-center gap-2 border border-gray-200 rounded px-3 py-1.5 w-fit">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Search..."
                                className="text-sm text-gray-700 outline-none w-36 placeholder-gray-400"
                            />
                        </div>
                    </li>
                </ul>
            )}
        </nav>
    );
};

export default Navbar;