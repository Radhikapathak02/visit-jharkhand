"use client";

import { useState } from "react";
import DatePicker from "react-datepicker";

export default function Planner() {
  const [showOutput, setShowOutput] = useState(false);

  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [duration, setDuration] = useState<number>(0);
  const [travelers, setTravelers] = useState<number>(1);

  const [interestsOpen, setInterestsOpen] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const interestOptions = [
    "History & Culture",
    "Nature & Outdoors",
    "Food & Culinary",
    "Adventure Sports",
    "Art & Museums",
    "Shopping",
  ];

  return (
    <section id="planner" className="text-gray-700 py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Section Heading */}
        <header className="text-center mb-12">
          <div className="inline-block bg-blue-100 text-blue-600 text-sm font-semibold px-4 py-1 rounded-full mb-3">
            ✨ AI-Powered Technology
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-gray-900">
            Your Perfect Trip, Planned in Minutes
          </h1>

          <p className="text-md md:text-lg text-gray-500 mt-3 max-w-2xl mx-auto">
            Our AI analyzes your preferences, weather conditions, and local events to create the perfect personalized itinerary.
          </p>
        </header>

        {/* Layout Container */}
        <div className="grid grid-cols-1 gap-8 transition-all duration-500">

          {/* ✅ FORM — only when showOutput == false */}
          {!showOutput && (
            <div
              id="preferences-container"
              className="bg-white p-6 md:p-8 rounded-2xl shadow-lg w-full max-w-4xl mx-auto animate-fadeIn"
            >
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-3">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 16v-2m0-10v2m0 6v2m6-10h2m-16 0h2m14 0h2M12 20l4-4m0 0l4-4m-4 4H4m0 0l4 4m-4-4l4-4"></path>
                </svg>
                Tell Us Your Preferences
              </h2>

              <div className="mt-6 text-gray-500">
                <div className="space-y-6 mt-6">

                  {/* Dates */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Start Date
                      </label>
                      <DatePicker
                        selected={startDate}
                        onChange={(date) => setStartDate(date)}
                        placeholderText="Select start date"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        End Date
                      </label>
                      <DatePicker
                        selected={endDate}
                        onChange={(date) => {
                          setEndDate(date);

                          if (startDate && date) {
                            const diff = Math.ceil(
                              (date.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
                            );
                            setDuration(diff >= 0 ? diff + 1 : 0);
                          }
                        }}
                        placeholderText="Select end date"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Duration + Travelers */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Trip Duration
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={duration ? `${duration} days` : ""}
                        placeholder="Calculated automatically"
                        className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Number of Travelers
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={travelers}
                        onChange={(e) => setTravelers(Number(e.target.value))}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Interests */}
                  <div className="relative">
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Your Interests
                    </label>

                    <div
                      className="p-3 border border-gray-300 rounded-lg bg-white cursor-pointer min-h-[50px] flex flex-wrap gap-2"
                      onClick={() => setInterestsOpen(!interestsOpen)}
                    >
                      {selectedInterests.length === 0 ? (
                        <span className="text-gray-400">Select your interests...</span>
                      ) : (
                        selectedInterests.map((item) => (
                          <span
                            key={item}
                            className="px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-600"
                          >
                            {item}
                          </span>
                        ))
                      )}
                    </div>

                    {interestsOpen && (
                      <div className="absolute mt-2 p-4 w-full bg-white border rounded-lg shadow-md space-y-2 z-30">
                        {interestOptions.map((item) => (
                          <label key={item} className="flex items-center gap-2 text-sm">
                            <input
                              type="checkbox"
                              checked={selectedInterests.includes(item)}
                              onChange={() => {
                                if (selectedInterests.includes(item)) {
                                  setSelectedInterests(
                                    selectedInterests.filter((i) => i !== item)
                                  );
                                } else {
                                  setSelectedInterests([...selectedInterests, item]);
                                }
                              }}
                            />
                            {item}
                          </label>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Pace + Budget */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Preferred Pace
                      </label>
                      <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                        <option value="relaxed">Relaxed & Leisurely</option>
                        <option value="moderate">Moderate</option>
                        <option value="fast">Fast-Paced & Packed</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">
                        Budget Level
                      </label>
                      <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                        <option value="budget">Budget Traveler</option>
                        <option value="mid">Mid-Range</option>
                        <option value="luxury">Luxury Experience</option>
                      </select>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">
                      Special Requests
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g., wheelchair accessibility, kid-friendly activities..."
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    ></textarea>
                  </div>

                  {/* Submit */}
                  <button
                    onClick={() => {
                      setShowOutput(true);
                      console.log("Form Data:", {
                        startDate,
                        endDate,
                        duration,
                        travelers,
                        selectedInterests,
                      });
                    }}
                    className="w-full mt-4 bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
                  >
                    Generate My Itinerary
                  </button>

                </div>
              </div>
            </div>
          )}

          {/* ✅ OUTPUT — only when showOutput == true */}
          {showOutput && (
            <div
              id="itinerary-container"
              className="bg-white p-6 md:p-8 rounded-2xl shadow-lg w-full max-w-4xl mx-auto animate-fadeIn"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Your AI-Generated Itinerary
              </h2>

              <p className="text-gray-500 text-sm mb-6">
                (This is a placeholder. Real AI results will appear here later.)
              </p>

              <div className="space-y-4">
                <div className="p-4 bg-gray-100 rounded-xl">
                  <h3 className="font-bold text-gray-700">📅 Trip Summary</h3>
                  <p className="text-gray-600 mt-1">
                    {duration} days • {travelers} traveler(s)
                  </p>
                </div>

                <div className="p-4 bg-gray-100 rounded-xl">
                  <h3 className="font-bold text-gray-700">✅ Your Interests</h3>
                  <div className="flex gap-2 flex-wrap mt-2">
                    {selectedInterests.map((i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm"
                      >
                        {i}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-gray-100 rounded-xl">
                  <h3 className="font-bold text-gray-700">✨ Suggested Plan</h3>
                  <p className="text-gray-600 mt-1">
                    This area will show a fully AI-generated itinerary with timings,
                    activities, maps, local tips, and more.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}

