"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  MinusIcon,
  PlusIcon,
  TrashIcon,
  ArrowRightIcon,
  ChevronLeftIcon,
  CartIcon,
  ShieldIcon,
  TruckIcon,
} from "@/components/Icons";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems } =
    useCart();

  const shippingCost = totalPrice >= 500 ? 0 : 29.99;
  const tax = totalPrice * 0.08;
  const orderTotal = totalPrice + shippingCost + tax;

  if (items.length === 0) {
    return (
      <div className="section-padding text-center">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CartIcon size={40} className="text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            Your Cart is Empty
          </h1>
          <p className="text-gray-500 mb-8">
            Looks like you haven&apos;t added any products to your cart yet.
            Browse our collection to find the medical equipment you need.
          </p>
          <Link href="/products" className="btn-gradient px-8 py-3">
            Browse Products
            <ArrowRightIcon size={18} className="ml-2" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-secondary-300 font-medium text-sm uppercase tracking-widest mb-2">
            Your Selection
          </p>
          <h1 className="text-3xl md:text-4xl font-bold">
            Shopping{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage: "linear-gradient(135deg, #00B4A6, #66E7E0)",
              }}
            >
              Cart
            </span>
          </h1>
          <p className="text-gray-300 mt-2">
            {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
          </p>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/products"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium mb-8 transition-colors"
          >
            <ChevronLeftIcon size={18} className="mr-1" />
            Continue Shopping
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6"
                >
                  <div className="flex gap-4 sm:gap-6">
                    {/* Product Image */}
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden flex-shrink-0 bg-gray-50"
                    >
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="128px"
                      />
                    </Link>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <Link href={`/products/${item.product.slug}`}>
                        <h3 className="font-semibold text-gray-900 hover:text-primary-600 transition-colors">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-secondary-600 capitalize mt-1">
                        {item.product.category}
                      </p>

                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-4 gap-3">
                        {/* Quantity Controls */}
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden w-fit">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity - 1
                              )
                            }
                            className="px-3 py-2 text-gray-500 hover:bg-gray-50 transition-colors"
                          >
                            <MinusIcon size={14} />
                          </button>
                          <span className="px-4 py-2 font-medium text-gray-900 text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity + 1
                              )
                            }
                            className="px-3 py-2 text-gray-500 hover:bg-gray-50 transition-colors"
                          >
                            <PlusIcon size={14} />
                          </button>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="font-bold text-gray-900">
                            $
                            {(
                              item.product.price * item.quantity
                            ).toLocaleString("en-US", {
                              minimumFractionDigits: 2,
                            })}
                          </span>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
                            aria-label={`Remove ${item.product.name}`}
                          >
                            <TrashIcon size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">
                  Order Summary
                </h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                      Subtotal ({totalItems} items)
                    </span>
                    <span className="font-medium text-gray-900">
                      $
                      {totalPrice.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Shipping</span>
                    <span className="font-medium text-gray-900">
                      {shippingCost === 0 ? (
                        <span className="text-green-600">Free</span>
                      ) : (
                        `$${shippingCost.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Tax (8%)</span>
                    <span className="font-medium text-gray-900">
                      ${tax.toFixed(2)}
                    </span>
                  </div>
                  <div className="border-t border-gray-100 pt-3 flex justify-between">
                    <span className="font-semibold text-gray-900">Total</span>
                    <span className="font-bold text-xl text-gray-900">
                      $
                      {orderTotal.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                </div>

                {shippingCost > 0 && (
                  <div className="bg-primary-50 text-primary-700 text-xs rounded-lg p-3 mb-6">
                    Add $
                    {(500 - totalPrice).toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}{" "}
                    more for free shipping!
                  </div>
                )}

                <Link
                  href="/checkout"
                  className="btn-gradient w-full text-center py-3.5 text-base"
                >
                  Proceed to Checkout
                  <ArrowRightIcon size={18} className="ml-2" />
                </Link>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <ShieldIcon size={14} className="text-green-500" />
                    <span>Secure checkout with SSL encryption</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <TruckIcon size={14} className="text-green-500" />
                    <span>Free shipping on orders over $500</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
