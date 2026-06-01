"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"

export function TryVoxmateSection() {
  const [selectedColor, setSelectedColor] = useState<"Black" | "Gray">("Black")

  return (
    <section className="py-16 px-4 md:px-6 lg:px-[10.625rem] bg-white">
      <div className="max-w-[68.75rem] mx-auto">
        {/* Title */}
        <div className="flex flex-col items-center text-center gap-4 mb-10">
          <h2 className="text-3xl md:text-[3rem] font-semibold leading-tight md:leading-[3.625rem] text-black">
            Try voxmate
          </h2>
          <p className="text-lg md:text-2xl font-normal leading-relaxed text-[#818898]">
            {"The easiest way to capture your work life"}
          </p>
        </div>

        {/* Product Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-20 mb-16 md:items-stretch">
          {/* Product Image - Left side */}
          <div className="flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-[16rem] md:max-w-[21.875rem]">
              <Image
                src="/images/earphone.svg"
                alt="Voxmate Device"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Product Info - Right side */}
          <div className="flex flex-col md:justify-between items-center md:items-start md:py-4 gap-4 md:gap-0">
            {/* Top content */}
            <div className="flex flex-col items-center md:items-start">
              <div className="flex flex-col items-center md:items-start gap-1 mb-3">
                <h3 className="text-[2.5rem] font-bold text-black leading-tight">voxmate</h3>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <StarIconFilled key={i} />
                    ))}
                  </div>
                  <span className="text-sm text-[#818898]">117 reviews</span>
                </div>
              </div>
              
              <div className="text-2xl md:text-[1.75rem] font-semibold text-black mb-3">
                $229.00 <span className="text-base font-normal text-[#818898]">SGD</span>
              </div>

              {/* Color selector */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-black">Color: {selectedColor}</span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setSelectedColor("Black")}
                    className={`w-5 h-5 rounded-full bg-black ${selectedColor === "Black" ? "ring-2 ring-black ring-offset-2" : ""}`}
                    aria-label="Select Black color"
                  />
                  <button 
                    onClick={() => setSelectedColor("Gray")}
                    className={`w-5 h-5 rounded-full bg-[#7E7E8D] ${selectedColor === "Gray" ? "ring-2 ring-black ring-offset-2" : ""}`}
                    aria-label="Select Gray color"
                  />
                </div>
              </div>
            </div>

            {/* Bottom content - buttons */}
            <div className="flex flex-col gap-3 w-full max-w-[18rem] mt-4 md:mt-0">
              <Link 
                href="#" 
                className="flex items-center justify-center gap-2 px-8 py-3 bg-black text-white font-semibold rounded hover:bg-black/90 hover:shadow-[0_8px_16px_rgba(0,0,0,0.3)] transition-all w-full"
              >
                <CartIconLarge />
                <span>Buy now</span>
              </Link>
              <Link 
                href="#" 
                className="flex items-center justify-center gap-2 px-8 py-3 border border-black text-black font-medium rounded hover:bg-black/5 transition-colors w-full"
              >
                Learn more
              </Link>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-10">
          {/* Feature 1 */}
          <FeatureItem
            icon={<Image src="/images/try-battery.svg" alt="Battery" width={40} height={40} />}
            title="All-day battery life"
            description="Stay powered through meetings, calls, and conversations without worrying about charging.Voxmate is built for a full day of work, so you can capture every important moment from morning meetings to late-day follow-ups."
          />

          {/* Feature 2 */}
          <FeatureItem
            icon={<Image src="/images/try-voice.svg" alt="Voice capture" width={40} height={40} />}
            title="AI-ready voice capture"
            description="High-quality microphones capture conversations clearly, giving AI the context it needs to understand and summarize your discussions accurately.Even in busy environments, voxmate focuses on voices that matter."
          />

          {/* Feature 3 */}
          <FeatureItem
            icon={<Image src="/images/try-recording.svg" alt="Recording" width={40} height={40} />}
            title="Instant recording"
            description="Start capturing conversations the moment they happen.With simple, frictionless controls, voxmate lets you record meetings, ideas, and important moments instantly — so nothing gets lost."
          />

          {/* Feature 4 */}
          <FeatureItem
            icon={<Image src="/images/try-comfort.svg" alt="Comfort" width={40} height={40} />}
            title="Comfortable all-day wear"
            description="Lightweight and designed for everyday use, voxmate fits naturally into your workday.Wear it through meetings, calls, and commutes without distraction."
          />
        </div>
      </div>
    </section>
  )
}

function FeatureItem({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex flex-col items-center md:items-start gap-4 text-center md:text-left">
      <div className="w-10 h-10">{icon}</div>
      <h4 className="text-xl md:text-[1.75rem] font-semibold leading-tight text-black">{title}</h4>
      <p className="text-base md:text-xl font-normal leading-relaxed text-[#818898]">{description}</p>
    </div>
  )
}

function StarIconFilled() {
  return (
    <svg width="20" height="18" viewBox="0 0 22 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10.5383 1.11L12.6044 6.0774C12.6764 6.2506 12.8392 6.3688 13.0261 6.3838L18.3889 6.8138C18.8322 6.8493 19.012 7.4026 18.6742 7.6919L14.5883 11.1919C14.4459 11.3139 14.3837 11.5053 14.4272 11.6876L15.6755 16.9208C15.7787 17.3534 15.3081 17.6954 14.9285 17.4635L10.3372 14.6592C10.1772 14.5615 9.976 14.5615 9.816 14.6592L5.2247 17.4635C4.84515 17.6954 4.37452 17.3534 4.47772 16.9208L5.72603 11.6876C5.76953 11.5053 5.70734 11.3139 5.56495 11.1919L1.47905 7.6919C1.14128 7.4026 1.32105 6.8493 1.76437 6.8138L7.12718 6.3838C7.31408 6.3688 7.47688 6.2506 7.54889 6.0774L9.61498 1.11C9.78578 0.6993 10.3675 0.6993 10.5383 1.11Z" fill="#FFCF2A"/>
    </svg>
  )
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill={filled ? "#FFB800" : "none"} xmlns="http://www.w3.org/2000/svg">
      <path d="M8 1L10.163 5.27L15 6.03L11.5 9.46L12.326 14.27L8 12.03L3.674 14.27L4.5 9.46L1 6.03L5.837 5.27L8 1Z" stroke="#FFB800" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function CartIconLarge() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.63672 2.26758H6.09082V5.51758M6.09082 5.51758V11.4494H16.5568L18.3638 5.51758H6.09082Z" stroke="white" strokeWidth="1.28571"/>
      <path d="M6.5 17.9546H8.136" stroke="white" strokeWidth="1.28571"/>
      <path d="M13.863 17.9546H15.5" stroke="white" strokeWidth="1.28571"/>
      <path d="M6.09082 11.6364V14.0909H15.9098" stroke="white" strokeWidth="1.28571"/>
    </svg>
  )
}
