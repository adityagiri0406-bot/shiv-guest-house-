export default function ShivHomestayWebsite() {
  const gallery = [
    "/mnt/data/WhatsApp Image 2026-05-10 at 9.07.29 PM.jpeg",
    "/mnt/data/WhatsApp Image 2026-05-10 at 9.07.31 PM.jpeg",
    "/mnt/data/WhatsApp Image 2026-05-10 at 9.07.32 PM.jpeg",
    "/mnt/data/WhatsApp Image 2026-05-10 at 9.07.32 PM (1).jpeg",
    "/mnt/data/WhatsApp Image 2026-05-10 at 9.07.32 PM (2).jpeg",
    "/mnt/data/WhatsApp Image 2026-05-10 at 9.07.33 PM.jpeg",
    "/mnt/data/WhatsApp Image 2026-05-10 at 9.07.33 PM (1).jpeg",
    "/mnt/data/WhatsApp Image 2026-05-10 at 9.07.33 PM (2).jpeg"
  ];

  const amenities = [
    "Free Wi‑Fi",
    "Breakfast Available",
    "Free Parking",
    "Air‑Conditioned Rooms",
    "Family Friendly",
    "LGBTQ+ Friendly",
    "Peaceful Environment",
    "24/7 Assistance"
  ];

  return (
    <div className="min-h-screen bg-[#f8f5f1] text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="relative h-[90vh] overflow-hidden">
        <img
          src="/mnt/data/WhatsApp Image 2026-05-10 at 9.07.28 PM.jpeg"
          alt="Shiv Homestay"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
          <p className="mb-3 rounded-full border border-white/30 bg-white/10 px-4 py-1 text-sm backdrop-blur-md">
            Luxury Budget Homestay in Lucknow
          </p>

          <h1 className="text-5xl font-light tracking-[0.3em] md:text-7xl">
            SHIV HOMESTAY
          </h1>

          <p className="mt-3 text-2xl font-light tracking-wide text-gray-200">
            शिव होमस्टे
          </p>

          <div className="mt-6 flex items-center gap-3 rounded-full bg-white/10 px-5 py-2 backdrop-blur-md">
            <span className="text-yellow-400">★★★★★</span>
            <span className="text-lg font-medium">4.9</span>
            <span className="text-gray-300">(58 Reviews)</span>
          </div>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-gray-200 md:text-xl">
            Experience comfort, elegance, and homely hospitality in the heart of Lucknow.
            Perfect for families, solo travelers, and peaceful stays near Sunrise Hospital.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="rounded-full bg-white px-8 py-3 text-sm font-semibold tracking-wide text-black transition hover:scale-105">
              Check Availability
            </button>

            <button className="rounded-full border border-white/40 bg-white/10 px-8 py-3 text-sm font-semibold tracking-wide text-white backdrop-blur-md transition hover:bg-white hover:text-black">
              Explore Rooms
            </button>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gray-500">
              About Us
            </p>

            <h2 className="text-4xl font-light leading-tight">
              A peaceful and elegant stay crafted with warmth.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              Shiv Homestay offers clean, spacious, and affordable rooms with a calm environment.
              Located in Rashmi Khand, Ekta Nagar, Lucknow, our homestay combines comfort,
              hospitality, and convenience for travelers looking for a memorable stay.
            </p>

            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              Whether you are visiting with family, for work, or simply exploring the city,
              Shiv Homestay gives you a homely experience with premium comfort.
            </p>
          </div>

          <div className="rounded-[2rem] bg-white p-10 shadow-xl shadow-black/5">
            <div className="space-y-5 text-lg">
              <div className="flex items-start gap-3">
                <span>📍</span>
                <p>
                  Gali No. 4, Rashmi Khand, Ekta Nagar, Lucknow, Uttar Pradesh 226301
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span>📞</span>
                <p>096960 69616</p>
              </div>

              <div className="flex items-center gap-3">
                <span>🕛</span>
                <p>Check‑in: 12:00 PM | Check‑out: 11:00 AM</p>
              </div>

              <div className="flex items-center gap-3">
                <span>🌈</span>
                <p>LGBTQ+ Friendly Stay</p>
              </div>

              <div className="flex items-center gap-3">
                <span>💰</span>
                <p>Starting from ₹1,067/night</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
              Gallery
            </p>
            <h2 className="mt-3 text-4xl font-light">Elegant Spaces & Cozy Rooms</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {gallery.map((image, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-[2rem] shadow-lg shadow-black/5"
              >
                <img
                  src={image}
                  alt="Homestay"
                  className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
            Amenities
          </p>
          <h2 className="mt-3 text-4xl font-light">Everything You Need For A Comfortable Stay</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {amenities.map((item, index) => (
            <div
              key={index}
              className="rounded-[2rem] bg-white p-8 text-center shadow-lg shadow-black/5 transition hover:-translate-y-2"
            >
              <div className="mb-4 text-3xl">✦</div>
              <p className="text-lg font-medium">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-[#111111] py-20 text-white">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400">
            Guest Reviews
          </p>

          <h2 className="mt-3 text-4xl font-light">
            Loved by travelers across Lucknow
          </h2>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                name: "Rahul Verma",
                review:
                  "Beautiful and peaceful homestay with very clean rooms. The hospitality was amazing.",
              },
              {
                name: "Aditi Sharma",
                review:
                  "Perfect location with affordable pricing. Felt safe and comfortable throughout the stay.",
              },
              {
                name: "Sahil Khan",
                review:
                  "Elegant interiors and excellent service. Highly recommended for families and solo travelers.",
              },
            ].map((review, index) => (
              <div
                key={index}
                className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-md"
              >
                <div className="mb-4 text-yellow-400">★★★★★</div>
                <p className="leading-relaxed text-gray-300">
                  “{review.review}”
                </p>
                <p className="mt-6 font-medium tracking-wide">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-[3rem] bg-gradient-to-r from-black to-gray-800 px-10 py-16 text-center text-white shadow-2xl">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400">
            Book Your Stay
          </p>

          <h2 className="mt-4 text-4xl font-light leading-tight md:text-5xl">
            Enjoy comfort, peace, and premium hospitality.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
            Reserve your room now and experience a warm and memorable stay at Shiv Homestay.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="rounded-full bg-white px-8 py-3 text-sm font-semibold tracking-wide text-black transition hover:scale-105">
              Book Now
            </button>

            <button className="rounded-full border border-white/20 px-8 py-3 text-sm font-semibold tracking-wide transition hover:bg-white hover:text-black">
              Call Us
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/10 bg-white px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <div>
            <h3 className="text-2xl font-light tracking-[0.2em]">
              SHIV HOMESTAY
            </h3>
            <p className="mt-2 text-gray-500">शिव होमस्टे • Lucknow, Uttar Pradesh</p>
          </div>

          <div className="text-center text-gray-500 md:text-right">
            <p>homestayshiv.odoo.com</p>
            <p>096960 69616</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
