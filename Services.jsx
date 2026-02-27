import React from 'react'

export default function Pricing() {
  return (
    <section className="relative" id="pricing">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold text-white">Seasonal Contract Structure & Pricing</h3>
          <p className="text-green-200/80">Transparent packages designed for value and reliability</p>
        </div>

        {/* Spring Cleanup Package */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="bg-slate-800/60 border border-green-500/20 rounded-2xl p-6">
            <h4 className="text-xl font-semibold text-white">🌸 Spring Cleanup Package</h4>
            <p className="mt-2 text-green-100">Starting at $299+ (depends on property size)</p>
            <div className="mt-4">
              <p className="text-green-200/80 font-medium">Includes:</p>
              <ul className="mt-2 space-y-2 text-green-100/90">
                <li>• Full property cleanup</li>
                <li>• Leaf & debris removal</li>
                <li>• Bed redefining</li>
                <li>• Shrub trimming</li>
                <li>• Mulch installation (material separate)</li>
              </ul>
              <p className="mt-3 text-green-300/80 text-sm">Great for HOA homes & lake properties • Upsell mulch every time</p>
            </div>
          </div>

          {/* Full Season Lawn Maintenance */}
          <div className="bg-slate-800/60 border border-green-500/20 rounded-2xl p-6">
            <h4 className="text-xl font-semibold text-white">☀ Full Season Lawn Maintenance</h4>
            <p className="mt-2 text-green-100">April – October Contract (7 Months)</p>
            <p className="text-green-100">Flat Monthly Pricing:</p>
            <ul className="mt-2 space-y-2 text-green-100/90">
              <li>• Small Property: $180–$220/month</li>
              <li>• Medium Property: $250–$350/month</li>
              <li>• Large Property: $400+/month</li>
            </ul>
            <div className="mt-4">
              <p className="text-green-200/80 font-medium">Includes:</p>
              <ul className="mt-2 space-y-2 text-green-100/90">
                <li>• Weekly mowing</li>
                <li>• Edging & trimming</li>
                <li>• Blowing off surfaces</li>
                <li>• Basic weed control in beds</li>
              </ul>
              <p className="mt-3 text-green-300/80 text-sm">Charge monthly even if it rains. Contracts protect your income.</p>
            </div>
          </div>

          {/* Fall Cleanup Package */}
          <div className="bg-slate-800/60 border border-green-500/20 rounded-2xl p-6">
            <h4 className="text-xl font-semibold text-white">🍂 Fall Cleanup Package</h4>
            <p className="mt-2 text-green-100">Starting at $349+</p>
            <div className="mt-4">
              <p className="text-green-200/80 font-medium">Includes:</p>
              <ul className="mt-2 space-y-2 text-green-100/90">
                <li>• Leaf removal (1–2 visits)</li>
                <li>• Final mow</li>
                <li>• Shrub trimming</li>
                <li>• Property winter prep</li>
              </ul>
              <p className="mt-3 text-green-300/80 text-sm">Offer a “Seasonal Leaf Plan” for extra profit.</p>
            </div>
          </div>
        </div>

        {/* Snow Removal Contracts */}
        <div className="mt-8 grid lg:grid-cols-2 gap-6">
          <div className="bg-slate-800/60 border border-green-500/20 rounded-2xl p-6">
            <h4 className="text-xl font-semibold text-white">❄ Snow Removal Contracts</h4>
            <p className="mt-2 text-green-100">Option 1: Per Push</p>
            <ul className="mt-2 space-y-2 text-green-100/90">
              <li>• Driveways up to 4 cars: $60–$85 per storm</li>
              <li>• 6+ car driveway: $100–$150</li>
            </ul>
            <p className="mt-4 text-green-100">Option 2: Seasonal Contract (Best Option)</p>
            <ul className="mt-2 space-y-2 text-green-100/90">
              <li>• Small driveway: $600–$800</li>
              <li>• Medium: $900–$1,200</li>
              <li>• Large: $1,500+</li>
            </ul>
            <p className="mt-3 text-green-300/80 text-sm">Includes driveway clearing, walkway shoveling, salting • Contracts = guaranteed winter income.</p>
          </div>

          {/* Hardscaping Pricing Structure */}
          <div className="bg-slate-800/60 border border-green-500/20 rounded-2xl p-6">
            <h4 className="text-xl font-semibold text-white">🧱 Hardscaping Pricing Structure</h4>
            <p className="mt-2 text-green-100">Never price by guessing.</p>
            <ul className="mt-2 space-y-2 text-green-100/90">
              <li>• Paver patios: $18–$28 per sq ft</li>
              <li>• Walkways: $20–$30 per sq ft</li>
              <li>• Retaining walls: $45–$65 per sq ft</li>
              <li>• Fire pits: $1,200–$3,000 depending on size</li>
            </ul>
            <p className="mt-4 text-green-100">Always collect:</p>
            <ul className="mt-2 space-y-2 text-green-100/90">
              <li>• 50% deposit</li>
              <li>• 50% upon completion</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
