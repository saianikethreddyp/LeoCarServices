"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Car, Menu, Phone, X, Calendar, Truck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Services", href: "#services" },
        { name: "About", href: "#about" },
        { name: "Reviews", href: "#reviews" },
        { name: "Contact", href: "#contact" },
    ];

    const LinkItem = ({ link }: { link: { name: string, href: string } }) => (
        <Link
            href={link.href}
            className={`text-sm font-medium hover:text-primary transition-colors ${isScrolled ? "text-gray-700" : "text-gray-100"
                }`}
        >
            {link.name}
        </Link>
    );

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white shadow-md py-2" : "bg-black/20 backdrop-blur-sm py-4"
                }`}
        >
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="bg-primary p-2 rounded-lg text-white group-hover:bg-primary/90 transition-colors">
                            <Car size={24} />
                        </div>
                        <span className={`text-xl font-bold ${isScrolled ? "text-gray-900" : "text-white"} transition-colors`}>
                            Leo Car Service
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <LinkItem key={link.name} link={link} />
                        ))}
                        <a
                            href="#contact"
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-medium transition-colors backdrop-blur-sm border
                                ${isScrolled
                                    ? "bg-gray-100/80 text-gray-900 border-gray-200 hover:bg-gray-200"
                                    : "bg-white/10 text-white border-white/20 hover:bg-white/20"
                                }
                            `}
                        >
                            <Calendar size={18} />
                            <span>Book Service</span>
                        </a>
                        <a
                            href="tel:08734947964"
                            className="flex items-center gap-2 bg-red-600 text-white px-5 py-2.5 rounded-full font-bold hover:bg-red-700 transition-colors shadow-lg hover:shadow-red-500/30 animate-pulse-slow"
                        >
                            <Truck size={18} />
                            <span>Emergency Towing</span>
                        </a>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-gray-600"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} className={isScrolled ? "text-gray-900" : "text-white"} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden absolute top-full left-0 right-0 bg-white border-t shadow-lg max-h-[90vh] overflow-y-auto"
                    >
                        <div className="flex flex-col p-4 gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-gray-700 font-medium hover:text-primary transition-colors p-2"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                        <div className="flex flex-col gap-3 p-4 border-t bg-gray-50">
                            <a
                                href="#contact"
                                className="flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 px-5 py-3 rounded-lg font-bold"
                                onClick={() => setIsOpen(false)}
                            >
                                <Calendar size={18} />
                                <span>Book Service</span>
                            </a>
                            <a
                                href="tel:08734947964"
                                className="flex items-center justify-center gap-2 bg-red-600 text-white px-5 py-3 rounded-lg font-bold shadow-lg shadow-red-200"
                            >
                                <Truck size={18} />
                                <span>Emergency Towing</span>
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header >
    );
}
