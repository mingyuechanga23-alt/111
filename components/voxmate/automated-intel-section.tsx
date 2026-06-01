import Image from "next/image"

export function AutomatedIntelSection() {
  return (
    <section className="py-16 px-4 md:px-6 lg:px-[10.625rem] bg-white">
      <div className="max-w-[68.75rem] mx-auto">
        {/* Title */}
        <div className="flex flex-col items-center text-center py-5 gap-4">
          <h2 className="text-3xl md:text-[3rem] font-semibold leading-tight md:leading-[3.625rem] text-black">
            Automated customer & property Intel
          </h2>
        </div>

        {/* Feature Row 1 - Smartly organized customer cards */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20 py-10">
          {/* Image - Customer cards SVG */}
          <div className="w-full lg:w-[31.25rem] h-[18rem] md:h-[23.375rem] rounded-lg relative overflow-hidden flex-shrink-0">
            <Image
              src="/images/customer-cards.svg"
              alt="Topic and customer cards interface"
              fill
              className="object-contain"
            />
          </div>

          {/* Text Content */}
          <div className="flex flex-col justify-center gap-5 flex-1">
            <h3 className="text-2xl md:text-[2.125rem] font-semibold leading-tight md:leading-[2.5625rem] text-black">
              Smartly organized<br />customer cards
            </h3>
            <p className="text-base md:text-xl font-normal leading-relaxed text-[#818898]">
              Replace 30 mins of manual data entry with a 30s one-click sync. Voxmate integrates with leading tools and platforms, including Salesforce, reducing your administrative burden.
            </p>
          </div>
        </div>

        {/* Feature Row 2 - Your private knowledge base */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-20 py-10">
          {/* Text Content */}
          <div className="flex flex-col justify-center gap-5 flex-1">
            <h3 className="text-2xl md:text-[2.125rem] font-semibold leading-tight md:leading-[2.5625rem] text-black">
              Your private knowledge base
            </h3>
            <p className="text-base md:text-xl font-normal leading-relaxed text-[#818898]">
              Build your personal knowledge base to store property listings, contracts, sales conversations, and more. All information can be quickly retrieved and used to generate deeper insights.
            </p>
          </div>

          {/* Image - Knowledge base PNG */}
          <div className="w-full lg:w-[31.25rem] h-[18rem] md:h-[23.375rem] rounded-lg relative overflow-hidden flex-shrink-0">
            <Image
              src="/images/knowledge-base-new.png"
              alt="Memo and AI chat interface"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
