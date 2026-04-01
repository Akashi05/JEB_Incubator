"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { useAuth } from "@/hooks/useAuth"

interface SearchResult {
  id: number
  title: string
  type: "news" | "event"
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, logout } = useAuth()

  // search states
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [allData, setAllData] = useState<SearchResult[]>([])

  // fetch all news + events
  useEffect(() => {
    async function fetchData() {
      try {
        const [newsRes, eventsRes] = await Promise.all([
          fetch("http://127.0.0.1:8000/news/news/").then((r) => r.json()),
          fetch("http://127.0.0.1:8000/events/events/").then((r) => r.json()),
        ])

        const news = (Array.isArray(newsRes) ? newsRes : newsRes.results || []).map(
          (n: any) => ({ id: n.id, title: n.title, type: "news" as const })
        )

        const events = (Array.isArray(eventsRes) ? eventsRes : eventsRes.results || []).map(
          (e: any) => ({ id: e.id, title: e.title, type: "event" as const })
        )

        setAllData([...news, ...events])
      } catch (err) {
        console.error("Erreur lors du fetch:", err)
      }
    }
    fetchData()
  }, [])

  // filter results
  useEffect(() => {
    if (query.trim() === "") {
      setResults([])
      return
    }
    const filtered = allData.filter((item) =>
      item.title.toLowerCase().includes(query.toLowerCase())
    )
    setResults(filtered)
  }, [query, allData])

  return (
    <header className="w-full border-b border-gray-200 bg-transparent backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-x-4">
        
        {/* Logo + Nom */}
        <Link href="/" className="flex items-center text-2xl font-bold tracking-tight shrink-0"> 
          <Image
            src="/logo.png"
            alt="Logo"
            width={60}
            height={60}
            className="mr-2 rounded-lg" 
          />
          <span className="text-white hover:text-gray-300 font-montserrat transition-transform duration-200 hover:scale-110">
            JEB Incubator
          </span>
        </Link>

        {/* Bouton menu mobile */}
        <button
          className="md:hidden text-white text-3xl focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          &#9776;
        </button>

        {/* Navigation desktop */}
        <nav className="hidden md:flex flex-grow justify-center space-x-8 text-lg font-medium">
          <Link href="/homepage" className="text-white hover:text-gray-300 font-montserrat transition-transform duration-200 hover:scale-110">Home</Link>
          <Link href="/news" className="text-white hover:text-gray-300 font-montserrat transition-transform duration-200 hover:scale-110">News</Link>
          <Link href="/events" className="text-white hover:text-gray-300 font-montserrat transition-transform duration-200 hover:scale-110">Events</Link>
          <Link href="/startups" className="text-white hover:text-gray-300 font-montserrat transition-transform duration-200 hover:scale-110">Startups</Link>
        </nav>

        {/* Barre de recherche desktop avancée */}
        <div className="hidden md:block flex-grow max-w-sm mr-4 relative">
          <input
            type="text"
            placeholder="Search news or events..."
            className="w-full px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {results.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-gray-800 rounded-xl shadow-lg overflow-hidden z-50">
              {results.map((item) => (
                <Link
                  key={`${item.type}-${item.id}`}
                  href={`/${item.type}/${item.id}`}
                  className="block px-4 py-2 text-white hover:bg-gray-700"
                >
                  <span className="font-medium">{item.title}</span>
                  <span className="ml-2 text-sm text-gray-400">({item.type})</span>
                </Link>
              ))}
            </div>
          )}
          {query && results.length === 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-gray-800 text-gray-400 text-center p-3 rounded-xl shadow">
              No results found
            </div>
          )}
        </div>

        {/* Auth Desktop */}
        <div className="hidden md:flex items-center space-x-4 text-lg font-medium shrink-0">
          {user ? (
            <div className="flex items-center space-x-4">
              <span className="text-white">{user.name || user.email}</span>
              {user.role === "" && (
                <Link href="http://127.0.0.1:8000/admin/" className="w-full text-center py-2 flex items-center justify-center text-yellow-400 hover:text-yellow-300" onClick={() => setIsMenuOpen(false)}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                  </svg>
                  <span className="sr-only">Admin Profile</span>
                </Link>
              )}
              <button
                onClick={logout}
                aria-label="Logout"
                className="px-4 py-2 rounded-lg font-medium text-white bg-red-500 hover:bg-red-600 transition duration-200"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link href="/login" className="text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors duration-200">
                Login
              </Link>
              <Link 
                href="/signup" 
                className="px-4 py-2 rounded-lg font-medium text-white 
                           bg-gradient-to-r from-[#EED5FB] via-[#CB90F1] to-[#C174F2] 
                           hover:opacity-90 transition duration-300 shadow-md"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Menu mobile (inchangé pour l'instant, tu peux aussi ajouter la recherche avancée ici si tu veux) */}
      <div
        className={`md:hidden bg-black/70 backdrop-blur-md text-white ${isMenuOpen ? "block" : "hidden"} pb-4 border-t border-gray-700`} 
      >
        <nav className="flex flex-col items-center space-y-4 pt-4 px-4">
          <Link href="/homepage" className="w-full text-center py-2 hover:bg-gray-800 rounded-md transition-colors duration-200" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link href="/news" className="w-full text-center py-2 hover:bg-gray-800 rounded-md transition-colors duration-200" onClick={() => setIsMenuOpen(false)}>News</Link>
          <Link href="/projects" className="w-full text-center py-2 hover:bg-gray-800 rounded-md transition-colors duration-200" onClick={() => setIsMenuOpen(false)}>Projects</Link>
          <Link href="/events" className="w-full text-center py-2 hover:bg-gray-800 rounded-md transition-colors duration-200" onClick={() => setIsMenuOpen(false)}>Events</Link>
          <Link href="/startups" className="w-full text-center py-2 hover:bg-gray-800 rounded-md transition-colors duration-200" onClick={() => setIsMenuOpen(false)}>Startups</Link>
        </nav>
      </div>
    </header>
  )
}
