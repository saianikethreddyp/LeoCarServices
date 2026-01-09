import Link from "next/link";
import { Car, MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Company Info */}
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="bg-primary p-2 rounded-lg text-white">
                                <Car size={24} />
                            </div>
                            <span className="text-xl font-bold text-white">Leo Car Service</span>
                        </div>
                        <p className="mb-6 leading-relaxed">
                            Professional car repair and maintenance services in Hyderabad.
                            Committed to quality, transparency, and customer satisfaction.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors text-white">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-secondary transition-colors text-white">
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
                            <li><Link href="#about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="#services" className="hover:text-primary transition-colors">Services</Link></li>
                            <li><Link href="#reviews" className="hover:text-primary transition-colors">Reviews</Link></li>
                            <li><Link href="#contact" className="hover:text-primary transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Our Services */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-6">Our Services</h3>
                        <ul className="space-y-3">
                            <li className="hover:text-primary transition-colors cursor-pointer">Car Towing</li>
                            <li className="hover:text-primary transition-colors cursor-pointer">Denting & Painting</li>
                            <li className="hover:text-primary transition-colors cursor-pointer">General Service</li>
                            <li className="hover:text-primary transition-colors cursor-pointer">Car Wash</li>
                            <li className="hover:text-primary transition-colors cursor-pointer">AC Repair</li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-6">Contact Info</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-primary mt-1 flex-shrink-0" size={20} />
                                <span>
                                    Plot No 1, Ammadaya Colony, Beside Birla International School,
                                    Sri Rama Hills, LB Nagar, Hyderabad-500074
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-primary flex-shrink-0" size={20} />
                                <a href="tel:08734947964" className="hover:text-white transition-colors">
                                    08734947964
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-primary flex-shrink-0" size={20} />
                                <a href="mailto:info@leocarservices.com" className="hover:text-white transition-colors">
                                    info@leocarservices.com
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Areas Served */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-6">Areas Served</h3>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li>LB Nagar</li>
                            <li>Vanasthalipuram</li>
                            <li>Hayathnagar</li>
                            <li>Dilsukhnagar</li>
                            <li>Hastinapuram</li>
                            <li>Saroornagar</li>
                            <li>Kothapet</li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
                    <p>© {new Date().getFullYear()} Leo Car Service. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
