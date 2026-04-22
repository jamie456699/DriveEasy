import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FiAward, FiUsers, FiStar } from "react-icons/fi";
import { MdSupportAgent } from "react-icons/md";

const team = [
  {
    name: "Madu Lawrence Okorocha",
    role: "CEO & Founder",
    image:
      "https://i.ibb.co/rGwp3Gcj/Whats-App-Image-2026-04-20-at-22-52-46.jpg",
    bio: "15+ years in premium automotive industry",
  },
  {
    name: "Safiya Suleiman",
    role: "Head of Operations",
    image:
      "https://i.ibb.co/bgFxrJqn/Whats-App-Image-2026-04-20-at-14-57-16.jpg",
    bio: "Expert in logistics and customer experience",
  },
  {
    name: "Michael Oluwaseun Adebayo",
    role: "Fleet Manager",
    image:
      "https://i.ibb.co/9m3K8gVT/Whats-App-Image-2026-04-20-at-14-57-23.jpg",
    bio: "Certified automotive engineer with 10+ years",
  },
  {
    name: "Onoja Jhonbosco",
    role: "Customer Relations",
    image:
      "https://i.ibb.co/zTs4SmyS/Whats-App-Image-2026-04-20-at-23-12-25.jpg",
    bio: "Dedicated to exceptional client experiences",
  },
  {
    name: "Gloria Ijeoma Aleke",
    role: "Sales Director",
    image:
      "https://i.ibb.co/ccYVMRRt/Whats-App-Image-2026-04-20-at-23-13-43.jpg",
    bio: "Driving revenue growth across all locations",
  },
  {
    name: "Ene Patience Ogbaje",
    role: "Marketing Manager",
    image:
      "https://i.ibb.co/PzJGsqfG/Whats-App-Image-2026-04-20-at-14-25-40.jpg",
    bio: "Creative strategist with passion for brands",
  },
  {
    name: "Engr. Daniel Olumide Adeyemi",
    role: "Lead Mechanic",
    image:
      "https://i.ibb.co/ymHPrd6t/Whats-App-Image-2026-04-20-at-23-31-03.jpg",
    bio: "Ensures every vehicle is in perfect condition",
  },
  {
    name: "Ekpo Juliet",
    role: "Finance Director",
    image:
      "https://i.ibb.co/Rp2sTthg/Whats-App-Image-2026-04-20-at-14-16-54.jpg",
    bio: "Managing financial excellence since 2019",
  },
  {
    name: "Godwin Aniefiok Udoh",
    role: "IT Manager",
    image:
      "https://i.ibb.co/DgfGRjnQ/Whats-App-Image-2026-04-20-at-14-11-06.jpg",
    bio: "Building the technology behind DriveEasy",
  },
  {
    name: "Ezinne Sofia Ndulue",
    role: "HR Manager",
    image:
      "https://i.ibb.co/ch6Dydxd/Whats-App-Image-2026-04-20-at-23-34-53.jpg",
    bio: "Building our world-class team culture",
  },
  {
    name: "Esther Pwajok",
    role: "Logistics Manager",
    image:
      "https://i.ibb.co/KzVqnt0D/Whats-App-Image-2026-04-20-at-23-36-10.jpg",
    bio: "Coordinating seamless vehicle deliveries",
  },
  {
    name: "Charles Osaro Edebiri",
    role: "Brand Ambassador",
    image:
      "https://i.ibb.co/h1sDf9ty/Whats-App-Image-2026-04-20-at-14-36-49.jpg",
    bio: "The face of DriveEasy across Nigeria",
  },
  {
    name: "Rotimi Fasanya",
    role: "Security Head",
    image:
      "https://i.ibb.co/1t7xTF6D/Whats-App-Image-2026-04-21-at-00-40-22.jpg",
    bio: "Keeping our fleet and clients safe always",
  },
  {
    name: "Joy Oghenekevwe Omo-Agege",
    role: "Customer Support",
    image:
      "https://i.ibb.co/TBCqs8NF/Whats-App-Image-2026-04-21-at-00-32-24.jpg",
    bio: "24/7 support for all our valued clients",
  },
];

