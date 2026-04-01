"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface NewsImage {
  id: number;
  image: string;
  uploaded_at: string;
}

interface NewsArticleAPI {
  id: number;
  external_id: number;
  news_date: string;
  location: string;
  title: string;
  category: string;
  startup_id: number;
  detail: {
    description: string;
  };
  image?: string;
  images?: NewsImage[];
  created_at: string;
  updated_at: string;
}

export default function NewsPage() {
  const [articles, setArticles] = useState<NewsArticleAPI[]>([]);
  const [filters, setFilters] = useState({
    category: "",
    sector: "",
    date: "",
  });

  useEffect(() => {
    fetch("http://127.0.0.1:8000/news/news/")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const items = Array.isArray(data) ? data : data.results || [];
        setArticles(items);
      })
      .catch((err) =>
        console.error("Erreur lors du fetch des actualités:", err)
      );
  }, []);

  // appliquer les filtres
  const filteredArticles = articles.filter((a) => {
    return (
      (filters.category ? a.category === filters.category : true) &&
      (filters.sector
        ? a.detail.description
            .toLowerCase()
            .includes(filters.sector.toLowerCase())
        : true) &&
      (filters.date ? a.news_date.startsWith(filters.date) : true)
    );
  });

  const getSummary = (description: string, maxLength: number = 150): string => {
    const cleanText = description
      .replace(/#+\s/g, "")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/\[([^\]]+)\]\([^\)]+\)/g, "$1")
      .replace(/\n/g, " ")
      .trim();

    return cleanText.length <= maxLength
      ? cleanText
      : cleanText.substring(0, cleanText.lastIndexOf(" ", maxLength)) + "...";
  };

  return (
    <div>
      {/* Hero Banner */}
      <div
        className="relative h-64 md:h-80 lg:h-96 bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/news-funding.png')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <h1
          className="relative z-10 text-5xl font-extrabold 
                     bg-gradient-to-r from-[#F18585] via-[#C174F2] to-[#F18585]
                     bg-clip-text text-transparent 
                     hover:opacity-90 transition duration-300 shadow-md"
        >
          Latest News
        </h1>
      </div>

      {/* Zone filtres */}
      <div className="container mx-auto px-4 mt-10">
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg flex flex-wrap gap-6 items-center justify-between">
          <select
            value={filters.category}
            onChange={(e) =>
              setFilters({ ...filters, category: e.target.value })
            }
            className="px-4 py-2 rounded-lg bg-gray-800 text-white focus:ring-2 focus:ring-blue-400"
          >
            <option value="">All categories</option>
            {[...new Set(articles.map((a) => a.category))].map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={filters.sector}
            onChange={(e) =>
              setFilters({ ...filters, sector: e.target.value })
            }
            className="px-4 py-2 rounded-lg bg-gray-800 text-white focus:ring-2 focus:ring-blue-400"
          >
            <option value="">All sectors</option>
            <option value="AI">AI</option>
            <option value="FinTech">FinTech</option>
            <option value="HealthTech">HealthTech</option>
          </select>

          <input
            type="date"
            value={filters.date}
            onChange={(e) =>
              setFilters({ ...filters, date: e.target.value })
            }
            className="px-4 py-2 rounded-lg bg-gray-800 text-white focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={() => setFilters({ category: "", sector: "", date: "" })}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Liste des articles */}
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => {
            const imageUrl =
              article.image ||
              (article.images && article.images.length > 0
                ? article.images[0].image
                : null);

            return (
              <div
                key={article.id}
                className="bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl"
              >
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <span className="text-blue-400 text-sm font-semibold uppercase tracking-wide">
                    {article.category}
                  </span>
                  <h2 className="text-2xl font-bold text-white mt-2 mb-3 leading-tight">
                    <Link
                      href={`/news/${article.id}`}
                      className="hover:text-blue-300 transition-colors duration-200"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-gray-400 mb-4 text-base">
                    {getSummary(article.detail.description)}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{article.news_date}</span>
                    <Link
                      href={`/news/${article.id}`}
                      className="text-blue-400 hover:text-blue-300 font-medium"
                    >
                      Read more →
                    </Link>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-gray-400 col-span-full text-center">
            Nothing fing.
          </p>
        )}
      </div>
    </div>
  );
}
