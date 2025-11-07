"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export default function TravelerStories() {
  const testimonials = [
    {
      name: "Ananya Reddy",
      location: "Bengaluru, Karnataka",
      date: "September 2025",
      rating: 5,
      tripType: "Weekend Getaway",
      destination: "Netarhat Hill Station",
      review:
        "The user experience of this platform is as beautiful as Jharkhand itself! From booking to the actual trip, everything was seamless. The AI recommendations were incredibly accurate – it suggested the perfect balance of adventure and relaxation for my weekend getaway. I bought authentic Dokra art directly from artisans and learned about their techniques. This is sustainable tourism done right!",
      tags: [
        "UI/UX Excellence",
        "AI Accuracy",
        "Handicraft Shopping",
        "Sustainable Tourism",
      ],
      images: [
        "https://i.pinimg.com/1200x/11/24/f8/1124f8adaa1aef8b20dc41ddaf64e82d.jpg",
        "https://i.pinimg.com/1200x/d8/5c/1b/d85c1b3262d70604b5adf4c03ed4666d.jpg",
      ],
    },
    {
      name: "Rajiv Malhotra",
      location: "Mumbai, Maharashtra",
      date: "August 2025",
      rating: 4,
      tripType: "Adventure Trip",
      destination: "Patratu & Betla",
      review:
        "An absolutely thrilling adventure. The drive through Patratu Valley was breathtaking, and the wildlife safari in Betla National Park was an experience I'll never forget. The platform helped plan all the logistics flawlessly. Highly recommended for adventure seekers!",
      tags: ["Adventure", "Road Trip", "Wildlife", "Seamless Planning"],
      images: [
        "https://i.pinimg.com/1200x/a0/e9/98/a0e9989c49ca7b15910d9816f4d342a9.jpg",
        "https://i.pinimg.com/1200x/c3/9f/5d/c39f5d2c3258978fe21c9fd932bd6bd0.jpg",
      ],
    },
    {
      name: "Priya Sharma",
      location: "Delhi, NCR",
      date: "July 2025",
      rating: 5,
      tripType: "Spiritual Journey",
      destination: "Deoghar",
      review:
        "My spiritual trip to Deoghar was serene and deeply moving. The AI itinerary included not just the main Baidyanath temple but also smaller, peaceful ashrams nearby that I wouldn't have found otherwise. It was a truly blessed and well-organized pilgrimage.",
      tags: [
        "Pilgrimage",
        "Spiritual",
        "Cultural Insight",
        "AI Recommendations",
      ],
      images: [
        "https://thumbs.dreamstime.com/b/baidyanath-temple-deoggar-god-shib-thakurs-other-god-godes-temple-baidyanath-temple-deoghar-india-322565426.jpg",
        "https://i.pinimg.com/1200x/70/0c/63/700c63c2ad1d616f12c3a73ea2566df6.jpg",
      ],
    },
  ];

  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(false);

  const cardRef = useRef<HTMLDivElement | null>(null);

  const switchTo = (i: number) => {
    setFade(true);
    setTimeout(() => {
      setIndex(i);
      setFade(false);
    }, 250);
  };

  const next = () => switchTo((index + 1) % testimonials.length);
  const prev = () => switchTo((index - 1 + testimonials.length) % testimonials.length);

  // ✅ Keyboard arrows
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  });

  // ✅ Mouse drag/swipe
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    let isDown = false;
    let startX = 0;
    let walk = 0;

    const handleDown = (e: MouseEvent) => {
      isDown = true;
      startX = e.pageX;
    };
    const handleMove = (e: MouseEvent) => {
      if (!isDown) return;
      walk = e.pageX - startX;
    };
    const handleUp = () => {
      if (!isDown) return;
      isDown = false;
      if (Math.abs(walk) > 100) walk < 0 ? next() : prev();
    };

    card.addEventListener("mousedown", handleDown);
    card.addEventListener("mousemove", handleMove);
    card.addEventListener("mouseup", handleUp);
    card.addEventListener("mouseleave", handleUp);

    return () => {
      card.removeEventListener("mousedown", handleDown);
      card.removeEventListener("mousemove", handleMove);
      card.removeEventListener("mouseup", handleUp);
      card.removeEventListener("mouseleave", handleUp);
    };
  }, [index]);

  const t = testimonials[index];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <header className="text-center mb-12">
        <div className="inline-block bg-blue-100 text-blue-600 text-sm font-semibold px-4 py-1 rounded-full mb-3">
          ✈️ Traveler Stories
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Real Stories, Real Adventures
        </h2>
      </header>

      <div
        ref={cardRef}
        className={`max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-2xl transition-opacity duration-300 ${
          fade ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* LEFT SIDE */}
          <div>
            <div className="flex items-center mb-4">
              <Image
                src={`https://i.pravatar.cc/60?u=${t.name.replace(/\s/g, "")}`}
                alt={t.name}
                width={60}
                height={60}
                className="rounded-full mr-4"
              />
              <div>
                <h3 className="font-bold text-lg">{t.name}</h3>
                <p className="text-sm text-gray-500">{t.location}</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-500 border-b pb-4 mb-4">
              <span>{"⭐".repeat(t.rating) + "✩".repeat(5 - t.rating)}</span>
              <span>{t.date}</span>
            </div>

            <div className="flex space-x-8 mb-6">
              <div>
                <p className="text-xs text-gray-400 uppercase font-semibold">Trip Type</p>
                <p className="text-gray-700">{t.tripType}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase font-semibold">Destination</p>
                <p className="text-gray-700">{t.destination}</p>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">{t.review}</p>

            <div className="flex flex-wrap gap-2">
              {t.tags.map((tag, i) => (
                <span
                  key={i}
                  className="bg-gray-100 text-gray-600 text-xs font-semibold px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="grid grid-cols-2 gap-3">
            {t.images.map((img, i) => (
              <div key={i} className="rounded-lg overflow-hidden shadow-md h-40">
                <Image
                  src={img.trim()}
                  alt={t.name}
                  width={300}
                  height={300}
                  className="object-cover w-full h-full"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={prev}
            className="px-4 py-2 text-sm bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            ◀ Prev
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => switchTo(i)}
                className={`w-3 h-3 rounded-full ${
                  index === i ? "bg-gray-800" : "bg-gray-300"
                }`}
              ></button>
            ))}
          </div>

          <button
            onClick={next}
            className="px-4 py-2 text-sm bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            Next ▶
          </button>
        </div>
      </div>
    </section>
  );
}
