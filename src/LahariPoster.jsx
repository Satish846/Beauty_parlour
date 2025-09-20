import React from "react";

// Lahari Beauty Parlour Poster (React + Tailwind)
// - Replace the background image URL (BG_IMAGE_URL) with the Canva image export URL
// - This component is a single-file React component. It uses Tailwind classes for styling.
// - Recommended: include Google Fonts (e.g., Playfair Display + Inter) in your index.html for nicer typography.

const BG_IMAGE_URL =
  "https://tse4.mm.bing.net/th/id/OIP.sB-t5g6IQVtq35qxbF7qaQHaEK?pid=Api&P=0&h=180"; // <-- replace with your exported Canva image or static asset URL

export default function LahariPoster() {
  return (
    <div className="w-[900px] h-[1200px] md:w-[1520px] md:h-[760px] mx-auto drop-shadow-xl">
      {/* Poster card */}
      <div
        className="relative w-full h-full rounded-2xl overflow-hidden bg-gray-50"
        style={{
          backgroundImage: `url(${BG_IMAGE_URL})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* soft gradient overlay to improve text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/30 to-black/25" />

        {/* Top-left brand area */}
        <div className="absolute top-8 left-8 right-8 flex items-start justify-between">
          <div className="flex items-center gap-4">
            {/* logo placeholder: replace with <img src="..." /> if you have a logo */}

            <div>
              <h1 class="text-3xl md:text-12xl font-extrabold leading-tight text-pink-500">
                Lahari Beauty Parlour
              </h1>
              <p className="text-sm md:text-base text-gray-700 font-bold">
                Elegance • Care • Confidence
              </p>
            </div>
          </div>

          {/* Offer badge */}
          <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg border border-gray-200 shadow-sm text-2xl font-medium">
            Dusshera Special Offers
            <div className="text-pink-600 text-lg font-bold">Flat 20% Off</div>
          </div>
        </div>

        {/* Main content (services) */}
        <div className="absolute left-8 right-8 top-36 bottom-28 flex flex-col md:flex-row gap-6">
          {/* Left: promotional text */}
          <div className="flex-1 flex flex-col justify-center">
            <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-4 text-light-blue-500">
              Pamper Yourself
            </h2>
            <p className="text-base md:text-lg text-gray-800 max-w-xl mb-6 text-white-500 font-bold">
              Professional beauty services for every occasion — from flawless
              eyebrows to rejuvenating facials. Step in and shine.
            </p>

            <div className="flex flex-wrap gap-3 ">
              <ServicePill label="Eyebrows"  />
              <ServicePill label="Facial" />
              <ServicePill label="Waxing" />
              <ServicePill label="Haircut" />
              <ServicePill label="Bridal Makeover" />
              <ServicePill label="Threading" />
            </div>

            <div className="mt-8 flex gap-4">
              <a
                href="tel:+919999999999"
                className="inline-block px-6 py-3 rounded-full bg-white/90 backdrop-blur text-black-600 font-medium border border-gray-200"
              >
                Call: +91 9553771379
              </a>
            </div>
          </div>

          {/* Right: translucent card with details */}
          <aside className="w-full md:w-80 rounded-xl bg-white/80 backdrop-blur-md p-6 flex flex-col justify-between border border-gray-100 shadow-md">
            <div>
              <h3 className="text-xl font-semibold text-pink-500"> FACIALS</h3>
              <ul className="mt-3 space-y-2 text-sm text-gray-700 font-bold">
                <li className="flex justify-between">
                  <span>Fruit Facial</span>
                  <span>₹600</span>
                </li>
                <li className="flex justify-between">
                  <span>Pearl Facial</span>
                  <span>₹850</span>
                </li>
                <li className="flex justify-between">
                  <span>Gold Facial</span>
                  <span>₹999</span>
                </li>
                <li className="flex justify-between">
                  <span>Anti Pimple Facial</span>
                  <span>₹799</span>
                </li>
                <li className="flex justify-between">
                  <span>Skin Revival Facial</span>
                  <span>₹1199</span>
                </li>
                <li className="flex justify-between">
                  <span>Boots Glow Facial</span>
                  <span>₹1299</span>
                </li>
                <li className="flex justify-between">
                  <span>Rejuvenate Facial</span>
                  <span>₹1599</span>
                </li>
                <li className="flex justify-between">
                  <span>Korean Glass Facial</span>
                  <span>₹1699</span>
                </li>
                <li className="flex justify-between">
                  <span>Diamond Facial</span>
                  <span>₹1250</span>
                </li>
                <li className="flex justify-between">
                  <span>D-Tan Facial</span>
                  <span>₹800</span>
                </li>
                <li className="flex justify-between">
                  <span>D-Tan</span>
                  <span>₹350</span>
                </li>
                <li className="flex justify-between">
                  <span>Clean-up</span>
                  <span>₹399</span>
                </li>
                <li className="flex justify-between">
                  <span>Eye Brows</span>
                  <span>₹60</span>
                </li>
              </ul>
            </div>

            {/* <div className="mt-4">
              <div className="text-xs text-gray-600">Visit us</div>
              <div className="font-medium">123 Main Road, Rudraram</div>

              <div id="contact" className="mt-4 text-sm">
                <div>Mon - Sat: 9:00 AM - 8:00 PM</div>
                <div className="mt-2">Follow: @lahari_parlour</div>
              </div>
            </div> */}
          </aside>
          {/* Hair care */}
          <aside className="w-full md:w-80 rounded-xl bg-white/80 backdrop-blur-md p-6 flex flex-col justify-between border border-gray-100 shadow-md">
            <div>
              <h4 className="text-xl font-semibold text-pink-500">HAIR CUTS</h4>
              <ul className="mt-3 space-y-2 text-sm text-gray-700 font-bold">
                <li className="flex justify-between">
                  <span>Straight Cut</span>
                  <span>₹150</span>
                </li>
                <li className="flex justify-between">
                  <span>U-cut</span>
                  <span>₹200</span>
                </li>
                <li className="flex justify-between">
                  <span>V-Cut</span>
                  <span>₹200</span>
                </li>
                <li className="flex justify-between">
                  <span>Feather Cut</span>
                  <span>₹499</span>
                </li>
                <li className="flex justify-between">
                  <span>Graduation Cut</span>
                  <span>₹450</span>
                </li>
                <li className="flex justify-between">
                  <span>Step Cut</span>
                  <span>₹499</span>
                </li>
                <li className="flex justify-between">
                  <span>Layer Cut</span>
                  <span>₹550</span>
                </li>
                <li className="flex justify-between">
                  <span>Multi-Layer Cut</span>
                  <span>₹650</span>
                </li>
                <li className="flex justify-between">
                  <span>Square Layer Cut</span>
                  <span>₹450</span>
                </li>
                <li className="flex justify-between">
                  <span>Round Layer Cut</span>
                  <span>₹450</span>
                </li>
                <li className="flex justify-between">
                  <span>Butterfly Cut</span>
                  <span>₹799</span>
                </li>
                <li className="flex justify-between">
                  <span>Partyvare Straightening </span>
                  <span>₹599</span>
                </li>
                <li className="flex justify-between">
                  <span>Hair Curlying </span>
                  <span>₹699</span>
                </li>
                <li className="flex justify-between">
                  <span>Herbal Black henna</span>
                  <span>₹250</span>
                </li>
                <li className="flex justify-between">
                  <span>Herbal Red henna</span>
                  <span>₹300</span>
                </li>
              </ul>
            </div>
          </aside>

          <aside className="w-full md:w-80 rounded-xl bg-white/80 backdrop-blur-md p-6 flex flex-col justify-between border border-gray-100 shadow-md">
            <div>
              <h3 className="text-xl font-semibold text-pink-500">SKIN CARE</h3>
              <ul className="mt-3 space-y-2 text-sm text-gray-700 font-bold">
                <li className="flex justify-between">
                  <span>Hand Wax</span>
                  <span>₹350</span>
                </li>
                <li className="flex justify-between">
                  <span>Leg Wax</span>
                  <span>₹499</span>
                </li>
                <li className="flex justify-between">
                  <span>Arms Wax</span>
                  <span>₹100</span>
                </li>
                <li className="flex justify-between">
                  <span>Fullleg Wax</span>
                  <span>₹799</span>
                </li>
                <li className="flex justify-between">
                  <span>Hand Massage</span>
                  <span>₹250</span>
                </li>
                <li className="flex justify-between">
                  <span>Manicure</span>
                  <span>₹350</span>
                </li>
                <li className="flex justify-between">
                  <span>Pedicure</span>
                  <span>₹599</span>
                </li>
                <h3 className="text-xl font-semibold text-pink-500">NAIL EXTENSION & ART</h3>
                <li className="flex justify-between">
                  <span>Arcylic Extension</span>
                  <span>₹599</span>
                </li>
                <li className="flex justify-between">
                  <span>Gel Nail Extension</span>
                  <span>₹599</span>
                </li>
                <li className="flex justify-between">
                  <span>Polly Nail Extension</span>
                  <span>₹599</span>
                </li>
                <li className="flex justify-between">
                  <span>Imlay Extension</span>
                  <span>₹599</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        {/* Footer strip */}
        {/* <div className="absolute left-0 right-0 bottom-0 px-8 py-4 bg-gradient-to-r from-transparent via-white/70 to-transparent">
          <div className="max-w-[820px] mx-auto flex items-center justify-between text-sm text-gray-700">
            <div>Walk-ins welcome • Hygiene certified • Experienced staff</div>
            <div className="font-semibold">Call +91 99999 99999</div>
          </div>
        </div> */}
      </div>
    </div>
  );
}

function ServicePill({ label }) {
  return (
    <div className="px-3 py-2 rounded-full bg-white/85 border border-gray-200 text-sm font-medium shadow-sm">
      {label}
    </div>
  );
}
