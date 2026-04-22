import React, { useState } from "react";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiSend,
  FiCheck,
} from "react-icons/fi";
import { FaWhatsapp, FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const contactInfo = [
  {
    icon: FiPhone,
    title: "Phone",
    details: ["+234 801 234 5678", "+234 802 345 6789"],
    color: "#00e5c3",
  },
  {
    icon: FiMail,
    title: "Email",
    details: ["info@driveeasy.ng", "support@driveeasy.ng"],
    color: "#7b5cfa",
  },
  {
    icon: FiMapPin,
    title: "Head Office",
    details: ["123 Adeola Odeku Street", "Victoria Island, Lagos"],
    color: "#ff6b6b",
  },
  {
    icon: FiClock,
    title: "Working Hours",
    details: ["Monday - Friday: 8am - 8pm", "Saturday - Sunday: 9am - 6pm"],
    color: "#ffd93d",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = function (e) {
    setFormData(function (prev) {
      return { ...prev, [e.target.name]: e.target.value };
    });
  };

  const handleSubmit = function (e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(function () {
      setLoading(false);
      setSubmitted(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#060810] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl lg:text-7xl font-black text-white mb-6">
            Contact <span className="text-[#00e5c3]">Us</span>
          </h1>
          <p className="text-[#8892aa] text-xl max-w-2xl mx-auto">
            We are here to help. Reach out to us through any of the channels
            below.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map(function (info, i) {
            return (
              <div
                key={i}
                className="bg-[#0d1117] border border-white/5 rounded-2xl p-6 hover:border-[#00e5c3]/20 hover:-translate-y-2 transition-all duration-300 text-center"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: info.color + "20" }}
                >
                  <info.icon
                    style={{ color: info.color }}
                    className="text-2xl"
                  />
                </div>
                <h3 className="text-white font-bold text-lg mb-3">
                  {info.title}
                </h3>
                {info.details.map(function (detail, j) {
                  return (
                    <p key={j} className="text-[#5a6480] text-sm">
                      {detail}
                    </p>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-8">
            <h2 className="text-white font-black text-2xl mb-2">
              Send Us a Message
            </h2>
            <p className="text-[#5a6480] text-sm mb-8">
              We will get back to you within 24 hours
            </p>

            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-[#00e5c3]/10 border-2 border-[#00e5c3] rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                  <FiCheck className="text-[#00e5c3] text-3xl" />
                </div>
                <h3 className="text-white font-black text-2xl mb-3">
                  Message Sent!
                </h3>
                <p className="text-[#8892aa]">
                  Thank you for reaching out. Our team will get back to you
                  shortly.
                </p>
                <button
                  onClick={function () {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      subject: "",
                      message: "",
                    });
                  }}
                  className="mt-6 px-8 py-3 bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-bold rounded-xl hover:shadow-lg transition-all duration-200"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#5a6480] uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="w-full bg-[#131922] border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#5a6480] uppercase tracking-wider mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full bg-[#131922] border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#5a6480] uppercase tracking-wider mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+234 801 234 5678"
                    className="w-full bg-[#131922] border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#5a6480] uppercase tracking-wider mb-2">
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#131922] border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
                  >
                    <option value="">Select a subject</option>
                    <option>Car Rental Inquiry</option>
                    <option>Booking Support</option>
                    <option>Payment Issue</option>
                    <option>Fleet Information</option>
                    <option>Corporate Partnership</option>
                    <option>General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-[#5a6480] uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us how we can help you..."
                    className="w-full bg-[#131922] border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                    loading
                      ? "bg-[#131922] text-[#5a6480] cursor-not-allowed"
                      : "bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] hover:shadow-lg hover:shadow-[#00e5c3]/25 hover:-translate-y-0.5"
                  }`}
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-[#5a6480] border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right side */}
          <div className="space-y-6">
            {/* Map placeholder */}
            <div className="bg-[#0d1117] border border-white/5 rounded-2xl overflow-hidden h-64 relative">
              <img
                src="https://images.unsplash.com/photo-1577086664693-894d8405334a?w=800&q=80"
                alt="Location"
                className="w-full h-full object-cover opacity-40"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#00e5c3] rounded-full flex items-center justify-center mx-auto mb-3 animate-bounce">
                    <FiMapPin className="text-[#060810] text-xl" />
                  </div>
                  <p className="text-white font-bold">Victoria Island, Lagos</p>
                  <p className="text-[#5a6480] text-sm">
                    123 Adeola Odeku Street
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-6">
              <h3 className="text-white font-bold text-lg mb-4">
                Chat With Us
              </h3>
              <button
                onClick={function () {
                  window.open("https://wa.me/2347086045754", "_blank");
                }}
                className="w-full py-4 bg-green-500/10 border border-green-500/30 text-green-400 font-bold rounded-xl flex items-center justify-center gap-3 hover:bg-green-500/20 transition-all duration-200"
              >
                <FaWhatsapp className="text-2xl" />
                Chat on WhatsApp
              </button>
            </div>

            {/* Social Media */}
            <div className="bg-[#0d1117] border border-white/5 rounded-2xl p-6">
              <h3 className="text-white font-bold text-lg mb-4">Follow Us</h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  {
                    icon: FaInstagram,
                    label: "Instagram",
                    color: "#E1306C",
                    handle: "@driveeasy.ng",
                  },
                  {
                    icon: FaFacebook,
                    label: "Facebook",
                    color: "#1877F2",
                    handle: "DriveEasy Nigeria",
                  },
                  {
                    icon: FaTwitter,
                    label: "Twitter",
                    color: "#1DA1F2",
                    handle: "@DriveEasyNG",
                  },
                ].map(function (social, i) {
                  return (
                    <div
                      key={i}
                      className="flex flex-col items-center gap-2 p-3 bg-[#131922] rounded-xl border border-white/5 hover:border-white/20 transition-all duration-200 cursor-pointer"
                    >
                      <social.icon
                        style={{ color: social.color }}
                        className="text-2xl"
                      />
                      <span className="text-white text-xs font-bold">
                        {social.label}
                      </span>
                      <span className="text-[#5a6480] text-xs text-center">
                        {social.handle}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* FAQ link */}
            <div className="bg-gradient-to-br from-[#0d1117] to-[#131922] border border-white/5 rounded-2xl p-6 text-center">
              <h3 className="text-white font-bold text-lg mb-2">
                Have Questions?
              </h3>
              <p className="text-[#5a6480] text-sm mb-4">
                Check our FAQ page for quick answers
              </p>
              <a
                href="/faq"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#00e5c3]/10 border border-[#00e5c3]/30 text-[#00e5c3] font-bold text-sm rounded-xl hover:bg-[#00e5c3]/20 transition-all duration-200"
              >
                View FAQ
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
