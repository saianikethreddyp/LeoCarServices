"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
    {
        name: "Suresh Reddy",
        initial: "S",
        rating: 5,
        text: "Excellent service! My car broke down in the middle of the night, and their towing team arrived within 30 minutes. Highly professional."
    },
    {
        name: "Priya Sharma",
        initial: "P",
        rating: 5,
        text: "Got my car denting and painting done here. The finish is showroom quality. Very reasonable pricing compared to authorized centers."
    },
    {
        name: "Ahmed Khan",
        initial: "A",
        rating: 4,
        text: "Regularly service my Swift Dzire here. Mechanics are knowledgeable and they don't suggest unnecessary repairs. Trustworthy garage."
    }
];

export default function Reviews() {
    return (
        <section id="reviews" className="py-20 bg-gray-50 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 right-0 w-64 h-64 bg-secondary rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <span className="block text-primary font-semibold uppercase tracking-wider mb-2">Testimonials</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What Our Customers Say</h2>
                    <div className="w-20 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-8 rounded-xl shadow-md border border-gray-100"
                        >
                            <div className="flex items-center gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={18}
                                        className={`${i < review.rating ? "text-secondary fill-secondary" : "text-gray-300"}`}
                                    />
                                ))}
                            </div>
                            <p className="text-gray-600 mb-6 italic">"{review.text}"</p>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xl">
                                    {review.initial}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{review.name}</h4>
                                    <p className="text-sm text-gray-500">Customer</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
