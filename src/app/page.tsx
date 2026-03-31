import React from "react";
import Image from "next/image";
import Link from "next/link";
import { categories, getFeaturedProducts, testimonials } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import {
  ShieldIcon,
  TruckIcon,
  AwardIcon,
  HeadphonesIcon,
  StarIcon,
  ArrowRightIcon,
  ChevronRightIcon,
} from "@/components/Icons";

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920&h=1080&fit=crop"
            alt="Medical facility"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-800/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <p className="text-secondary-300 font-medium text-sm uppercase tracking-widest mb-4">
              Trusted Medical Equipment Supplier
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Premium{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg, #00B4A6, #66E7E0)" }}>
                Medical Equipment
              </span>{" "}
              for Healthcare Professionals
            </h1>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Discover our curated collection of certified, high-quality medical
              devices and instruments. From diagnostic tools to surgical
              equipment, we provide everything your practice needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products" className="btn-gradient text-lg px-8 py-4">
                Shop Now
                <ArrowRightIcon size={20} className="ml-2" />
              </Link>
              <Link
                href="/about"
                className="btn-gradient-outline text-lg px-8 py-4"
              >
                Learn More
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-white/20">
              <div>
                <p className="text-3xl font-bold text-white">500+</p>
                <p className="text-gray-400 text-sm">Products</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">10K+</p>
                <p className="text-gray-400 text-sm">Happy Clients</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">15+</p>
                <p className="text-gray-400 text-sm">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: TruckIcon, title: "Free Shipping", desc: "On orders over $500" },
              { icon: ShieldIcon, title: "Certified Products", desc: "ISO & FDA approved" },
              { icon: HeadphonesIcon, title: "24/7 Support", desc: "Expert assistance" },
              { icon: AwardIcon, title: "Quality Guarantee", desc: "100% satisfaction" },
            ].map((feature, i) => (
              <div key={i} className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                  <feature.icon size={22} className="text-primary-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{feature.title}</p>
                  <p className="text-gray-500 text-xs">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-secondary-600 font-medium text-sm uppercase tracking-widest mb-2">
              Browse By Category
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Our <span className="gradient-text">Equipment</span> Categories
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${category.slug}`}
                className="group relative h-64 rounded-2xl overflow-hidden"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white font-semibold text-xl mb-1">
                    {category.name}
                  </h3>
                  <p className="text-gray-300 text-sm mb-2">{category.description}</p>
                  <span className="text-secondary-300 text-sm font-medium flex items-center">
                    {category.productCount} Products
                    <ChevronRightIcon size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-secondary-600 font-medium text-sm uppercase tracking-widest mb-2">
                Best Sellers
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Featured <span className="gradient-text">Products</span>
              </h2>
            </div>
            <Link
              href="/products"
              className="hidden sm:flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors"
            >
              View All
              <ArrowRightIcon size={18} className="ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Link href="/products" className="btn-gradient px-8 py-3">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-gradient-dark text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-secondary-300 font-medium text-sm uppercase tracking-widest mb-2">
              Why MedEquip
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Why Healthcare Professionals{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg, #00B4A6, #66E7E0)" }}>
                Trust Us
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldIcon,
                title: "Certified & Compliant",
                description:
                  "All our products meet FDA, ISO 13485, and CE standards. Every item is thoroughly tested and certified before reaching your hands.",
              },
              {
                icon: TruckIcon,
                title: "Fast & Safe Delivery",
                description:
                  "We ensure secure packaging and fast shipping. Orders over $500 qualify for free express delivery to your facility.",
              },
              {
                icon: AwardIcon,
                title: "Premium Quality",
                description:
                  "We partner with leading manufacturers to bring you the best medical equipment with industry-leading warranties.",
              },
              {
                icon: HeadphonesIcon,
                title: "Expert Support",
                description:
                  "Our team of trained medical equipment specialists is available 24/7 to assist with product selection and technical support.",
              },
              {
                icon: ShieldIcon,
                title: "Secure Transactions",
                description:
                  "Shop with confidence using our encrypted payment system. We accept all major payment methods with buyer protection.",
              },
              {
                icon: AwardIcon,
                title: "Satisfaction Guarantee",
                description:
                  "Not satisfied? Return any product within 30 days for a full refund. We stand behind every item we sell.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6">
                  <item.icon size={26} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-secondary-600 font-medium text-sm uppercase tracking-widest mb-2">
              Testimonials
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              What Our <span className="gradient-text">Clients</span> Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                <div className="flex items-center space-x-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon
                      key={i}
                      size={16}
                      className={
                        i < testimonial.rating
                          ? "text-amber-400"
                          : "text-gray-200"
                      }
                    />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white font-semibold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Upgrade Your Medical Equipment?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of healthcare professionals who trust MedEquip Store
            for their medical equipment needs. Get started today with free
            shipping on orders over $500.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-50 transition-colors text-lg"
            >
              Browse Products
              <ArrowRightIcon size={20} className="ml-2" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors text-lg"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
