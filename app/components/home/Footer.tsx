"use client";

import Image from "next/image";

export default function Footer() {
  return (
    <footer className="footer-bg text-gray-300">
      {/* ✅ Newsletter */}
      <section className="newsletter-section py-12">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Stay Connected with Jharkhand
          </h2>
          <p className="mb-6">
            Get exclusive travel tips, hidden gem discoveries, and special offers
            delivered to your inbox.
          </p>

          <form className="flex flex-col sm:flex-row justify-center max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full sm:w-2/3 px-4 py-3 rounded-lg sm:rounded-r-none text-gray-800 outline-none focus:ring-2 focus:ring-orange-400"
            />
            <button
              type="submit"
              className="w-full sm:w-1/3 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg sm:rounded-l-none mt-2 sm:mt-0 transition"
            >
              Subscribe
            </button>
          </form>

          <p className="text-xs mt-3 text-gray-300">
            Join 25,000+ travelers. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* ✅ Main footer content */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {/* ✅ Branding */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <h3 className="font-bold text-xl text-white mb-4 flex items-center gap-3">
              <Image
                src="/assets/jtdc logo.png"
                alt="Jharkhand Tourism Logo"
                width={48}
                height={48}
                className="h-8 w-12"
              />
              Jharkhand Tourism
            </h3>
            <p className="text-sm leading-relaxed pr-4">
              Discover India&apos;s hidden paradise through AI-powered travel
              planning for unforgettable tribal cultural experiences.
            </p>

            {/* ✅ Social Icons */}
            <div className="mt-6">
              <p className="font-semibold text-white mb-2">Follow Our Journey</p>
              <div className="flex space-x-4">
                {/* Facebook */}
                <a
                  href="#"
                  className="text-gray-400 hover:text-orange-400 transition"
                  aria-label="Facebook"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v2.385z"></path>
                  </svg>
                </a>

                {/* Twitter */}
                <a
                  href="#"
                  className="text-gray-400 hover:text-orange-400 transition"
                  aria-label="Twitter"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.298 1.634 4.215 3.793 4.653-.527.143-1.093.186-1.668.063.605 1.885 2.362 3.26 4.448 3.3-1.623 1.273-3.666 2.03-5.882 2.03-.38 0-.755-.022-1.124-.067 2.094 1.342 4.585 2.123 7.243 2.123 8.693 0 13.45-7.223 13.195-13.835 1.056-.763 1.802-1.672 2.322-2.718z"></path>
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="#"
                  className="text-gray-400 hover:text-orange-400 transition"
                  aria-label="Instagram"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.058 1.644-.07 4.85-.07z"></path>
                    <circle cx="12" cy="12" r="3.5"></circle>
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href="#"
                  className="text-gray-400 hover:text-orange-400 transition"
                  aria-label="Youtube"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* ✅ Footer Links Groups */}
          <FooterLinks />
        </div>
      </div>

      {/* ✅ Contact Info + Map */}
      <ContactAndMap />

      {/* ✅ Certifications */}
      <Certifications />

      {/* ✅ Bottom bar */}
      <BottomBar />
    </footer>
  );
}

/* ---------------------------------------------------------
 ✅ Sub Components (inline inside same file)
--------------------------------------------------------- */

