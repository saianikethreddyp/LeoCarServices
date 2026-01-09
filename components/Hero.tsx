"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative h-[100dvh] min-h-[600px] flex items-center justify-center overflow-hidden bg-gray-900">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40 z-10" />
                <Image
                    src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=2070&auto=format&fit=crop"
                    alt="Leo Car Service Workshop Hyderabad Background"
                    fill
                    priority
                    className="object-cover opacity-60"
                />
            </div>

            <div className="container mx-auto px-4 relative z-20 text-center md:text-left">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                            Complete <span className="text-primary">Car Care</span> <br />
                            & <span className="text-red-500">24/7 Towing</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
                            Your one-stop solution for vehicle needs. From routine maintenance and complex repairs
                            to immediate breakdown recovery - we are always here for you.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
                    >
                        <a
                            href="#contact"
                            className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-bold hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2"
                        >
                            Book Car Service
                            <ArrowRight size={20} />
                        </a>
                        <a
                            href="tel:08734947964"
                            className="px-8 py-4 bg-red-600 text-white rounded-full font-bold hover:bg-red-700 transition-all shadow-lg hover:shadow-red-500/30 flex items-center justify-center gap-2 animate-pulse"
                        >
                            <Phone size={20} />
                            Get Tow Truck Now
                        </a>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 10 }}
                transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
            >
                <div className="w-[30px] h-[50px] rounded-full border-2 border-white/30 flex justify-center p-2">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                </div>
            </motion.div>
        </section>
    );
}
