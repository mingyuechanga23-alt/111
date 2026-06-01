import Image from "next/image"

export function ElevateSection() {
  return (
    <section className="py-16 px-4 md:px-6 lg:px-[10.625rem] bg-white">
      <div className="max-w-[68.75rem] mx-auto">
        {/* Title */}
        <div className="flex flex-col items-center text-center gap-4 mb-10">
          <h2 className="text-3xl md:text-[3rem] font-semibold leading-tight md:leading-[3.625rem] text-black">
            Elevate Your Real Estate Business
          </h2>
          <p className="text-lg md:text-2xl font-normal leading-relaxed text-[#818898]">
            Work smarter, close faster, and earn more.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-[1.8125rem]">
            {/* Card 1 */}
            <div className="flex flex-col items-center p-6 md:py-12 md:px-5 gap-5 bg-[#FAFAFA] rounded-lg">
              <Image src="/images/elevate-icon-1.svg" alt="Accelerate property sales" width={52} height={40} />
              <p className="text-xl md:text-2xl font-medium text-center text-black">
                Accelerate property sales
              </p>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col items-center p-6 md:py-12 md:px-5 gap-5 bg-[#FAFAFA] rounded-lg">
              <Image src="/images/elevate-icon-2.svg" alt="Improve customer satisfaction" width={52} height={52} />
              <p className="text-xl md:text-2xl font-medium text-center text-black">
                Improve customer satisfaction
              </p>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col items-center p-6 md:py-12 md:px-5 gap-5 bg-[#FAFAFA] rounded-lg">
              <Image src="/images/elevate-icon-3.svg" alt="Enhance professional reputation" width={52} height={52} />
              <p className="text-xl md:text-2xl font-medium text-center text-black">
                Enhance professional reputation
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
