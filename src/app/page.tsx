import Image from "next/image";
import Link from "next/link";
import { shopInfo } from "@/data/shop";

const colorMap: Record<string, string> = {
  berry: "bg-berry-light border-berry/20 text-berry",
  coral: "bg-coral-light border-coral/20 text-coral",
  lavender: "bg-lavender-light border-lavender/20 text-lavender",
};

export default function Home() {
  const { location, contact } = shopInfo;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-berry via-coral to-lavender">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=1200&h=800&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay" />
        <div className="absolute inset-0 bg-black/25" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="text-sm font-bold uppercase tracking-widest text-sunshine-light">
            Welcome to {shopInfo.name}
          </p>
          <h1 className="mt-3 max-w-2xl font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
            Life is sweeter with handmade treats
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/90">
            Discover our handcrafted chocolates and colorful sweets — made
            fresh in small batches, right here in Portland.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/chocolates"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-berry transition hover:bg-sunshine-light"
            >
              Shop Chocolates
            </Link>
            <Link
              href="/sweets"
              className="rounded-full border-2 border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Shop Sweets
            </Link>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative h-72 overflow-hidden rounded-3xl shadow-xl sm:h-96">
            <Image
              src="https://images.unsplash.com/photo-1606312619070-d48b4cbcaa52?w=800&h=600&fit=crop"
              alt="Assorted handmade chocolates"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-berry">
              About Us
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-chocolate-900">
              A little shop with a big heart
            </h2>
            <p className="mt-4 leading-relaxed text-chocolate-600">
              {shopInfo.about}
            </p>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section
        id="what-we-do"
        className="bg-gradient-to-b from-sunshine-light to-cream py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-coral">
              What We Do
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-chocolate-900">
              More than just candy
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {shopInfo.whatWeDo.map((item) => (
              <div
                key={item.title}
                className={`rounded-2xl border-2 p-6 ${colorMap[item.color]}`}
              >
                <h3 className="font-serif text-xl font-bold text-chocolate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-chocolate-700">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where We Are */}
      <section id="location" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-mint-deep">
              Where We Are
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-chocolate-900">
              Visit our shop
            </h2>
            <div className="mt-6 rounded-2xl bg-mint-light p-6">
              <p className="font-semibold text-chocolate-900">
                {location.address}
              </p>
              <p className="text-chocolate-700">
                {location.city}, {location.state} {location.zip}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-chocolate-600">
                {location.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4">
                    <span className="font-medium">{h.days}</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border-4 border-mint/30 shadow-lg">
            <iframe
              title="Sweet Haven location map"
              src={location.mapEmbed}
              width="100%"
              height="320"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="bg-gradient-to-r from-lavender-light via-berry-light to-sky-light py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-lavender">
              Contact
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-chocolate-900">
              Get in touch
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-chocolate-600">
              Questions about custom orders, events, or wholesale? We&apos;d
              love to hear from you.
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-6 text-center shadow-md">
              <p className="text-sm font-semibold uppercase tracking-wider text-berry">
                Phone
              </p>
              <p className="mt-2 font-medium text-chocolate-900">
                {contact.phone}
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 text-center shadow-md">
              <p className="text-sm font-semibold uppercase tracking-wider text-coral">
                Email
              </p>
              <p className="mt-2 font-medium text-chocolate-900">
                {contact.email}
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 text-center shadow-md">
              <p className="text-sm font-semibold uppercase tracking-wider text-lavender">
                Instagram
              </p>
              <p className="mt-2 font-medium text-chocolate-900">
                {contact.instagram}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
