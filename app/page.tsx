import { CreateSiteForm } from '@/components/CreateSiteForm'
import { UtensilsCrossed, MousePointer2, Share2, Clock, MenuSquare, Smartphone } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Nav */}
      <nav className="border-b px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold text-lg">
          <UtensilsCrossed className="w-5 h-5 text-amber-600" />
          <span>MenuCraft</span>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24 flex-1 bg-gradient-to-b from-amber-50 to-white">
        <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block" />
          Free to build & publish
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-gray-900 max-w-3xl mb-6 leading-tight">
          Your restaurant deserves a website{' '}
          <span className="text-amber-600">this good</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-500 max-w-xl mb-10">
          Drag, drop, and publish a stunning restaurant website in minutes.
          No design skills needed — just your passion for great food.
        </p>

        <CreateSiteForm />

        <p className="mt-4 text-sm text-gray-400">No account required. Your site goes live instantly.</p>
      </section>

      {/* Features */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-12">
            Everything your restaurant needs
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              {
                icon: <MousePointer2 className="w-6 h-6 text-amber-600" />,
                title: 'Drag & Drop Builder',
                desc: 'Add sections like Hero, Menu, Hours, and Reservations — then drag them into the perfect order.',
              },
              {
                icon: <MenuSquare className="w-6 h-6 text-amber-600" />,
                title: 'Full Menu Management',
                desc: 'Build your complete menu with categories, items, prices, and dietary labels — all in one place.',
              },
              {
                icon: <Share2 className="w-6 h-6 text-amber-600" />,
                title: 'Instant Sharing',
                desc: 'Get a shareable link the moment you start. Your site auto-saves as you work.',
              },
              {
                icon: <Clock className="w-6 h-6 text-amber-600" />,
                title: 'Hours & Reservations',
                desc: 'Display your opening hours and link to your booking platform of choice.',
              },
              {
                icon: <Smartphone className="w-6 h-6 text-amber-600" />,
                title: 'Mobile Friendly',
                desc: 'Every site looks great on phones, tablets, and desktops — automatically.',
              },
              {
                icon: <UtensilsCrossed className="w-6 h-6 text-amber-600" />,
                title: 'Made for Restaurants',
                desc: 'Pre-built sections designed specifically for the hospitality industry.',
              },
            ].map(f => (
              <div key={f.title} className="flex flex-col gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-gray-900">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-amber-600 px-6 py-16 text-center text-white">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to build your restaurant&apos;s website?</h2>
        <p className="text-amber-100 mb-8 text-lg">Join restaurants already using MenuCraft to attract more guests.</p>
        <CreateSiteForm />
      </section>

      <footer className="border-t px-6 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} MenuCraft. Built for restaurant owners.
      </footer>
    </div>
  )
}
