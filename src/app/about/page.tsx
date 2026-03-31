import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldIcon,
  AwardIcon,
  TruckIcon,
  HeadphonesIcon,
  ArrowRightIcon,
  CheckIcon,
} from "@/components/Icons";

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=1920&h=800&fit=crop"
            alt="Medical professionals"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-800/85 to-primary-700/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-secondary-300 font-medium text-sm uppercase tracking-widest mb-3">
              About MedEquip
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Empowering Healthcare With{" "}
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #00B4A6, #66E7E0)",
                }}
              >
                Quality Equipment
              </span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              For over 15 years, MedEquip Store has been the trusted partner of
              healthcare professionals worldwide, providing certified, premium
              medical equipment that makes a difference in patient care.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-secondary-600 font-medium text-sm uppercase tracking-widest mb-2">
                Our Mission
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Delivering <span className="gradient-text">Excellence</span> in
                Medical Equipment
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                At MedEquip Store, our mission is to make high-quality, certified
                medical equipment accessible to healthcare facilities of all
                sizes. We believe that every patient deserves the best care, and
                that starts with the right equipment.
              </p>
              <ul className="space-y-3">
                {[
                  "ISO 13485 and FDA certified equipment",
                  "Partnerships with 50+ leading manufacturers",
                  "Serving 10,000+ healthcare facilities worldwide",
                  "24/7 expert technical support",
                  "30-day satisfaction guarantee",
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <div className="w-5 h-5 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckIcon size={12} className="text-white" />
                    </div>
                    <span className="text-gray-600 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=800&h=600&fit=crop"
                alt="Medical lab"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "15+", label: "Years in Business" },
              { value: "10K+", label: "Happy Clients" },
              { value: "500+", label: "Products" },
              { value: "50+", label: "Manufacturing Partners" },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </p>
                <p className="text-white/70 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-secondary-600 font-medium text-sm uppercase tracking-widest mb-2">
              Our Values
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              What <span className="gradient-text">Drives</span> Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: ShieldIcon,
                title: "Quality Assurance",
                description:
                  "Every product undergoes rigorous testing and must meet international quality standards before reaching our customers.",
              },
              {
                icon: AwardIcon,
                title: "Innovation",
                description:
                  "We continuously seek the latest medical technologies to help healthcare providers deliver better patient outcomes.",
              },
              {
                icon: HeadphonesIcon,
                title: "Customer First",
                description:
                  "Our dedicated support team provides personalized assistance from product selection through post-purchase support.",
              },
              {
                icon: TruckIcon,
                title: "Reliability",
                description:
                  "We ensure timely delivery and consistent availability of essential medical equipment when you need it most.",
              },
            ].map((value, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto mb-6">
                  <value.icon size={28} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-secondary-600 font-medium text-sm uppercase tracking-widest mb-2">
              Our Leadership
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Meet Our <span className="gradient-text">Team</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Dr. Robert Hayes",
                role: "CEO & Founder",
                initials: "RH",
              },
              {
                name: "Sarah Martinez",
                role: "Head of Operations",
                initials: "SM",
              },
              {
                name: "David Kim",
                role: "Chief Technology Officer",
                initials: "DK",
              },
              {
                name: "Lisa Thompson",
                role: "Quality Assurance Director",
                initials: "LT",
              },
            ].map((member, i) => (
              <div
                key={i}
                className="text-center group"
              >
                <div className="w-32 h-32 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold group-hover:shadow-lg transition-shadow">
                  {member.initials}
                </div>
                <h3 className="font-semibold text-gray-900 text-lg">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-dark text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Partner With Us for Your Equipment Needs
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Whether you are outfitting a new facility or upgrading existing
            equipment, our team is ready to help you find the right solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products" className="btn-gradient px-8 py-4 text-lg">
              Browse Products
              <ArrowRightIcon size={20} className="ml-2" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors text-lg"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
