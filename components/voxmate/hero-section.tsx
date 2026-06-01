import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="pt-[6rem] pb-16 px-4 md:px-6 lg:px-[10.625rem]">
      <div className="max-w-[68.75rem] mx-auto">
        {/* Text Content */}
        <div className="flex flex-col items-center text-center py-5 px-0 md:px-[4.25rem] gap-10">
          <div className="flex flex-col items-center gap-4 max-w-[60.25rem]">
            <h1 className="text-3xl md:text-[2.75rem] font-semibold leading-tight md:leading-[3.3125rem] text-black text-balance">
              The Smart Assistant<br className="hidden md:block" /> Real Estate Agents Trust
            </h1>
            <p className="text-base md:text-2xl font-normal leading-relaxed md:leading-[1.8125rem] text-[#818898] max-w-[50.25rem]">
              From client consultations to follow-ups and deal tracking, Voxmate streamlines your entire real estate workflow to help you sell faster and serve better.
            </p>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6">
            <Link 
              href="#" 
              className="flex items-center justify-center gap-2 px-8 py-3 bg-black text-white font-semibold rounded hover:bg-black/90 hover:shadow-[0_8px_16px_rgba(0,0,0,0.3)] transition-all w-full sm:w-auto"
            >
              <CartIconLarge />
              <span>Buy now</span>
            </Link>
            <Link 
              href="#" 
              className="flex items-center justify-center gap-2 px-8 py-3 border border-black text-black font-medium rounded hover:bg-black/5 transition-colors w-full sm:w-auto"
            >
              <PlayIcon />
              <span>Watch a film</span>
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <div className="flex justify-center items-center py-10 max-w-[68.75rem]">
          <div className="relative w-full max-w-[69.0625rem] aspect-[1105/530] rounded-lg overflow-hidden">
            <Image
              src="/images/hero-main.svg"
              alt="Real estate agents"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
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

function PlayIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="11" cy="11" r="9" stroke="black" strokeWidth="1.25"/>
      <path d="M9 8L14 11L9 14V8Z" stroke="black" strokeWidth="1.25" strokeLinejoin="round"/>
    </svg>
  )
}
