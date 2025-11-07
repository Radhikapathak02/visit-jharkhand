"use client";

import { useState } from "react";

interface FAQItem {
  category: string;
  question: string;
  answer: string;
  expert: {
    name: string;
    title: string;
  };
  tags: string[];
}

export default function FAQSection() {
  // ✅ EXACT FAQ data from your old script.js
  const faqData: FAQItem[] = [
    {
      category: "trip-planning",
      question: "How does the AI-powered itinerary planning work?",
      answer: `
        <p class="mb-4">Our AI analyzes multiple factors to create your perfect trip:</p>
        <ol class="list-decimal list-inside space-y-2 mb-6">
          <li><strong>Personal Preferences:</strong> Adventure level, interests, budget.</li>
          <li><strong>Real-time Data:</strong> Weather, local events, crowd levels.</li>
          <li><strong>Historical Patterns:</strong> What similar travelers enjoyed.</li>
          <li><strong>Local Insights:</strong> Guide recommendations and hidden gems.</li>
        </ol>
        <p>The system continuously learns and improves recommendations. You can modify suggestions anytime, and our AI adapts accordingly.</p>
      `,
      expert: { name: "Rahul Tech", title: "AI Systems Expert" },
      tags: ["#AI", "#itinerary", "#planning", "#technology"],
    },
    {
      category: "trip-planning",
      question: "What's the best time to visit Jharkhand?",
      answer:
        "<p>The best time to visit Jharkhand is during the winter months, from <strong>October to March</strong>. The weather is pleasant and cool, ideal for sightseeing, trekking, and exploring national parks. Monsoons (July to September) bring lush greenery but can disrupt travel, while summers (April to June) can be very hot.</p>",
      expert: { name: "Sunita Kumari", title: "Local Guide" },
      tags: ["#weather", "#best-time", "#planning"],
    },
    {
      category: "safety",
      question: "Is it safe to travel to Jharkhand, especially in remote areas?",
      answer:
        "<p>Jharkhand is generally safe for tourists. Major tourist destinations like Ranchi, Jamshedpur, Netarhat, and Deoghar are well-policed and welcome travelers. However, like any travel, it's wise to be cautious. For remote or forested areas, it is highly recommended to travel during the day and hire a local guide who is familiar with the region.</p>",
      expert: { name: "Amit Singh", title: "Travel Safety Advisor" },
      tags: ["#safety", "#travel-tips", "#remote-areas"],
    },
    {
      category: "accommodation",
      question: "What are the accommodation options like in Jharkhand?",
      answer:
        "<p>Jharkhand offers a range of accommodations. Major cities have everything from luxury hotels to budget-friendly guesthouses. In tourist spots like Netarhat, you will find government-run tourist lodges and private resorts. For a unique experience, consider a village homestay to immerse yourself in the local culture.</p>",
      expert: { name: "Priya Agarwal", title: "Hospitality Manager" },
      tags: ["#hotels", "#homestay", "#accommodation"],
    },
    {
      category: "activities",
      question: "What are some must-try local experiences or cuisines?",
      answer:
        "<p>You must experience the vibrant tribal culture through local festivals and dance forms like Chhau. Visit a Sohrai painting village to see the traditional art form. For food, try local delicacies like <strong>Dhuska</strong> (a fried rice pancake), <strong>Litti Chokha</strong>, and <strong>Thekua</strong> (a sweet snack). Don't miss the refreshing taste of Handia, a local rice brew.</p>",
      expert: { name: "Ramesh Mahto", title: "Cultural Expert" },
      tags: ["#culture", "#food", "#activities", "#art"],
    },
    {
      category: "transport",
      question: "How do I get around Jharkhand?",
      answer:
        "<p>Jharkhand has a decent road network connecting major cities. You can hire private taxis or use app-based services in cities like Ranchi and Jamshedpur. For inter-city travel, buses and trains are common. The state has an airport in Ranchi (Birsa Munda Airport) with connections to major Indian cities.</p>",
      expert: { name: "Sanjay Yadav", title: "Transport Coordinator" },
      tags: ["#transport", "#travel", "#getting-around"],
    },
  ];

  const categories = [
    { id: "trip-planning", label: "Trip Planning" },
    { id: "safety", label: "Safety" },
    { id: "accommodation", label: "Accommodation" },
    { id: "activities", label: "Activities" },
    { id: "transport", label: "Transport" },
    { id: "all", label: "All" },
  ];

  const [activeCategory, setActiveCategory] = useState("trip-planning");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filteredFAQs =
    activeCategory === "all"
      ? faqData
      : faqData.filter((item) => item.category === activeCategory);

  return (
    <section id="faq" className="py-20 bg-gray-50 text-gray-900">
      <div className="container mx-auto px-4 max-w-5xl">

        {/* ✅ Section Heading */}
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Frequently Asked Questions</h1>

        {/* ✅ Category Tabs */}
        <div
          id="faq-tabs"
          className="flex flex-wrap gap-3 mb-8"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              data-category={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setOpenIndex(null);
              }}
              className={`tab-btn px-4 py-2 rounded-full border text-sm font-semibold transition ${
                activeCategory === cat.id
                  ? "bg-orange-500 text-white shadow"
                  : "bg-white text-gray-600 border-gray-300 hover:bg-gray-100"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* ✅ FAQ Items */}
        <div id="faq-container" className="space-y-4">
          {filteredFAQs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="faq-item border border-gray-200 rounded-lg bg-white"
              >
                {/* Question Button */}
                <button
                  className="faq-question w-full flex justify-between items-center p-5"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                >
                  <h3 className="font-semibold text-gray-800 text-left">
                    {faq.question}
                  </h3>

                  <svg
                    className={`chevron w-5 h-5 text-gray-500 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* Answer Section */}
                <div
                  className={`faq-answer px-5 overflow-hidden transition-all ${
                    isOpen ? "max-h-[900px] py-4" : "max-h-0"
                  }`}
                >
                  <div
                    className="border-t border-gray-200 pt-4 pb-5 text-gray-600"
                    dangerouslySetInnerHTML={{ __html: faq.answer }}
                  />

                  {/* Expert Box */}
                  <div className="bg-gray-50 p-4 rounded-lg mt-4 flex justify-between items-center">
                    <div className="flex items-center">
                      <img
                        src={`https://i.pravatar.cc/40?u=${faq.expert.name.replace(/\s/g, "")}`}
                        className="w-10 h-10 rounded-full mr-3"
                        alt={faq.expert.name}
                      />
                      <div>
                        <p className="font-semibold text-sm text-gray-800">
                          {faq.expert.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {faq.expert.title}
                        </p>
                      </div>
                    </div>

                    <button className="text-sm font-semibold text-blue-600 hover:text-blue-800 hidden md:block">
                      ▶ Watch Video
                    </button>
                  </div>

                  {/* Tags + Actions */}
                  <div className="mt-4 flex flex-wrap justify-between items-center text-sm">
                    <div className="flex flex-wrap gap-2">
                      {faq.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="bg-gray-100 text-gray-600 text-xs font-semibold px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-gray-500">
                      <button className="hover:text-green-600 flex items-center gap-1">
                        Helpful
                      </button>
                      <button className="hover:text-blue-600 flex items-center gap-1">
                        Share
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
