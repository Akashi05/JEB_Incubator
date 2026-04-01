// components/Footer.tsx
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10"> {/* Couleur de fond et texte général */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-8 md:space-y-0 md:space-x-8">
          
          {/* Section 1: Logo et Description */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left md:w-1/4">
            <Link href="/" className="mb-4 flex items-center">
              <Image
                src="/logo.png" // Assure-toi que le chemin de ton logo est correct
                alt="Logo JEB"
                width={70}
                height={70}
                className="mr-2 rounded-lg"
              />
              <span className="text-white text-3xl font-bold">JEB</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Your platform for news, innovative projects and the world of startups.
            </p>
          </div>

          {/* Section 2: Liens de Navigation */}
          <div className="md:w-1/4">
            <h3 className="text-xl font-semibold text-white mb-4 text-center md:text-left">Navigation</h3>
            <ul className="space-y-2 text-center md:text-left">
              <li><Link href="/homepage" className="hover:text-white transition-colors duration-200">Home</Link></li>
              <li><Link href="/news" className="hover:text-white transition-colors duration-200">News</Link></li>
              <li><Link href="/startup" className="hover:text-white transition-colors duration-200">Startups</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors duration-200">About</Link></li>
              <li><Link href="/contacts" className="hover:text-white transition-colors duration-200">Contacts</Link></li>
            </ul>
          </div>

          {/* Section 3: Services / Ressources */}
          <div className="md:w-1/4">
            <h3 className="text-xl font-semibold text-white mb-4 text-center md:text-left">Ressources</h3>
            <ul className="space-y-2 text-center md:text-left">
              <li><Link href="/terms" className="hover:text-white transition-colors duration-200">Terms</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors duration-200">Privacy Policy</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors duration-200">FAQ</Link></li>
            </ul>
          </div>

        </div>

        {/* Ligne de séparation */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} JEB Incubator. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}