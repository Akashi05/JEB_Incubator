
"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

interface EventsImage {
  id: number;
  image: string;
  uploaded_at: string;
}

interface EventDetail {
  id: number;
  name: string;
  date: string;
  location: string;
  event_type: string;
  target_audience: string;
  description: string;
  image?: string;
  images?: EventsImage[];
  created_at: string;
  updated_at: string;
}

export default function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<EventDetail | null>(null);

  useEffect(() => {
    if (!id) return;

    fetch(`http://127.0.0.1:8000/events/${id}/`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => setEvent(data))
      .catch((err) => console.error("Erreur lors du fetch de l’événement:", err));
  }, [id]);

  if (!event) {
    return <div className="text-center text-white py-20">Chargement...</div>;
  }

  // ✅ Choix de l’image principale
  const backgroundImage =
    event.image || (event.images && event.images.length > 0 ? event.images[0].image : "/default.jpg");

  return (
    <div
      className="relative min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Overlay sombre */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Contenu */}
      <div className="relative z-10 max-w-3xl text-center px-6">
        <h1 className="text-5xl font-extrabold text-white mb-6">{event.name}</h1>
        <div className="bg-black/50 rounded-xl p-6 text-gray-200 shadow-lg">
          <p className="text-lg leading-relaxed whitespace-pre-line">{event.description}</p>
          <div className="mt-4 text-sm text-gray-400">
            <span>{event.event_type}</span> • <span>{event.date}</span> • <span>{event.location}</span>
          </div>
        </div>

        {/* Bouton retour */}
        <div className="mt-6">
          <Link
            href="/events"
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-400 transition"
          >
            ← Back to Events page
          </Link>
        </div>
      </div>
    </div>
  );
}

