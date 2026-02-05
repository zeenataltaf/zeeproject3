"use client";

import React from "react";

const MusicZee: React.FC = () => {
  const songs = [
    {
      img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80",
      title: "Zee Rock Anthem",
      desc: "High-energy rock tracks curated by Zee.",
    },
    {
      img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
      title: "Zee Jazz Vibes",
      desc: "Smooth and soulful jazz melodies by Zee.",
    },
    {
      img: "https://images.unsplash.com/photo-1485579149621-3123dd979885?auto=format&fit=crop&w=600&q=80",
      title: "Zee EDM Party",
      desc: "Electronic beats to lift your mood instantly.",
    },
    {
      img: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=600&q=80",
      title: "Zee Classical Tunes",
      desc: "Peaceful classical music for focus and calm.",
    },
  ];

  const heroImg =
    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=80";

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-purple-700 text-white px-8 py-4 flex justify-between items-center shadow">
        <h1 className="text-2xl font-bold">Music Zee</h1>
      </header>

      {/* Hero Section */}
      <section className="relative w-full h-64 mt-6 mx-8 rounded-lg overflow-hidden">
        <img
          src={heroImg}
          alt="Music Zee Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-white text-center">
          <h2 className="text-4xl font-bold">Feel the Music with Zee</h2>
          <p className="mt-2 text-lg">
            Handpicked tracks for every mood and vibe.
          </p>
        </div>
      </section>

      {/* Songs Section */}
      <section className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {songs.map((song, i) => (
          <div
            key={i}
            className="bg-white shadow-lg rounded-lg overflow-hidden hover:scale-105 transition"
          >
            <img
              src={song.img}
              alt={song.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg">{song.title}</h3>
              <p className="text-gray-600 mt-2 text-sm">{song.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="bg-white text-center py-6 text-gray-500 text-sm mt-6 shadow-inner">
        © {new Date().getFullYear()} Music Zee
      </footer>
    </div>
  );
};

export default MusicZee;
