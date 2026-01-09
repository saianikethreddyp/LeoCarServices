"use client";

import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section id="contact" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <span className="block text-primary font-semibold uppercase tracking-wider mb-2">Get In Touch</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Contact Us</h2>
                    <div className="w-20 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                    {/* Contact Info Cards */}
                    <div className="space-y-6 lg:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-blue-50 p-8 rounded-xl border border-blue-100"
                        >
                            <div className="w-12 h-12 bg-primary text-white rounded-lg flex items-center justify-center mb-4">
                                <Phone size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Call Us</h3>
                            <p className="text-gray-600 mb-1">We are available 24/7</p>
                            <a href="tel:08734947964" className="text-lg font-bold text-primary hover:underline">
                                08734947964
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-orange-50 p-8 rounded-xl border border-orange-100"
                        >
                            <div className="w-12 h-12 bg-secondary text-white rounded-lg flex items-center justify-center mb-4">
                                <Mail size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Email Us</h3>
                            <p className="text-gray-600 mb-1">For any queries</p>
                            <a href="mailto:info@leocarservices.com" className="text-lg font-bold text-gray-800 hover:text-secondary hover:underline">
                                info@leocarservices.com
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden"
                        >
                            <div className="flex flex-col h-full">
                                <div className="flex items-center gap-3 mb-3 px-8 pt-8">
                                    <div className="w-10 h-10 bg-gray-800 text-white rounded-lg flex items-center justify-center shrink-0">
                                        <MapPin size={20} />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">Visit Us</h3>
                                </div>
                                <div className="w-full h-48 bg-gray-200 mt-2 relative">
                                    <iframe
                                        src="https://maps.google.com/maps?q=17.345111,78.563889+(Leo+Car+Service)&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="absolute inset-0"
                                    ></iframe>
                                </div>
                                <p className="text-xs text-gray-500 px-8 pb-6 pt-3">
                                    Plot No 1, Ammadaya Colony, LB Nagar, Hyderabad
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-2 bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Your Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                        placeholder="+91 98765 43210"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">Service Needed</label>
                                    <select
                                        id="service"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-white"
                                    >
                                        <option value="">Select a service</option>
                                        <option value="towing">Car Towing</option>
                                        <option value="denting">Denting & Painting</option>
                                        <option value="general">General Service</option>
                                        <option value="wash">Car Wash</option>
                                        <option value="ac">AC Repair</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                                    placeholder="Tell us about your car problem..."
                                    required
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full md:w-auto px-8 py-4 bg-secondary text-white font-bold rounded-lg hover:bg-orange-600 transition-colors shadow-lg flex items-center justify-center gap-2"
                            >
                                <Send size={20} />
                                Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
