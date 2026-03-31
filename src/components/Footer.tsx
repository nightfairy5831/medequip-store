import React from "react";
import Link from "next/link";
import { PhoneIcon, MailIcon, MapPinIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-primary">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path d="M12 2L14 6H10L12 2Z" fill="currentColor" />
                  <rect x="10" y="6" width="4" height="12" rx="1" fill="currentColor" />
                  <rect x="6" y="10" width="12" height="4" rx="1" fill="currentColor" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">MedEquip</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your trusted partner for high-quality medical equipment. We provide healthcare professionals with reliable, certified equipment for exceptional patient care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/products", label: "All Products" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-secondary-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Categories</h3>
            <ul className="space-y-3">
              {[
                "Diagnostic Equipment",
                "Surgical Instruments",
                "Patient Monitoring",
                "Laboratory Equipment",
                "Respiratory Care",
                "Mobility & Rehabilitation",
              ].map((cat) => (
                <li key={cat}>
                  <Link
                    href="/products"
                    className="text-gray-400 hover:text-secondary-400 transition-colors text-sm"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPinIcon size={18} className="text-secondary-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">
                  1234 Medical Center Dr,<br />
                  Healthcare City, HC 56789
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <PhoneIcon size={18} className="text-secondary-400 flex-shrink-0" />
                <span className="text-sm text-gray-400">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <MailIcon size={18} className="text-secondary-400 flex-shrink-0" />
                <span className="text-sm text-gray-400">info@medequipstore.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-gray-500 text-sm">
            &copy; 2026 MedEquip Store. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <Link href="#" className="text-gray-500 hover:text-secondary-400 text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-gray-500 hover:text-secondary-400 text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
