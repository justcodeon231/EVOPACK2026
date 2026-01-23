"use client"

import { useState } from "react"
import Link from "next/link"
import { RequestViewingModal } from "@/components/vehicle/request-viewing-modal"

export function Footer() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <footer className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <span className="font-serif text-xl">EvoPack Mobility Group</span>
              <p className="text-sm text-primary-foreground/70 leading-relaxed">
                Curated automotive excellence for discerning collectors and enthusiasts.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm uppercase tracking-widest font-medium">Explore</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/showroom"
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    Showroom
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/lifestyle"
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    Lifestyle
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm uppercase tracking-widest font-medium">Services</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors text-left"
                  >
                    Have a Car Sourced
                  </button>
                </li>
                <li>
                  <Link
                    href="/financing"
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    Bespoke Financing
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h3 className="text-sm uppercase tracking-widest font-medium">Contact</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://wa.me/27652288169?text=Good%20day%2C%20I%20am%20interested%20in%20discussing%20vehicle%20acquisition%20with%20EvoPack%20Mobility%20Group."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    +27 65 228 8169
                  </a>
                </li>
                <li className="text-sm text-primary-foreground/70">enquiries@evopack.co.za</li>
                <li className="text-sm text-primary-foreground/70">Sandton, Johannesburg</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-primary-foreground/50">
              © {new Date().getFullYear()} EvoPack Mobility Group. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy-policy"
                className="text-xs text-primary-foreground/50 hover:text-primary-foreground transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service"
                className="text-xs text-primary-foreground/50 hover:text-primary-foreground transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <RequestViewingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        vehicleName="Private Viewing Request"
        vehiclePrice=""
        vehicleImage=""
        vehicleId=""
      />
    </>
  )
}
