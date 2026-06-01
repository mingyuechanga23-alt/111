import Image from "next/image"

export function PromiseSection() {
  return (
    <section className="py-16 px-4 md:px-6 lg:px-[10.625rem] bg-[#FAFAFA]">
      <div className="max-w-[68.75rem] mx-auto">
        {/* Title */}
        <div className="flex flex-col items-start gap-4 mb-10">
          <p className="text-base md:text-lg font-normal text-[#818898]">
            Before you record, take a moment to let others know and get their okay. Thanks for being mindful of privacy and local laws
          </p>
        </div>

        {/* Promise Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <PromiseCard
            icon={<Image src="/images/promise-1.svg" alt="Fast shipping" width={32} height={32} />}
            title="Fast shipping"
            description="Ship out within 3-5 business days"
          />
          <PromiseCard
            icon={<Image src="/images/promise-2.svg" alt="Free return" width={32} height={32} />}
            title="Free 30-Day return"
            description="No reason needed. Free return shipping & full refund"
          />
          <PromiseCard
            icon={<Image src="/images/promise-3.svg" alt="Warranty" width={32} height={32} />}
            title="One Year warranty"
            description="Warranty period subject to local laws"
          />
          <PromiseCard
            icon={<Image src="/images/promise-4.svg" alt="Support" width={32} height={32} />}
            title="Lifetime customer support"
            description="Quick support within 24 hours on working days"
          />
        </div>

        {/* Divider line centered between Promise and Footer sections */}
        <div className="mt-16 border-t border-gray-200" />
      </div>
    </section>
  )
}

function PromiseCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex flex-col items-center p-6 gap-4 bg-white rounded-lg text-center">
      <div className="w-10 h-10 flex items-center justify-center">{icon}</div>
      <div>
        <h3 className="text-sm md:text-base font-semibold text-black mb-1">{title}</h3>
        <p className="text-xs md:text-sm text-[#818898]">{description}</p>
      </div>
    </div>
  )
}