const awards = [
  {
    year: "2024",
    title: "Best Car Rental Service",
    org: "Nigeria Business Awards",
  },
  {
    year: "2024",
    title: "Customer Excellence Award",
    org: "West Africa Travel Awards",
  },
  { year: "2023", title: "Top Premium Fleet", org: "Auto Industry Nigeria" },
  { year: "2023", title: "Most Trusted Brand", org: "Consumer Choice Awards" },
  {
    year: "2022",
    title: "Best Luxury Experience",
    org: "Lagos Business Awards",
  },
  { year: "2022", title: "Innovation Award", org: "Nigeria Tech Awards" },
];

const values = [
  {
    icon: FiAward,
    title: "Excellence",
    description:
      "We maintain the highest standards in every vehicle and service.",
    color: "#00e5c3",
  },
  {
    icon: FiUsers,
    title: "Customer First",
    description:
      "Every decision we make is guided by what is best for our customers.",
    color: "#7b5cfa",
  },
  {
    icon: FiStar,
    title: "Quality",
    description:
      "Only the finest 2025 model vehicles make it into our premium fleet.",
    color: "#ffd93d",
  },
  {
    icon: MdSupportAgent,
    title: "Reliability",
    description: "Available 24/7 to ensure your journey is always smooth.",
    color: "#ff6b6b",
  },
];

