import Image from "next/image"

export function TurnShowingsSection() {
  return (
    <section className="py-16 px-4 md:px-6 lg:px-[10.625rem] bg-white">
      <div className="max-w-[68.75rem] mx-auto">
        {/* Title */}
        <div className="flex flex-col items-center text-center py-5 gap-4">
          <h2 className="text-3xl md:text-[3rem] font-semibold leading-tight md:leading-[3.625rem] text-black">
            Turn showings into signed deals
          </h2>
        </div>

        {/* Feature Row 1 - Calendar Tracking */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20 py-10">
          {/* Image */}
          <div className="w-full lg:w-[31.25rem] h-[18rem] md:h-[23.375rem] rounded-lg relative overflow-hidden flex-shrink-0">
            <Image
              src="/images/calendar-person-new.png"
              alt="Person with calendar and task list"
              fill
              className="object-contain rounded-lg"
            />
          </div>

          {/* Text Content */}
          <div className="flex flex-col justify-center gap-5 flex-1">
            <h3 className="text-2xl md:text-[2.125rem] font-semibold leading-tight md:leading-[2.5625rem] text-black">
              Keep every appointment on track
            </h3>
            <p className="text-base md:text-xl font-normal leading-relaxed text-[#818898]">
              Keep every viewing, customer Interview, and task on track — Voxmate organizes your schedule and reminders in advance, so nothing slips through the cracks.
            </p>
          </div>
        </div>

        {/* Feature Row 2 - Tailored Solutions */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-20 py-10">
          {/* Text Content */}
          <div className="flex flex-col justify-center gap-5 flex-1">
            <h3 className="text-2xl md:text-[2.125rem] font-semibold leading-tight md:leading-[2.5625rem] text-black">
              Tailored customer solutions
            </h3>
            <p className="text-base md:text-xl font-normal leading-relaxed text-[#818898]">
              {"Voxmate provides personalized property viewing plans and follow-up strategies based on a customer's history. By tailoring these to the customer's specific needs, it quickly builds trust and sparks interest."}
            </p>
          </div>

          {/* Image - Solution Cards Layout with gradient background */}
          <div className="w-full lg:w-[31.25rem] h-[18rem] md:h-[23.375rem] rounded-lg relative overflow-hidden flex-shrink-0">
            <Image
              src="/images/solution-new.png"
              alt="AI solution with gradient background"
              fill
              className="object-contain rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
