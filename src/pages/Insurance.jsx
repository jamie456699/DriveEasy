import React, { useState } from "react";
import { FiShield, FiCheck, FiX, FiPhone } from "react-icons/fi";
import { Link } from "react-router-dom";

const plans = [
  {
    id: "basic",
    name: "Basic Cover",
    price: 0,
    color: "#5a6480",
    badge: "Included Free",
    description:
      "Standard third-party liability coverage included with every rental at no extra cost.",
    features: [
      { text: "Third-party liability", included: true },
      { text: "Fire damage cover", included: true },
      { text: "Theft protection", included: false },
      { text: "Collision damage waiver", included: false },
      { text: "Personal accident cover", included: false },
      { text: "Windscreen protection", included: false },
      { text: "Roadside assistance", included: false },
      { text: "No excess on claims", included: false },
    ],
  },
  {
    id: "standard",
    name: "Standard Cover",
    price: 15,
    color: "#7b5cfa",
    badge: "Most Popular",
    description:
      "Comprehensive coverage for peace of mind during your rental period.",
    features: [
      { text: "Third-party liability", included: true },
      { text: "Fire damage cover", included: true },
      { text: "Theft protection", included: true },
      { text: "Collision damage waiver", included: true },
      { text: "Personal accident cover", included: false },
      { text: "Windscreen protection", included: false },
      { text: "Roadside assistance", included: true },
      { text: "No excess on claims", included: false },
    ],
  },
  {
    id: "premium",
    name: "Premium Cover",
    price: 25,
    color: "#00e5c3",
    badge: "Best Value",
    description:
      "Our most comprehensive insurance package with zero excess and full protection.",
    features: [
      { text: "Third-party liability", included: true },
      { text: "Fire damage cover", included: true },
      { text: "Theft protection", included: true },
      { text: "Collision damage waiver", included: true },
      { text: "Personal accident cover", included: true },
      { text: "Windscreen protection", included: true },
      { text: "Roadside assistance", included: true },
      { text: "No excess on claims", included: true },
    ],
  },
];

