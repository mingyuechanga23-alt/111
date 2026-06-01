"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronDown } from "lucide-react"

// Footer data
const footerSections = [
  {
    title: "About",
    links: [
      { label: "Our story", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Become our Affiliate", href: "#" },
      { label: "Become a Reseller", href: "#" },
      { label: "Enterprise Solutions", href: "#" },
      { label: "Education Offers Program", href: "#" },
    ]
  },
  {
    title: "Support",
    links: [
      { label: "Track order", href: "#" },
      { label: "Payment", href: "#" },
      { label: "Voxmate on the web", href: "#" },
      { label: "Retail store", href: "#" },
    ]
  },
  {
    title: "Policy",
    links: [
      { label: "Shipping Policy", href: "#" },
      { label: "Payment Policy", href: "#" },
      { label: "Return & Refund Policy", href: "#" },
    ]
  },
  {
    title: "Contact us",
    links: [
      { label: "Email: ", href: "#", isLabel: true, emailLink: "support@voxmate.ai" },
    ]
  },
  {
    title: "Download App",
    isDownload: true,
  },
]

export function Footer() {
  return (
    <footer className="py-16 px-4 md:px-6 lg:px-[10.625rem] bg-[#FAFAFA]">
      <div className="max-w-[68.75rem] mx-auto">
        {/* Desktop Layout */}
        <div className="hidden md:grid grid-cols-6 gap-8 mb-12">
          {/* Logo */}
          <div className="col-span-1">
            <div className="flex items-center gap-1 mb-4">
              <Image src="/images/footer-logo.svg" alt="Voxmate" width={97} height={89} />
            </div>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold text-sm text-black mb-4">About</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-sm text-[#818898] hover:text-black transition-colors">Our story</Link></li>
              <li><Link href="#" className="text-sm text-[#818898] hover:text-black transition-colors">Blog</Link></li>
              <li><Link href="#" className="text-sm text-[#818898] hover:text-black transition-colors">Become our Affiliate</Link></li>
              <li><Link href="#" className="text-sm text-[#818898] hover:text-black transition-colors">Become a Reseller</Link></li>
              <li><Link href="#" className="text-sm text-[#818898] hover:text-black transition-colors">Enterprise Solutions</Link></li>
              <li><Link href="#" className="text-sm text-[#818898] hover:text-black transition-colors whitespace-nowrap">Education Offers Program</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-sm text-black mb-4">Support</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-sm text-[#818898] hover:text-black transition-colors">Track order</Link></li>
              <li><Link href="#" className="text-sm text-[#818898] hover:text-black transition-colors">Payment</Link></li>
              <li><Link href="#" className="text-sm text-[#818898] hover:text-black transition-colors">Voxmate on the web</Link></li>
              <li><Link href="#" className="text-sm text-[#818898] hover:text-black transition-colors">Retail store</Link></li>
            </ul>
          </div>

          {/* Policy */}
          <div>
            <h4 className="font-semibold text-sm text-black mb-4">Policy</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-sm text-[#818898] hover:text-black transition-colors">Shipping Policy</Link></li>
              <li><Link href="#" className="text-sm text-[#818898] hover:text-black transition-colors">Payment Policy</Link></li>
              <li><Link href="#" className="text-sm text-[#818898] hover:text-black transition-colors">Return & Refund Policy</Link></li>
            </ul>
          </div>

          {/* Contact us */}
          <div>
            <h4 className="font-semibold text-sm text-black mb-4">Contact us</h4>
            <div className="space-y-1">
              <p className="text-sm text-[#818898]">Email:</p>
              <Link href="mailto:support@voxmate.ai" className="text-sm text-[#818898] underline hover:text-black transition-colors">support@voxmate.ai</Link>
            </div>
          </div>

          {/* Download App */}
          <div>
            <h4 className="font-semibold text-sm text-black mb-4">Download App</h4>
            <div className="flex flex-col gap-3">
              <Link href="#">
                <Image src="/images/app-store.svg" alt="Download on App Store" width={108} height={32} className="w-[108px] h-auto" />
              </Link>
              <Link href="#">
                <Image src="/images/google-play.svg" alt="Get it on Google Play" width={108} height={32} className="w-[108px] h-auto" />
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Layout - Accordion */}
        <div className="md:hidden">
          {/* Logo */}
          <div className="mb-8">
            <div className="flex items-center gap-1">
              <Image src="/images/footer-logo.svg" alt="Voxmate" width={97} height={89} />
            </div>
          </div>

          {/* Accordion Sections */}
          <div className="border-t border-gray-200">
            {footerSections.map((section, index) => (
              <AccordionItem key={index} section={section} />
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-gray-200 mt-8 md:mt-0">
          <p className="text-xs text-[#818898] text-center">
            © 2026 voxmate Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

function AccordionItem({ section }: { section: typeof footerSections[0] }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-4 text-left"
      >
        <span className="font-medium text-base text-black">{section.title}</span>
        <ChevronDown className={`w-5 h-5 text-[#818898] transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      
      {isOpen && (
        <div className="pb-4">
          {section.isDownload ? (
            <div className="flex flex-col gap-3">
              <Link href="#">
                <Image src="/images/app-store.svg" alt="Download on App Store" width={108} height={32} className="w-[108px] h-auto" />
              </Link>
              <Link href="#">
                <Image src="/images/google-play.svg" alt="Get it on Google Play" width={108} height={32} className="w-[108px] h-auto" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {section.links?.map((link, idx) => (
                <li key={idx}>
                  {link.isLabel ? (
                    <span className="text-sm text-[#818898]">
                      {link.label}
                      {link.emailLink && (
                        <Link href={`mailto:${link.emailLink}`} className="text-sm text-[#818898] underline hover:text-black transition-colors">
                          {link.emailLink}
                        </Link>
                      )}
                    </span>
                  ) : (
                    <Link href={link.href} className="text-sm text-[#818898] hover:text-black transition-colors">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
