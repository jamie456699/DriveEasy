import React, { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { Link } from "react-router-dom";

const faqs = [
  {
    category: "Booking",
    questions: [
      {
        q: "How do I book a car on DriveEasy?",
        a: "Booking is simple! Browse our fleet, select your preferred car, choose your pickup and return dates, fill in your personal details and proceed to payment. The entire process takes less than 5 minutes.",
      },
      {
        q: "Can I modify or cancel my booking?",
        a: "Yes! You can modify or cancel your booking up to 24 hours before your pickup time at no extra charge. Cancellations made less than 24 hours before pickup may incur a cancellation fee.",
      },
      {
        q: "How far in advance can I book a car?",
        a: "You can book a car up to 6 months in advance. We recommend booking early especially for luxury and sports vehicles as they tend to get reserved quickly.",
      },
      {
        q: "Is there a minimum rental period?",
        a: "Our minimum rental period is 1 day (24 hours). There is no maximum rental period — you can rent for as long as you need.",
      },
    ],
  },
  {
    category: "Payment",
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit and debit cards including Visa, Mastercard and Verve. We also accept bank transfers and USSD payments for Nigerian bank accounts.",
      },
      {
        q: "Is my payment information secure?",
        a: "Absolutely! All payments are processed through our secure 256-bit SSL encrypted payment gateway. We never store your card details on our servers.",
      },
      {
        q: "Do you offer any discounts or promo codes?",
        a: "Yes! We regularly offer promo codes through our newsletter and social media channels. You can apply promo codes at checkout. Corporate clients also enjoy special discounted rates.",
      },
      {
        q: "Is there a security deposit required?",
        a: "A refundable security deposit is required for all rentals. The amount varies by vehicle category — Economy: ₦50,000, SUV: ₦150,000, Luxury: ₦300,000, Sports: ₦500,000. This is fully refunded upon safe return of the vehicle.",
      },
    ],
  },
  {
    category: "Vehicles",
    questions: [
      {
        q: "Are all your cars 2025 models?",
        a: "Yes! Our entire fleet consists of 2025 model vehicles. We update our fleet regularly to ensure you always drive the latest and most technologically advanced vehicles available.",
      },
      {
        q: "What happens if the car breaks down?",
        a: "All our vehicles come with 24/7 roadside assistance. In the unlikely event of a breakdown, simply call our emergency line and we will dispatch help immediately or provide you with a replacement vehicle.",
      },
      {
        q: "Can I take the car outside Lagos?",
        a: "Yes! You can drive our vehicles anywhere within Nigeria. For trips outside Nigeria, please contact us in advance as special arrangements and documentation may be required.",
      },
      {
        q: "Are the cars cleaned before each rental?",
        a: "Every vehicle in our fleet undergoes a thorough professional cleaning and mechanical inspection before each rental. We guarantee that your car will be spotless and in perfect working condition.",
      },
    ],
  },
  {
    category: "Requirements",
    questions: [
      {
        q: "What documents do I need to rent a car?",
        a: "You will need a valid Nigerian drivers license or international driving permit, a valid government-issued ID (National ID, International Passport or Voters Card) and a credit or debit card for payment.",
      },
      {
        q: "What is the minimum age to rent a car?",
        a: "You must be at least 21 years old to rent a car with DriveEasy. For luxury and sports vehicles, the minimum age is 25 years. A young driver surcharge may apply for drivers under 25.",
      },
      {
        q: "Do I need insurance to rent a car?",
        a: "Basic third-party insurance is included in all rentals at no extra cost. We strongly recommend our comprehensive full insurance add-on which covers collision damage, theft and personal accident.",
      },
    ],
  },
  {
    category: "Pickup & Return",
    questions: [
      {
        q: "Where can I pick up my car?",
        a: "We have 6 convenient pickup locations across Nigeria including Lagos Airport, Abuja Airport, Victoria Island, Lekki, Port Harcourt and Ikeja. We also offer home delivery for an additional fee.",
      },
      {
        q: "Can I return the car to a different location?",
        a: "Yes! One-way rentals are available. You can pick up at one location and return at another. A one-way fee applies depending on the distance between locations.",
      },
      {
        q: "What happens if I return the car late?",
        a: "A grace period of 1 hour is allowed. After that, late return charges apply at an hourly rate based on your vehicle category. Please contact us if you need to extend your rental.",
      },
    ],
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
          {open ? <FiChevronUp size={14} /> : <FiChevronDown size={14} />}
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

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const allCategories = [
    "All",
    ...faqs.map(function (f) {
      return f.category;
    }),
  ];

  const filteredFaqs = faqs
    .filter(function (section) {
      return activeCategory === "All" || section.category === activeCategory;
    })
    .map(function (section) {
      return {
        ...section,
        questions: section.questions.filter(function (q) {
          return (
            q.q.toLowerCase().includes(search.toLowerCase()) ||
            q.a.toLowerCase().includes(search.toLowerCase())
          );
        }),
      };
    })
    .filter(function (section) {
      return section.questions.length > 0;
    });

  return (
    <div className="min-h-screen bg-[#060810] pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl lg:text-6xl font-black text-white mb-6">
            Frequently Asked <span className="text-[#00e5c3]">Questions</span>
          </h1>
          <p className="text-[#8892aa] text-lg max-w-2xl mx-auto">
            Find answers to the most common questions about DriveEasy
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5a6480]">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search questions..."
            value={search}
            onChange={function (e) {
              setSearch(e.target.value);
            }}
            className="w-full bg-[#0d1117] border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-white text-sm outline-none focus:border-[#00e5c3]/50 transition-colors"
          />
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-3 mb-10">
          {allCategories.map(function (cat) {
            return (
              <button
                key={cat}
                onClick={function () {
                  setActiveCategory(cat);
                }}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-[#00e5c3] text-[#060810] shadow-lg shadow-[#00e5c3]/25"
                    : "bg-[#0d1117] border border-white/10 text-[#8892aa] hover:text-white hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* FAQ Sections */}
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-white text-xl font-bold mb-2">
              No results found
            </h3>
            <p className="text-[#5a6480]">
              Try searching with different keywords
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {filteredFaqs.map(function (section) {
              return (
                <div key={section.category}>
                  <h2 className="text-white font-black text-xl mb-4 flex items-center gap-3">
                    <span className="w-8 h-8 bg-[#00e5c3]/10 border border-[#00e5c3]/20 rounded-lg flex items-center justify-center text-[#00e5c3] text-sm">
                      {section.category.charAt(0)}
                    </span>
                    {section.category}
                  </h2>
                  <div className="space-y-3">
                    {section.questions.map(function (item, i) {
                      return (
                        <FAQItem key={i} question={item.q} answer={item.a} />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Still have questions */}
        <div className="mt-16 bg-gradient-to-br from-[#0d1117] to-[#131922] border border-white/5 rounded-3xl p-10 text-center">
          <div className="text-5xl mb-4">💬</div>
          <h2 className="text-white font-black text-2xl mb-3">
            Still Have Questions?
          </h2>
          <p className="text-[#8892aa] mb-8">
            Our friendly team is always ready to help you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-8 py-4 bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-bold rounded-2xl hover:shadow-lg hover:shadow-[#00e5c3]/25 hover:-translate-y-1 transition-all duration-300"
            >
              Contact Us
            </Link>
            <button
              onClick={function () {
                window.open("https://wa.me/2348012345678", "_blank");
              }}
              className="px-8 py-4 bg-green-500/10 border border-green-500/30 text-green-400 font-bold rounded-2xl hover:bg-green-500/20 transition-all duration-300"
            >
              WhatsApp Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
