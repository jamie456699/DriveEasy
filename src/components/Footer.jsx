import React from "react";
import { Link } from "react-router-dom";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiInstagram,
  FiTwitter,
  FiFacebook,
} from "react-icons/fi";
import { MdDirectionsCar } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0d1117] border-t border-white/5">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00e5c3] to-[#7b5cfa] flex items-center justify-center">
                <MdDirectionsCar className="text-[#060810] text-xl" />
              </div>
              <span className="text-xl font-black text-white">
                Drive<span className="text-[#00e5c3]">Easy</span>
              </span>
            </Link>
            <p className="text-[#5a6480] text-sm leading-relaxed mb-6">
              Nigeria's premier luxury car rental service. Delivering
              exceptional vehicles and unforgettable experiences since 2018.
            </p>
            <div className="flex gap-3">
              {[
                { icon: FiInstagram, color: "#E1306C", href: "#" },
                { icon: FiFacebook, color: "#1877F2", href: "#" },
                { icon: FiTwitter, color: "#1DA1F2", href: "#" },
                {
                  icon: FaWhatsapp,
                  color: "#25D366",
                  href: "https://wa.me/2348012345678",
                },
              ].map(function (social, i) {
                return (
                  <button
                    key={i}
                    onClick={function () {
                      window.open(social.href, "_blank");
                    }}
                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:scale-110 transition-transform duration-200"
                    style={{ color: social.color }}
                  >
                    <social.icon size={16} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { path: "/", label: "Home" },
                { path: "/cars", label: "Our Fleet" },
                { path: "/booking", label: "Book a Car" },
                { path: "/calculator", label: "Price Calculator" },
                { path: "/about", label: "About Us" },
                { path: "/locations", label: "Locations" },
              ].map(function (link) {
                return (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-[#5a6480] text-sm hover:text-[#00e5c3] transition-colors duration-200 flex items-center gap-2"
                    >
                      <span className="w-1 h-1 bg-[#00e5c3] rounded-full" />
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Support</h3>
            <ul className="space-y-3">
              {[
                { path: "/faq", label: "FAQ" },
                { path: "/insurance", label: "Insurance" },
                { path: "/contact", label: "Contact Us" },
                { path: "/locations", label: "Find a Location" },
              ].map(function (link) {
                return (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-[#5a6480] text-sm hover:text-[#00e5c3] transition-colors duration-200 flex items-center gap-2"
                    >
                      <span className="w-1 h-1 bg-[#00e5c3] rounded-full" />
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Newsletter */}
            <div className="mt-8">
              <h4 className="text-white font-bold mb-3">Newsletter</h4>
              <p className="text-[#5a6480] text-xs mb-3">
                Get exclusive deals and updates
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-[#131922] border border-white/5 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-[#00e5c3]/50 transition-colors"
                />
                <button className="px-4 py-2 bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-bold text-xs rounded-xl hover:shadow-lg hover:shadow-[#00e5c3]/25 transition-all duration-200">
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin
                  className="text-[#00e5c3] flex-shrink-0 mt-0.5"
                  size={16}
                />
                <div>
                  <p className="text-white text-sm font-medium">Head Office</p>
                  <p className="text-[#5a6480] text-xs">
                    123 Adeola Odeku Street, Victoria Island, Lagos
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="text-[#00e5c3] flex-shrink-0" size={16} />
                <div>
                  <p className="text-white text-sm font-medium">
                    +234 801 234 5678
                  </p>
                  <p className="text-[#5a6480] text-xs">24/7 Support Line</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-[#00e5c3] flex-shrink-0" size={16} />
                <div>
                  <p className="text-white text-sm font-medium">
                    info@driveeasy.ng
                  </p>
                  <p className="text-[#5a6480] text-xs">Email Support</p>
                </div>
              </li>
            </ul>

            {/* Emergency */}
            <div className="mt-6 p-4 bg-red-500/5 border border-red-500/20 rounded-xl">
              <p className="text-red-400 text-xs font-bold mb-1">
                🚨 Emergency Line
              </p>
              <p className="text-white font-bold">+234 800 DRIVE EASY</p>
              <p className="text-[#5a6480] text-xs">
                Available 24/7 for emergencies
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#5a6480] text-sm text-center">
            © 2025 DriveEasy Nigeria. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              function (item) {
                return (
                  <span
                    key={item}
                    className="text-[#5a6480] text-xs hover:text-[#00e5c3] cursor-pointer transition-colors duration-200"
                  >
                    {item}
                  </span>
                );
              },
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
