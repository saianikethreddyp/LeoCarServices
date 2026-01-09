"use client";

import { CheckCircle2, Wrench, Activity, Phone, Truck } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const features = [
    "Certified & Expert Mechanics",
    "100% Genuine Spare Parts",
    "Transparent Pricing",
    "24/7 Emergency Support",
    "Modern Workshop Equipment",
    "On-Time Delivery"
];

export default function About() {
    return (
        <section id="about" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2 relative h-[400px] lg:h-[500px]"
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl group h-full">
                            <div className="absolute inset-0 bg-black/5 z-10" />
                            <Image
                                src="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?q=80&w=2070&auto=format&fit=crop"
                                alt="Expert Mechanic scanning car diagnostics at Leo Car Service"
                                fill
                                className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />

                            {/* Diagnostic Scan Line Animation */}
                            <motion.div
                                className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/70 to-transparent z-20 blur-[1px]"
                                animate={{ top: ["0%", "100%", "0%"] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            />

                            {/* Floating Status Card 1: Diagnostics */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.6 }}
                                className="absolute top-8 left-8 bg-white/95 backdrop-blur-md p-3 pr-5 rounded-xl shadow-lg flex items-center gap-3 z-20 border-l-4 border-green-500"
                            >
                                <div className="bg-green-100 p-2 rounded-full">
                                    <Activity className="text-green-600 w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">System Check</p>
                                    <p className="text-sm font-bold text-gray-900">All Systems Go</p>
                                </div>
                            </motion.div>

                            {/* Floating Status Card 2: Repair Status */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.9 }}
                                className="absolute top-32 right-8 bg-white/95 backdrop-blur-md p-3 pr-5 rounded-xl shadow-lg flex items-center gap-3 z-20 border-l-4 border-secondary hidden sm:flex"
                            >
                                <div className="bg-orange-100 p-2 rounded-full">
                                    <Wrench className="text-orange-600 w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Repair Status</p>
                                    <p className="text-sm font-bold text-gray-900">In Progress</p>
                                </div>
                            </motion.div>
                        </div>
                        {/* Experience Badge */}
                        <div className="absolute -bottom-6 -right-6 bg-secondary text-white p-6 rounded-xl shadow-lg hidden md:block z-30">
                            <p className="text-4xl font-bold">5+</p>
                            <p className="text-sm font-medium">Years of Experience</p>
                        </div>
                    </motion.div>

                    {/* Content Side */}
                    <div className="w-full lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="block text-primary font-semibold uppercase tracking-wider mb-2">About Us</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                                Why Choose Leo Car Service in LB Nagar?
                            </h2>
                            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                                We are one of the leading auto repair shops serving customers in Hyderabad.
                                All mechanic services are performed by highly qualified mechanics.
                                We focus on providing top-quality service at reasonable rates to ensure your satisfaction.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {features.map((feature, index) => (
                                    <div key={index} className="flex items-center gap-3">
                                        <CheckCircle2 className="text-secondary flex-shrink-0" size={20} />
                                        <span className="text-gray-700 font-medium">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Process Timeline */}
                            <div className="mt-12 pt-8 border-t border-gray-100">
                                <h4 className="text-gray-900 font-bold mb-6 text-lg">How It Works</h4>
                                <div className="grid grid-cols-4 gap-2 relative">
                                    {/* Connecting Line */}
                                    <div className="absolute top-5 left-0 w-full h-0.5 bg-gray-100 hidden md:block" />

                                    {[
                                        { icon: Phone, label: "1. Book" },
                                        { icon: Truck, label: "2. Pickup" },
                                        { icon: Wrench, label: "3. Fix" },
                                        { icon: CheckCircle2, label: "4. Deliver" }
                                    ].map((step, i) => (
                                        <div key={i} className="relative z-10 flex flex-col items-center text-center">
                                            <div className="w-10 h-10 bg-white border-2 border-primary text-primary rounded-full flex items-center justify-center mb-2 shadow-sm">
                                                <step.icon size={16} />
                                            </div>
                                            <span className="text-xs md:text-sm font-bold text-gray-700">{step.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-10">
                                <a
                                    href="#contact"
                                    className="inline-block px-8 py-3 bg-primary text-white rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30"
                                >
                                    More About Us
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
