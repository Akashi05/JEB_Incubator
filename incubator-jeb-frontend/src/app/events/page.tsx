"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface EventsArticleAPI {
  id: number;
  date: string;
  location: string;
  name: string;
  event_type: string;
  target_audience: string;
  description: string;
  image?: string;
  created_at: string;
  updated_at: string;
}

export default function EventsPage() {
  const [articles, setArticles] = useState<EventsArticleAPI[]>([]);
  const [filters, setFilters] = useState({
    event_type: "",
    target_audience: "",
    date: "",
  });

  useEffect(() => {
    fetch("http://127.0.0.1:8000/events/")
      .then((res) => res.json())
      .then((data) => setArticles(Array.isArray(data) ? data : data.results || []))
      .catch((err) => console.error("Erreur lors du fetch des events:", err));
  }, []);

  // Appliquer les filtres
  const filteredArticles = articles.filter((article) => {
    return (
      (filters.event_type ? article.event_type === filters.event_type : true) &&
      (filters.target_audience ? article.target_audience === filters.target_audience : true) &&
      (filters.date ? article.date.startsWith(filters.date) : true) // date au format "2025-09-10"
    );
  });

  return (
    <div>
      {/* Hero avec background */}
      <div
        className="relative h-64 md:h-80 lg:h-96 bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/events.jpeg')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <h1 className="relative z-10 text-5xl font-extrabold 
               bg-gradient-to-r from-[#F18585] via-[#C174F2] to-[#F18585]
               bg-clip-text text-transparent 
               hover:opacity-90 transition duration-300 shadow-md">
          Events
        </h1>
      </div>

      {/* Zone filtres */}
      <div className="container mx-auto px-4 mt-10">
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg flex flex-wrap gap-6 items-center justify-between">
          <select
            value={filters.event_type}
            onChange={(e) => setFilters({ ...filters, event_type: e.target.value })}
            className="px-4 py-2 rounded-lg bg-gray-800 text-white focus:ring-2 focus:ring-blue-400"
          >
            <option value="">all types</option>
            {[...new Set(articles.map((a) => a.event_type))].map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          <select
            value={filters.target_audience}
            onChange={(e) => setFilters({ ...filters, target_audience: e.target.value })}
            className="px-4 py-2 rounded-lg bg-gray-800 text-white focus:ring-2 focus:ring-blue-400"
          >
            <option value="">all audiences</option>
            {[...new Set(articles.map((a) => a.target_audience))].map((audience) => (
              <option key={audience} value={audience}>{audience}</option>
            ))}
          </select>

          <input
            type="date"
            value={filters.date}
            onChange={(e) => setFilters({ ...filters, date: e.target.value })}
            className="px-4 py-2 rounded-lg bg-gray-800 text-white focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={() => setFilters({ event_type: "", target_audience: "", date: "" })}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Liste des events */}
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => (
            <div
              key={article.id}
              className="bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl"
            >
              {article.image && (
                <img
                  src={article.image}
                  alt={article.name}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-6">
                <span className="text-blue-400 text-sm font-semibold uppercase tracking-wide">
                  {article.event_type}
                </span>
                <h2 className="text-2xl font-bold text-white mt-2 mb-3 leading-tight">
                  <Link
                    href={`/events/${article.id}`}
                    className="hover:text-blue-300 transition-colors duration-200"
                  >
                    {article.name}
                  </Link>
                </h2>
                <p className="text-gray-400 mb-4 text-base">
                  {article.description.substring(0, 120)}...
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{article.date}</span>
                  <Link
                    href={`/events/${article.id}`}
                    className="text-blue-400 hover:text-blue-300 font-medium"
                  >
                    Read more →
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-400 col-span-full text-center">Nothing find.</p>
        )}
      </div>
    </div>
  );
}
