"use client";

import {
    Truck,
    PaintBucket,
    Wrench,
    Droplets,
    LifeBuoy,
    MapPin,
    Zap,
    Battery,
    Wind
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
    {
        icon: Truck,
        title: "24/7 Car Towing",
        description: "Fast breakdown assistance in LB Nagar, Vanasthalipuram, & Hayathnagar. We reach within 30 mins."
    },
    {
        icon: PaintBucket,
        title: "Denting & Painting",
        description: "Professional scratch removal, tinkering, and full body painting with 100% color match guarantee."
    },
    {
        icon: Wrench,
        title: "General Service",
        description: "Complete periodic maintenance, oil change, and 40-point checkup for Maruti, Hyundai, Tata & all brands."
    },
    {
        icon: Droplets,
        title: "Car Wash & Spa",
        description: "Premium foam wash, interior deep cleaning, and rubbing polish detailing near you."
    },
    {
        icon: LifeBuoy,
        title: "Roadside Assistance",
        description: "Emergency support for flat tyres, battery jumpstarts, and fuel delivery on highways and city roads."
    },
    {
        icon: MapPin,
        title: "GPS Installation",
        description: "Anti-theft GPS tracker installation with mobile app tracking for vehicle security."
    },
    {
        icon: Zap,
        title: "Electrical Works",
        description: "Expert diagnosis for car wiring, alternator, self-motor issues, and headlight upgrades."
    },
    {
        icon: Battery,
        title: "Battery Service",
        description: "Authorised Amaron & Exide battery dealer. Replacement with warranty and free installation."
    },
    {
        icon: Wind,
        title: "Car AC Repair",
        description: "Car AC gas filling, cooling coil repair, and compressor service for best cooling performance."
    }
];

export default function Services() {
    return (
        <section id="services" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <span className="block text-primary font-semibold uppercase tracking-wider mb-2">What We Do</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Complete Car Solutions</h2>
                    <div className="w-20 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => {
                        const isTowing = index === 0;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`
                                    p-8 rounded-xl shadow-md hover:shadow-xl transition-all border group relative overflow-hidden
                                    ${isTowing
                                        ? "bg-gradient-to-br from-red-50 to-white border-red-200 md:col-span-2 lg:col-span-1 ring-1 ring-red-100"
                                        : "bg-white border-gray-100"
                                    }
                                `}
                            >
                                {isTowing && (
                                    <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                                        EMERGENCY
                                    </div>
                                )}
                                <div className={`
                                    w-14 h-14 rounded-lg flex items-center justify-center mb-6 transition-colors duration-300
                                    ${isTowing
                                        ? "bg-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white"
                                        : "bg-blue-50 text-primary group-hover:bg-primary group-hover:text-white"
                                    }
                                `}>
                                    <service.icon size={32} />
                                </div>
                                <h3 className={`text-xl font-bold mb-3 ${isTowing ? "text-red-900" : "text-gray-900"}`}>
                                    {service.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">{service.description}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
