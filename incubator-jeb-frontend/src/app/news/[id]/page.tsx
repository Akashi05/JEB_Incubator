"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface NewsArticleDetail {
  id: number;
  title: string;
  category: string;
  news_date: string;
  detail: {
    description: string;
  };
  images?: { id: number; image: string }[];
}

export default function NewsDetailPage() {
  const { id } = useParams();
  const [article, setArticle] = useState<NewsArticleDetail | null>(null);

  useEffect(() => {
    if (!id) return;

    fetch(`http://127.0.0.1:8000/news/news/${id}/`)
      .then((res) => res.json())
      .then((data) => setArticle(data))
      .catch((err) => console.error("Erreur fetch article:", err));
  }, [id]);

  if (!article) return <p className="text-center py-12">Chargement...</p>;

  const imageUrl =
    article.images && article.images.length > 0 ? article.images[0].image : null;

  return (
    <div className="relative min-h-screen">
      {/* Image en background */}
      {imageUrl && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${imageUrl})` }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
      )}

      <div className="relative z-10 container mx-auto px-4 py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-white mb-6">
          {article.title}
        </h1>
        <div className="bg-gray-900/80 backdrop-blur-md p-8 rounded-xl shadow-lg prose prose-invert max-w-3xl mx-auto">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {article.detail.description}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
