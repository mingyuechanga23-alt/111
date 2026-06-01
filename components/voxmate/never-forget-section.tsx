import Image from "next/image"

export function NeverForgetSection() {
  return (
    <section className="py-16 px-4 md:px-6 lg:px-[10.625rem] bg-white">
      <div className="max-w-[68.75rem] mx-auto">
        {/* Title */}
        <div className="flex flex-col items-center text-center py-5 gap-4">
          <h2 className="text-3xl md:text-[3rem] font-semibold leading-tight md:leading-[3.625rem] text-black">
            {"Never forget your customers' needs"}
          </h2>
        </div>

        {/* Feature Row 1 - Stay fully present */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20 py-10">
          {/* Image - based on image 1, without recording bar and text */}
          <div className="w-full lg:w-[31.25rem] h-[18rem] md:h-[23.375rem] rounded-lg relative overflow-hidden flex-shrink-0">
            {/* Background image only */}
            <Image
              src="/images/never-forget-1.svg"
              alt="Person in conversation"
              fill
              className="object-contain rounded-lg"
            />
          </div>

          {/* Text Content */}
          <div className="flex flex-col justify-center gap-5 flex-1">
            <h3 className="text-2xl md:text-[2.125rem] font-semibold leading-tight md:leading-[2.5625rem] text-black">
              Stay fully present,<br />let Voxmate remember
            </h3>
            <p className="text-base md:text-xl font-normal leading-relaxed text-[#818898]">
              {"Focus on the conversation and connection—let the customer's preferences, requirements, and preferences, so you can focus on the conversation of need with greater relevance at hand."}
            </p>
          </div>
        </div>

        {/* Feature Row 2 - Ask anything */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-20 py-10">
          {/* Text Content */}
          <div className="flex flex-col justify-center gap-5 flex-1">
            <h3 className="text-2xl md:text-[2.125rem] font-semibold leading-tight md:leading-[2.5625rem] text-black">
              Ask anything,<br />recall everything
            </h3>
            <p className="text-base md:text-xl font-normal leading-relaxed text-[#818898]">
              {"Wondering what a customer's preferred property type is at any day, like, months later even? Just ask. After reviewing all the records, voxmate gives you the answer on demand instantly."}
            </p>
          </div>

          {/* Image - using the full ask-anything-right SVG */}
          <div className="w-full lg:w-[31.25rem] h-[18rem] md:h-[23.375rem] rounded-lg relative overflow-hidden flex-shrink-0">
            <Image
              src="/images/ask-anything-right.svg"
              alt="Memo list with AI chat"
              fill
              className="object-contain rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
