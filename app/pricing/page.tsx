'use client'

import { Check, Sparkles } from 'lucide-react'

export default function PricingPage() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      description:
        'Perfect for getting started with AI content creation.',
      features: [
        '10 AI generations/day',
        'Basic AI tools',
        'Generation history',
        'Community support',
        'Standard AI speed',
      ],
      button: 'Current Plan',
      popular: false,
    },

    {
      name: 'Pro',
      price: '$19',
      description:
        'Built for creators, startups, and professionals scaling content.',
      features: [
        'Unlimited generations',
        'Premium AI models',
        'Advanced dashboard',
        'Priority support',
        'Faster AI responses',
        'Future premium features',
      ],
      button: 'Upgrade to Pro',
      popular: true,
    },
  ]

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] px-6 py-20 text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.14),transparent_40%)]" />

      {/* Header */}
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.03] px-5 py-2 text-sm text-gray-400 backdrop-blur-xl">
            <Sparkles size={16} />
            Premium AI Pricing
          </div>

          <h1 className="mt-8 text-6xl font-black tracking-[-0.06em] md:text-8xl">
            Simple Pricing
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-gray-500">
            Choose the perfect plan for your AI content creation workflow and unlock powerful creator tools.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mx-auto mt-24 grid max-w-6xl gap-8 lg:grid-cols-2">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative overflow-hidden rounded-[40px] border p-10 backdrop-blur-2xl ${
                plan.popular
                  ? 'border-violet-500/30 bg-violet-500/[0.08]'
                  : 'border-white/[0.05] bg-white/[0.03]'
              }`}
            >
              {/* Glow */}
              {plan.popular && (
                <div className="absolute right-[-80px] top-[-80px] h-56 w-56 rounded-full bg-violet-500/20 blur-3xl" />
              )}

              {/* Badge */}
              {plan.popular && (
                <div className="absolute right-6 top-6 rounded-full border border-violet-400/20 bg-violet-500/20 px-4 py-2 text-sm text-violet-300">
                  Most Popular
                </div>
              )}

              {/* Plan Name */}
              <h2 className="relative z-10 text-4xl font-black">
                {plan.name}
              </h2>

              {/* Description */}
              <p className="relative z-10 mt-4 leading-8 text-gray-400">
                {plan.description}
              </p>

              {/* Price */}
              <div className="relative z-10 mt-10 flex items-end gap-2">
                <h3 className="text-7xl font-black">
                  {plan.price}
                </h3>

                <span className="mb-3 text-lg text-gray-500">
                  /month
                </span>
              </div>

              {/* Features */}
              <div className="relative z-10 mt-12 space-y-5">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-4"
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-500/20 text-green-400">
                      <Check size={16} />
                    </div>

                    <p className="text-gray-300">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>

              {/* Button */}
              <button
                className={`relative z-10 mt-14 w-full rounded-2xl py-5 text-lg font-semibold transition ${
                  plan.popular
                    ? 'bg-gradient-to-r from-violet-600 to-indigo-500 hover:opacity-90'
                    : 'border border-white/[0.06] bg-white/[0.03] hover:bg-white/[0.06]'
                }`}
              >
                {plan.button}
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-gray-600">
          Secure payments powered by Stripe.
        </div>
      </div>
    </main>
  )
}