function FooterLinks() {
  return (
    <>
      {/* Destinations */}
      <FooterColumn
        title="Destinations"
        links={[
          "Netarhat Hill Station",
          "Patratu Valley",
          "Betla National Park",
          "Deoghar Temples",
          "Ranchi City Tour",
          "Jamshedpur Industrial",
        ]}
      />

      {/* Experiences */}
      <FooterColumn
        title="Experiences"
        links={[
          "Wildlife Safaris",
          "Cultural Tours",
          "Adventure Sports",
          "Photography Tours",
          "Spiritual Journeys",
        ]}
      />

      {/* Support */}
      <FooterColumn
        title="Support"
        links={[
          "Help Center",
          "Safety Guidelines",
          "Travel Insurance",
          "Booking Support",
          "Emergency Contacts",
          "Feedback",
        ]}
      />

      {/* Company */}
      <FooterColumn
        title="Company"
        links={[
          "About Us",
          "Our Mission",
          "Local Partners",
          "Careers",
          "Press Kit",
          "Sustainability",
        ]}
      />
    </>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="font-bold text-white mb-4">{title}</h4>
      <ul className="space-y-2 text-sm">
        {links.map((item) => (
          <li key={item}>
            <a href="#" className="hover:text-orange-400">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactAndMap() {
  return (
    <div className="border-t border-gray-700">
      <div className="container mx-auto px-6 py-10 grid md:grid-cols-2 gap-8">
        {/* Left: Contact Info */}
        <div>
          <h4 className="font-bold text-white mb-4">Get In Touch</h4>
          <ul className="space-y-3 text-sm">

            <li className="flex items-start">
              <svg
                className="w-5 h-5 mt-1 mr-3 text-orange-400 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />

                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>

              <div>
                <span className="font-semibold">Office Address</span>
                <br />
                Tourism Bhawan, Sector 1, HEC, Ranchi - 834004, Jharkhand, India
              </div>
            </li>

            {/* ✅ Support */}
            <li className="flex items-start">
              <svg
                className="w-5 h-5 mt-1 mr-3 text-orange-400 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>

              <div>
                <span className="font-semibold">24/7 Support</span>
                <br />+91 98765 43210
              </div>
            </li>

            {/* WhatsApp */}
            <li className="flex items-start">
              <svg
                className="w-5 h-5 mt-1 mr-3 text-orange-400 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>

              <div>
                <span className="font-semibold">WhatsApp</span>
                <br />+91 98765 43212
              </div>
            </li>

            {/* Email */}
            <li className="flex items-start">
              <svg
                className="w-5 h-5 mt-1 mr-3 text-orange-400 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>

              <div>
                <span className="font-semibold">Email Support</span>
                <br />
                hello@jharkhandtourism.com
              </div>
            </li>

            {/* Emergency */}
            <li className="flex items-start">
              <svg
                className="w-5 h-5 mt-1 mr-3 text-orange-400 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>

              <div>
                <span className="font-semibold">Emergency Helpline</span>
                <br />
                1800-419-8242
              </div>
            </li>
          </ul>
        </div>

        {/* ✅ Map */}
        <div>
          <h4 className="font-bold text-white mb-4">Find Us</h4>

          <div className="rounded-lg overflow-hidden h-64 border-2 border-gray-700 relative">
            {/* Map Info Card */}
            <div className="absolute top-4 left-4 bg-white text-gray-800 p-3 rounded-lg shadow-lg z-10 max-w-xs">
              <p className="font-bold text-sm">23°20&apos;38.8&quot;N 85°18&apos;34.6&quot;E</p>
              <p className="text-xs text-gray-600">88V5+JRQ Ranchi, Jharkhand</p>

              <div className="mt-2 border-t pt-2 flex justify-between items-center">
                <a
                  href="https://www.google.com/maps?q=Jharkhand+Tourism+Development+Corporation+Ltd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 hover:underline"
                >
                  View larger map
                </a>
                <a
                  href="https://www.google.com/maps/dir//Jharkhand+Tourism+Development+Corporation+Ltd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-blue-600 flex items-center gap-1 hover:underline"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M16.096 12.821l-3.95-3.939c-.586-.583-1.638-.22-1.638.61v2.508H4c-.552 0-1 .447-1 1s.448 1 1 1h6.508v2.508c0 .829 1.052 1.193 1.638.61l3.95-3.939c.313-.311.313-.815 0-1.126zM20 2H4C2.897 2 2 2.897 2 4v16c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V4c0-1.103-.897-2-2-2zm0 18H4V4h16v16z"></path>
                  </svg>
                  Directions
                </a>
              </div>
            </div>

            <iframe
              src="https://maps.google.com/maps?q=23.355028,85.309611&z=15&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

function Certifications() {
  return (
    <div className="border-t border-gray-700">
      <div className="container mx-auto px-6 py-8">
        <h4 className="font-bold text-center text-white mb-6">
          Trusted &amp; Certified
        </h4>

        <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-center text-xs">

          <CertItem
            icon={
              <svg
                className="w-8 h-8 text-orange-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 11l3-3m0 0l3 3m-3-3v8m0-13a9 9 0 110 18 9 9 0 010-18z"
                />
              </svg>
            }
            text={
              <>
                Government of Jharkhand
                <br />
                Tourism Board
              </>
            }
          />

          <CertItem
            icon={
              <svg
                className="w-8 h-8 text-orange-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"
                />
              </svg>
            }
            text={
              <>
                Ministry of Tourism, India
                <br />
                Incredible India Certified
              </>
            }
          />

          <CertItem
            icon={
              <svg
                className="w-8 h-8 text-orange-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            text={
              <>
                ISO 9001:2015 Certified
                <br />
                Quality Management
              </>
            }
          />

          <CertItem
            icon={
              <svg
                className="w-8 h-8 text-orange-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            text={
              <>
                Sustainable Tourism Certified
                <br />
                Eco-Friendly Practices
              </>
            }
          />
        </div>
      </div>
    </div>
  );
}

function CertItem({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      {icon}
      {text}
    </div>
  );
}

function BottomBar() {
  return (
    <div className="bg-black py-6">
      <div className="container mx-auto px-6 text-sm text-gray-400">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-center md:text-left">
            © 2025 Jharkhand Tourism. All rights reserved. Made with{" "}
            <span className="text-red-500">❤️</span> for travelers.
          </p>

          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white">
              Cookie Policy
            </a>
            <a href="#" className="hover:text-white">
              Accessibility
            </a>
          </div>
        </div>

        {/* ✅ Bottom Certification Row */}
        <div className="border-t border-gray-800 mt-6 pt-6 flex flex-wrap justify-center md:justify-between items-center gap-4">

          <CertFooterItem
            icon={
              <svg
                className="w-5 h-5 text-yellow-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
              </svg>
            }
            text="Award Winning: Best State Tourism Promotion 2024"
          />

          <CertFooterItem
            icon={
              <svg
                className="w-5 h-5 text-green-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                ></path>
              </svg>
            }
            text="100% Secure: SSL Encrypted & PCI Compliant"
          />

          <CertFooterItem
            icon={
              <svg
                className="w-5 h-5 text-blue-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path>
              </svg>
            }
            text="24/7 Support: Always here to help you"
          />
        </div>
      </div>
    </div>
  );
}

function CertFooterItem({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-2">
      {icon} <span className="font-semibold">{text}</span>
    </div>
  );
}
