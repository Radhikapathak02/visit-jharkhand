"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

// ✅ Load Map safely (client-side only)
const MapComponent = dynamic(() => import("./MapComponent"), {
  ssr: false,
});

export default function PlacesToGo() {
  const divisions = [
    { id: "palamu", name: "Palamu" },
    { id: "north-chotanagpur", name: "North Chotanagpur" },
    { id: "south-chotanagpur", name: "South Chotanagpur" },
    { id: "kolhan", name: "Kolhan" },
    { id: "santhal-pargana", name: "Santhal Pargana" },
  ];

  const [activeDivision, setActiveDivision] = useState("palamu");

  // ✅ Division Data with coordinates for map
  const divisionData: Record<
  string,
  {
    name: string;
    description: string;
    coords: [number, number];
    images: { url: string; caption: string }[];
    spots: { 
      name: string; 
      coords: [number, number]; 
      image: string; 
    }[];
  }
> = {
  palamu: {
    name: "Palamu Division",
    description:
      "Palamu is known for Betla National Park, dense forests, and rich wildlife.",
    coords: [24.08, 84.07],
    images: [
      { url: "https://www.jharkhandtourism.gov.in/Application/uploadDocuments/bannerImage/20191226_212526_418.jpg", caption: "Betla National Park" },
      { url: "https://www.jharkhandlab.com/wp-content/uploads/2021/07/palamu-fort.jpg", caption: "Palamu Fort" },
      { url: "https://i.ytimg.com/vi/kbX_RP2FJSk/maxresdefault.jpg", caption: "Barwadih Jungle Trails" }
    ],

    // ✅ TOURISM SPOTS
    spots: [
      {
        name: "Betla National Park",
        coords: [24.10, 84.16],
        image: "https://www.jharkhandtourism.gov.in/Application/uploadDocuments/bannerImage/20191226_212526_418.jpg"
      },
      {
        name: "Palamu Fort",
        coords: [24.02, 84.12],
        image: "https://www.jharkhandlab.com/wp-content/uploads/2021/07/palamu-fort.jpg"
      }
    ]
  },

  "north-chotanagpur": {
    name: "North Chotanagpur Division",
    description:
      "This region is home to waterfalls and vibrant tribal culture.",
    coords: [23.99, 85.36],
    images: [
      { url: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Sita_Falls_%28Jharkhand%29.jpg", caption: "Sita Falls" },
      { url: "https://i.ytimg.com/vi/S_0uohWmN2A/maxresdefault.jpg", caption: "Canary Hill" },
      { url: "https://images.news18.com/telugu/uploads/2023/07/KDME5772-2023-07-9T195928.060.jpg", caption: "Rajrappa Temple" }
    ],

    spots: [
      {
        name: "Sita Falls",
        coords: [23.89, 85.34],
        image: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Sita_Falls_%28Jharkhand%29.jpg"
      },
      {
        name: "Canary Hill",
        coords: [23.97, 85.36],
        image: "https://i.ytimg.com/vi/S_0uohWmN2A/maxresdefault.jpg"
      }
    ]
  },

  "south-chotanagpur": {
    name: "South Chotanagpur Division",
    description:
      "Known for Ranchi, waterfalls, valleys, and cultural heritage.",
    coords: [23.36, 85.33],
    images: [
      { url: "https://i.ytimg.com/vi/SgGhfIyE_4A/maxresdefault.jpg", caption: "Dassam Falls" },
      { url: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Ranchi_Patratu_Valley.jpg", caption: "Patratu Valley" },
      { url: "https://www.jharkhandlab.com/wp-content/uploads/2021/09/jagannathpur-temple.jpg", caption: "Jagannath Temple" }
    ],

    spots: [
      {
        name: "Dassam Falls",
        coords: [23.26, 85.29],
        image: "https://i.ytimg.com/vi/SgGhfIyE_4A/maxresdefault.jpg"
      },
      {
        name: "Patratu Valley",
        coords: [23.68, 85.27],
        image: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Ranchi_Patratu_Valley.jpg"
      }
    ]
  },

  kolhan: {
    name: "Kolhan Division",
    description:
      "Known for Dimna Lake, Dalma Sanctuary, and beautiful valleys.",
    coords: [22.80, 86.20],
    images: [
      { url: "https://i.ytimg.com/vi/npiKFFitvol/maxresdefault.jpg", caption: "Dimna Lake" },
      { url: "https://www.inditales.com/wp-content/uploads/2021/02/dalma-wildlife-sanctuary-entrance-1.jpg", caption: "Dalma Wildlife Sanctuary" },
      { url: "https://static.toiimg.com/photo/76489347.cms", caption: "Jubilee Park" }
    ],

    spots: [
      {
        name: "Dimna Lake",
        coords: [22.83, 86.26],
        image: "https://i.ytimg.com/vi/npiKFFitvol/maxresdefault.jpg"
      },
      {
        name: "Dalma Wildlife Sanctuary",
        coords: [22.78, 86.16],
        image: "https://www.inditales.com/wp-content/uploads/2021/02/dalma-wildlife-sanctuary-entrance-1.jpg"
      }
    ]
  },

  "santhal-pargana": {
    name: "Santhal Pargana Division",
    description:
      "Famous for Baidyanath Dham and Parasnath Hills.",
    coords: [24.48, 86.70],
    images: [
      { url: "https://i.ytimg.com/vi/F6UVxZ4Cwgc/maxresdefault.jpg", caption: "Baidyanath Temple" },
      { url: "https://i.ytimg.com/vi/YF-tY2QUHhc/maxresdefault.jpg", caption: "Parasnath Hills" },
      { url: "https://upload.wikimedia.org/wikipedia/commons/9/99/Naulakha_Temple_Deoghar.jpg", caption: "Naulakha Temple" }
    ],

    spots: [
      {
        name: "Baidyanath Temple",
        coords: [24.49, 86.70],
        image: "https://i.ytimg.com/vi/F6UVxZ4Cwgc/maxresdefault.jpg"
      },
      {
        name: "Parasnath Hills",
        coords: [23.95, 86.14],
        image: "https://i.ytimg.com/vi/YF-tY2QUHhc/maxresdefault.jpg"
      }
    ]
  }
};

  return (
    <section id="places2go" className="py-16 bg-gray-50 text-gray-900">
      <div className="container mx-auto px-4">

        <h1 className="text-3xl md:text-4xl font-bold mb-8">
          Destination by Division
        </h1>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3 mb-10">
          {divisions.map((div) => (
            <button
              key={div.id}
              onClick={() => setActiveDivision(div.id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold border ${
                activeDivision === div.id
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
              }`}
            >
              {div.name}
            </button>
          ))}
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* ✅ REAL MAP */}
          <div className="h-80 rounded-xl overflow-hidden">
       <MapComponent
  center={divisionData[activeDivision].coords}
  zoom={9}
  label={divisionData[activeDivision].name}
  spots={divisionData[activeDivision].spots}
/>


          </div>

          {/* ✅ Info Panel */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-2xl font-bold mb-3">
              {divisionData[activeDivision].name}
            </h2>

            <p className="text-gray-600 mb-4">
              {divisionData[activeDivision].description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {divisionData[activeDivision].images.map((img, index) => (
                <div key={index} className="rounded-xl overflow-hidden shadow">
                  <img
                    src={img.url}
                    alt={img.caption}
                    className="h-32 w-full object-cover"
                  />
                  <p className="text-sm text-gray-600 mt-1">{img.caption}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