function RotatingAwards() {
  const containerRef = useRef(null);
  const angleRef = useRef(0);
  const rafRef = useRef(null);

  useEffect(function () {
    const container = containerRef.current;
    if (!container) return;

    const total = awards.length;
    const radius = window.innerWidth < 640 ? 160 : 280;

    function animate() {
      angleRef.current += 0.003;
      const cards = container.querySelectorAll(".award-card");
      cards.forEach(function (card, i) {
        const angle = angleRef.current + (i / total) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const scale = (z + radius + 100) / (radius * 2 + 100);
        const opacity = 0.4 + scale * 0.6;
        card.style.transform =
          "translateX(" + x + "px) scale(" + (0.7 + scale * 0.4) + ")";
        card.style.opacity = opacity;
        card.style.zIndex = Math.floor(scale * 100);
      });
      rafRef.current = requestAnimationFrame(animate);
    }

    animate();
    return function () {
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="relative h-64 flex items-center justify-center overflow-hidden">
      {/* Center glow */}
      <div className="absolute w-32 h-32 bg-[#00e5c3]/10 rounded-full blur-3xl" />

      <div
        ref={containerRef}
        className="relative flex items-center justify-center w-full h-full"
      >
        {awards.map(function (award, i) {
          return (
            <div
              key={i}
              className="award-card absolute transition-none"
              style={{ willChange: "transform, opacity" }}
            >
              {/* Plaque */}
              <div className="w-48 bg-gradient-to-br from-[#1a1400] via-[#2a2000] to-[#1a1400] border-2 border-[#ffd93d]/40 rounded-2xl p-4 shadow-2xl shadow-[#ffd93d]/10 relative overflow-hidden">
                {/* Plaque shine */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#ffd93d]/5 via-transparent to-transparent rounded-2xl" />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ffd93d]/50 to-transparent" />

                {/* Trophy icon */}
                <div className="w-10 h-10 bg-[#ffd93d]/10 border border-[#ffd93d]/30 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <FiAward className="text-[#ffd93d] text-xl" />
                </div>

                {/* Year */}
                <div className="text-[#ffd93d] text-xs font-black text-center mb-1 tracking-widest">
                  {award.year}
                </div>

                {/* Title */}
                <h3 className="text-white font-black text-xs text-center leading-tight mb-2">
                  {award.title}
                </h3>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-[#ffd93d]/30 to-transparent mb-2" />

                {/* Org */}
                <p className="text-[#ffd93d]/60 text-xs text-center leading-tight">
                  {award.org}
                </p>

                {/* Bottom decoration */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ffd93d]/30 to-transparent" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <div className="min-h-screen bg-[#060810] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Hero */}
        <div className="text-center mb-20">
          <h1 className="text-5xl lg:text-7xl font-black text-white mb-6">
            About <span className="text-[#00e5c3]">DriveEasy</span>
          </h1>
          <p className="text-[#8892aa] text-xl max-w-3xl mx-auto leading-relaxed">
            Nigeria's premier luxury car rental service, delivering exceptional
            vehicles and unforgettable experiences since 2018.
          </p>
        </div>

        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-4xl font-black text-white mb-6">
              Our <span className="text-[#00e5c3]">Story</span>
            </h2>
            <p className="text-[#8892aa] leading-relaxed mb-4">
              DriveEasy was founded in 2018 with a simple vision — to provide
              Nigerians with access to the world's finest vehicles without the
              burden of ownership. What started as a small fleet of 10 cars in
              Lagos has grown into Nigeria's most trusted premium car rental
              company.
            </p>
            <p className="text-[#8892aa] leading-relaxed mb-4">
              Today, we operate a fleet of 500+ vehicles across 6 locations,
              serving thousands of satisfied clients ranging from business
              executives to families celebrating special occasions.
            </p>
            <p className="text-[#8892aa] leading-relaxed mb-8">
              Our commitment to excellence, reliability and customer
              satisfaction has made us the go-to choice for premium car rental
              in Nigeria.
            </p>
            <Link
              to="/cars"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-bold rounded-2xl hover:shadow-lg hover:shadow-[#00e5c3]/25 hover:-translate-y-1 transition-all duration-300"
            >
              Explore Our Fleet
            </Link>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&q=80"
              alt="DriveEasy Office"
              className="w-full h-80 object-cover rounded-3xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060810]/50 to-transparent rounded-3xl" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: "500+", label: "Cars" },
                  { value: "10K+", label: "Clients" },
                  { value: "6", label: "Locations" },
                ].map(function (stat, i) {
                  return (
                    <div
                      key={i}
                      className="bg-[#060810]/80 backdrop-blur-sm border border-white/10 rounded-xl p-3 text-center"
                    >
                      <p className="text-[#00e5c3] font-black text-xl">
                        {stat.value}
                      </p>
                      <p className="text-white text-xs">{stat.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-white mb-4">
              Our <span className="text-[#00e5c3]">Values</span>
            </h2>
            <p className="text-[#8892aa]">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(function (value, i) {
              return (
                <div
                  key={i}
                  className="bg-[#0d1117] border border-white/5 rounded-2xl p-6 hover:border-[#00e5c3]/20 hover:-translate-y-2 transition-all duration-300 text-center"
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: value.color + "20" }}
                  >
                    <value.icon
                      style={{ color: value.color }}
                      className="text-2xl"
                    />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">
                    {value.title}
                  </h3>
                  <p className="text-[#5a6480] text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Awards - Rotating Plaques */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-white mb-4">
              Our <span className="text-[#ffd93d]">Awards</span>
            </h2>
            <p className="text-[#8892aa]">
              Recognition for our commitment to excellence
            </p>
          </div>
          <div className="bg-[#0d1117] border border-white/5 rounded-3xl py-12 px-4 overflow-hidden">
            <RotatingAwards />
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-white mb-4">
              Meet The <span className="text-[#00e5c3]">Team</span>
            </h2>
            <p className="text-[#8892aa]">
              The passionate people behind DriveEasy
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {team.map(function (member, i) {
              return (
                <div
                  key={i}
                  className="bg-[#0d1117] border border-white/5 rounded-2xl overflow-hidden hover:border-[#00e5c3]/20 hover:-translate-y-2 transition-all duration-300 group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                      onError={function (e) {
                        e.target.src =
                          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] to-transparent" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-bold">{member.name}</h3>
                    <p className="text-[#00e5c3] text-xs font-medium mb-1">
                      {member.role}
                    </p>
                    <p className="text-[#5a6480] text-xs">{member.bio}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-[#0d1117] to-[#131922] border border-white/5 rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00e5c3]/5 via-transparent to-[#7b5cfa]/5" />
            <div className="relative z-10">
              <h2 className="text-4xl font-black text-white mb-4">
                Ready to <span className="text-[#00e5c3]">Experience</span>{" "}
                DriveEasy?
              </h2>
              <p className="text-[#8892aa] mb-8">
                Join thousands of satisfied customers across Nigeria
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/cars"
                  className="px-8 py-4 bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-bold rounded-2xl hover:shadow-lg hover:shadow-[#00e5c3]/25 hover:-translate-y-1 transition-all duration-300"
                >
                  Browse Cars
                </Link>
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all duration-300"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
