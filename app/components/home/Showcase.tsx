export default function Showcase() {
  return (
    <section className="bg-gray-50 text-gray-800 py-16 md:py-24">
      <div className="container mx-auto px-4">

        {/* Heading */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Jharkhand&apos;s Stunning Wonders
          </h1>
          <p className="text-lg text-gray-600 mt-2">
            Discover the hidden gems and vibrant culture of the land of forests.
          </p>
        </header>

        {/* Grid */}
        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">

          {/* CARD TEMPLATE — reused 3 times */}
          {[
            {
              title: "Explore Verdant Vistas",
              text:
                "Lose yourself in breathtaking landscapes, from the misty hills of Netarhat, the 'Queen of Chotanagpur', to the majestic waterfalls like Hundru and Dassam.",
              img: "https://i.pinimg.com/736x/a1/13/67/a11367818e26a6ba5799d37077d2c18a.jpg",
            },
            {
              title: "Experience Rich Traditions",
              text:
                "Immerse yourself in the vibrant heritage of Jharkhand's tribal communities. Witness colourful festivals, intricate Sohrai paintings, and energetic Chhau dance.",
              img: "https://d35l77wxi0xou3.cloudfront.net/collab/craft1575447804Dhokra%20Showcase%201.jpg",
            },
            {
              title: "Discover Sacred Sanctuaries",
              text:
                "Journey through ancient temples and sacred sites — Baidyanath Dham and the serene Parasnath Hills are must-visits.",
              img: "https://thumbs.dreamstime.com/b/baidyanath-temple-deoggar-god-shib-thakurs-other-god-godes-temple-baidyanath-temple-deoghar-india-322565426.jpg",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="
                relative bg-black text-white rounded-xl overflow-hidden group cursor-pointer
                h-[420px] sm:h-[460px] md:h-[480px] lg:h-[500px]
              "
            >
              {/* Image */}
              <img
                src={card.img}
                className="
                  absolute inset-0 w-full h-full object-cover
                  transition-transform duration-700 ease-out
                  group-hover:scale-[1.12]
                "
              />

              {/* Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

              {/* Content */}
              <div className="relative p-6 md:p-8 h-full flex flex-col justify-end">
                <h2 className="text-2xl lg:text-3xl font-bold mb-2">
                  {card.title}
                </h2>
                <p className="text-gray-200 leading-relaxed text-base">
                  {card.text}
                </p>
              </div>
            </div>
          ))}
        </main>
      </div>
    </section>
  );
}