const faqs = [
  {
    q: "What is a collision damage waiver?",
    a: "A Collision Damage Waiver (CDW) reduces your financial liability if the rental vehicle is damaged in a collision. Without CDW, you may be responsible for the full cost of repairs.",
  },
  {
    q: "What is an excess on a claim?",
    a: "An excess is the amount you pay towards a claim before the insurance covers the rest. Our Premium Cover eliminates this completely so you pay nothing in the event of a claim.",
  },
  {
    q: "Does insurance cover personal belongings?",
    a: "Our insurance covers the vehicle and personal accident protection for the driver and passengers. Personal belongings are not covered — we recommend using your personal travel insurance for valuables.",
  },
  {
    q: "Am I covered if someone else drives the car?",
    a: "Additional drivers can be added to your rental agreement for a small fee. All drivers must be listed on the agreement to be covered by insurance. Unlisted drivers are not covered.",
  },
  {
    q: "What happens if I have an accident?",
    a: "In case of an accident, stay calm and ensure everyone is safe. Call our 24/7 emergency line immediately. Do not admit liability. Take photos of the scene and exchange details with other parties involved.",
  },
];

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`border rounded-xl overflow-hidden transition-all duration-300 ${open ? "border-[#00e5c3]/30 bg-[#00e5c3]/5" : "border-white/5 bg-[#0d1117]"}`}
    >
      <button
        onClick={function () {
          setOpen(!open);
        }}
        className="w-full flex items-center justify-between p-5 text-left"
      >
        <span className="text-white font-semibold text-sm pr-4">
          {question}
        </span>
        <div
          className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 ${open ? "bg-[#00e5c3] text-[#060810]" : "bg-[#131922] text-[#5a6480]"}`}
        >
          {open ? "−" : "+"}
        </div>
      </button>
      {open && (
        <div className="px-5 pb-5">
          <div className="h-px bg-[#00e5c3]/20 mb-4" />
          <p className="text-[#8892aa] text-sm leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function Insurance() {
  const [selected, setSelected] = useState("premium");

  return (
    <div className="min-h-screen bg-[#060810] pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#00e5c3]/10 border border-[#00e5c3]/20 rounded-full text-[#00e5c3] text-sm font-medium mb-6">
            <FiShield />
            Drive With Confidence
          </div>
          <h1 className="text-5xl lg:text-7xl font-black text-white mb-6">
            Insurance <span className="text-[#00e5c3]">Coverage</span>
          </h1>
          <p className="text-[#8892aa] text-xl max-w-2xl mx-auto">
            Choose the right coverage for your rental and drive with complete
            peace of mind
          </p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {plans.map(function (plan) {
            const isSelected = selected === plan.id;
            return (
              <div
                key={plan.id}
                onClick={function () {
                  setSelected(plan.id);
                }}
                className={`relative bg-[#0d1117] border rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-2 ${
                  isSelected
                    ? "border-[#00e5c3]/50 shadow-2xl shadow-[#00e5c3]/10"
                    : "border-white/5 hover:border-white/20"
                }`}
              >
                {/* Badge */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span
                    className="px-4 py-1 rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: plan.color }}
                  >
                    {plan.badge}
                  </span>
                </div>

                {/* Selected indicator */}
                {isSelected && (
                  <div className="absolute top-4 right-4 w-6 h-6 bg-[#00e5c3] rounded-full flex items-center justify-center">
                    <FiCheck className="text-[#060810] text-xs" />
                  </div>
                )}

                <div className="mt-4 mb-6">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: plan.color + "20" }}
                  >
                    <FiShield
                      style={{ color: plan.color }}
                      className="text-xl"
                    />
                  </div>
                  <h3 className="text-white font-black text-xl mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-[#5a6480] text-sm mb-4">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline gap-1">
                    {plan.price === 0 ? (
                      <span className="text-[#00e5c3] font-black text-2xl">
                        FREE
                      </span>
                    ) : (
                      <>
                        <span
                          style={{ color: plan.color }}
                          className="font-black text-3xl"
                        >
                          ${plan.price}
                        </span>
                        <span className="text-[#5a6480] text-sm">/day</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  {plan.features.map(function (feature, i) {
                    return (
                      <div key={i} className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${feature.included ? "bg-[#00e5c3]/10" : "bg-red-500/10"}`}
                        >
                          {feature.included ? (
                            <FiCheck className="text-[#00e5c3] text-xs" />
                          ) : (
                            <FiX className="text-red-400 text-xs" />
                          )}
                        </div>
                        <span
                          className={`text-sm ${feature.included ? "text-white" : "text-[#5a6480] line-through"}`}
                        >
                          {feature.text}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <button
                  className="mt-6 w-full py-3 rounded-xl font-bold text-sm transition-all duration-200"
                  style={{
                    backgroundColor: isSelected ? plan.color : "transparent",
                    color: isSelected ? "#060810" : plan.color,
                    border: "1px solid " + plan.color + "50",
                  }}
                >
                  {isSelected ? "✓ Selected" : "Select Plan"}
                </button>
              </div>
            );
          })}
        </div>

        {/* What is covered */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-white mb-4">
              What Is <span className="text-[#00e5c3]">Covered</span>
            </h2>
            <p className="text-[#8892aa]">
              Understanding your protection with DriveEasy insurance
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "🚗",
                title: "Vehicle Damage",
                description:
                  "Coverage for damage to the rental vehicle caused by accidents, vandalism or natural events depending on your plan.",
              },
              {
                icon: "🔒",
                title: "Theft Protection",
                description:
                  "If the vehicle is stolen, our Standard and Premium plans cover the full replacement value of the vehicle.",
              },
              {
                icon: "👤",
                title: "Personal Accident",
                description:
                  "Our Premium plan provides personal accident coverage for the driver and all passengers in the vehicle.",
              },
              {
                icon: "🛣️",
                title: "Roadside Assistance",
                description:
                  "Available with Standard and Premium plans. We will come to you 24/7 for breakdowns, flat tyres and fuel emergencies.",
              },
              {
                icon: "🪟",
                title: "Windscreen Cover",
                description:
                  "Exclusive to our Premium plan, windscreen and glass damage is fully covered with no excess to pay.",
              },
              {
                icon: "⚖️",
                title: "Third-Party Liability",
                description:
                  "Included free with all rentals. Covers legal costs and compensation if you are involved in an accident with a third party.",
              },
            ].map(function (item, i) {
              return (
                <div
                  key={i}
                  className="bg-[#0d1117] border border-white/5 rounded-2xl p-6 hover:border-[#00e5c3]/20 transition-all duration-300"
                >
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h3 className="text-white font-bold text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#5a6480] text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-white mb-4">
              Insurance <span className="text-[#00e5c3]">FAQ</span>
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map(function (faq, i) {
              return <FAQItem key={i} question={faq.q} answer={faq.a} />;
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-br from-[#0d1117] to-[#131922] border border-white/5 rounded-3xl p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#00e5c3]/5 via-transparent to-[#7b5cfa]/5" />
          <div className="relative z-10">
            <FiShield className="text-[#00e5c3] text-5xl mx-auto mb-4" />
            <h2 className="text-white font-black text-3xl mb-3">
              Need Help Choosing?
            </h2>
            <p className="text-[#8892aa] mb-8">
              Our insurance experts are available 24/7 to help you choose the
              right coverage
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/booking"
                className="px-8 py-4 bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-bold rounded-2xl hover:shadow-lg hover:shadow-[#00e5c3]/25 hover:-translate-y-1 transition-all duration-300"
              >
                Book With Insurance
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <FiPhone />
                Talk to an Expert
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
