"use client"

import Image from "next/image"

const securityCerts = [
  {
    image: "/images/security-iso.svg",
    title: "ISO 27001",
    subtitle: "Compliant",
    description: "Recognized worldwide for information security. Protects your data through rigorous controls that maintain confidentiality, integrity, and availability"
  },
  {
    image: "/images/security-gdpr.svg",
    title: "GDPR",
    subtitle: "Compliant",
    description: "Rigorous privacy protections that keep your data in line with Europe's strictest regulations"
  },
  {
    image: "/images/security-soc2.svg",
    title: "SOC 2",
    subtitle: "Compliant",
    description: "Independently verified systems that meet industry standards for security, availability, and confidentiality"
  },
  {
    image: "/images/security-en18031.svg",
    title: "EN 18031",
    subtitle: "Compliant",
    description: "Meets rigorous cybersecurity standards for wireless devices across the European market"
  },
  {
    image: "/images/security-hipaa.svg",
    title: "HIPAA",
    subtitle: "Compliant",
    description: "Healthcare-grade privacy protections that safeguard sensitive medical and personal information"
  }
]

export function SecuritySection() {
  // Triple the items for truly seamless infinite scroll
  const triplicatedCerts = [...securityCerts, ...securityCerts, ...securityCerts]

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-[90rem] mx-auto px-4 md:px-6">
        {/* Title */}
        <div className="flex flex-col items-center text-center gap-4 mb-10">
          <h2 className="text-3xl md:text-[2.75rem] font-semibold leading-tight md:leading-[3.3125rem] text-black">
            Enterprise-grade security
          </h2>
          <p className="text-lg md:text-2xl font-normal leading-relaxed text-[#818898]">
            Built with privacy at the core
          </p>
        </div>

        {/* Marquee Animation - wider to show all 5 cards */}
        <div className="py-10 relative">
          <div className="overflow-hidden">
            <div className="flex gap-4 md:gap-5 animate-marquee-security" style={{ width: 'fit-content' }}>
              {triplicatedCerts.map((cert, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-[220px] md:w-[260px] lg:w-[280px]"
                >
                  <div className="flex flex-col items-center p-5 md:p-7 gap-4 bg-[#FAFAFA] rounded-lg h-full min-h-[22rem]">
                    {/* Icon */}
                    <div className="w-[6rem] h-[6rem] md:w-[7rem] md:h-[7rem] relative flex items-center justify-center">
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        width={112}
                        height={112}
                        className="object-contain"
                      />
                    </div>

                    {/* Title */}
                    <div className="text-center">
                      <h3 className="text-lg md:text-xl font-semibold text-black">{cert.title}</h3>
                      <p className="text-xs text-black mt-1">{cert.subtitle}</p>
                    </div>

                    {/* Description */}
                    <p className="text-xs md:text-sm font-normal text-center text-[#818898] leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Marquee animation styles - no pause on hover, seamless loop */}
      <style jsx>{`
        @keyframes marquee-security {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / 3));
          }
        }
        .animate-marquee-security {
          animation: marquee-security 20s linear infinite;
        }
      `}</style>
    </section>
  )
}
