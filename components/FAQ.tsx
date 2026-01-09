"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "How fast can you reach for towing?",
        answer: "We typically arrive within 30-45 minutes in LB Nagar and surrounding Hyderabad areas, depending on traffic conditions. Our team is available 24/7 for emergencies."
    },
    {
        question: "Do you provide electrical and battery services on-site?",
        answer: "Yes! We offer breakdown assistance including battery jump starts and minor electrical repairs. If the issue is complex, we'll tow your vehicle to our workshop."
    },
    {
        question: "What areas of Hyderabad do you serve?",
        answer: "We primarily serve LB Nagar, Vanasthalipuram, Hayathnagar, Dilsukhnagar, Chintalkunta, and Kamineni area. We also provide rapid highway assistance on the Hyderabad-Vijayawada Highway."
    },
    {
        question: "Do you offer estimates before starting work?",
        answer: "Absolutely. We provide transparent pricing and a breakdown of costs before starting any major repair work. You will never be surprised by hidden charges."
    },
    {
        question: "Can I book a service appointment online?",
        answer: "Yes, you can click on the 'Book Service' button to contact us via WhatsApp or Phone to schedule a convenient time for your car maintenance."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <span className="block text-primary font-semibold uppercase tracking-wider mb-2">Common Questions</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
                    <div className="w-20 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
                </div>

                <div className="max-w-3xl mx-auto">
                    {faqs.map((faq, index) => (
                        <div key={index} className="mb-4">
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className={`flex items-center justify-between w-full p-6 text-left rounded-xl transition-all duration-300 ${openIndex === index ? "bg-blue-50 text-primary shadow-sm" : "bg-gray-50 hover:bg-gray-100 text-gray-900"
                                    }`}
                            >
                                <span className="font-bold text-lg pr-8">{faq.question}</span>
                                <div className={`p-1 rounded-full ${openIndex === index ? "bg-primary text-white" : "bg-gray-200 text-gray-500"}`}>
                                    {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                                </div>
                            </button>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="p-6 pt-2 text-gray-600 leading-relaxed border-l-2 border-primary/20 ml-6">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
