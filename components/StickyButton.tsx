"use client";

import { Phone, Truck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function StickyButton() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show button after scrolling down 100px
            setIsVisible(window.scrollY > 100);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    className="fixed bottom-6 left-4 right-4 z-50 md:hidden"
                >
                    <a
                        href="tel:08734947964"
                        className="flex items-center justify-center gap-3 w-full bg-red-600 text-white py-4 rounded-full shadow-lg shadow-red-500/30 animate-pulse-slow"
                    >
                        <div className="bg-white/20 p-2 rounded-full">
                            <Phone size={24} className="fill-white" />
                        </div>
                        <div className="flex flex-col items-start leading-none">
                            <span className="text-xs font-medium uppercase tracking-wider text-red-100">Emergency 24/7</span>
                            <span className="text-xl font-bold">Call Tow Truck</span>
                        </div>
                    </a>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
