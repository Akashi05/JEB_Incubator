// src/app/projects/page.tsx
import { Twitter, Linkedin } from "lucide-react";


//"use client"; // Décommenter si tu as besoin d'interactivité ou de chargement de données côté client
import Link from 'next/link';

// Exemple de données de projets

const projects = [
  {
    id: 'proj1',
    name: 'EcoHarvest AI',
    description: 'Une plateforme d\'agriculture intelligente utilisant l\'IA pour optimiser les récoltes et réduire la consommation d\'eau.',
    founders: ['Alice Dupont', 'Bob Martin'],
    status: 'En cours',
    needs: 'Financement (Série A), Développeurs Machine Learning',
    website: 'https://ecoharvest.com',
    social: { twitter: '#', linkedin: '#' },
    image: '/project-ecoharvest.png', // Assure-toi d'avoir une image
  },
  {
    id: 'proj2',
    name: 'HealthConnect 360',
    description: 'Application mobile de télémédecine sécurisée pour faciliter l\'accès aux soins de santé en zones rurales.',
    founders: ['Carla Gomez'],
    status: 'Phase de test Bêta',
    needs: 'Partenariats avec cliniques, Spécialistes UX/UI',
    website: 'https://healthconnect360.com',
    social: { twitter: '#', linkedin: '#' },
    image: '/project-healthconnect.png',
  },
  {
    id: 'proj3',
    name: 'EduGamify',
    description: 'Outil éducatif gamifié pour l\'apprentissage des mathématiques pour les enfants de 8 à 12 ans.',
    founders: ['David Lee', 'Emma Chen'],
    status: 'Lancement imminent',
    needs: 'Marketing, Partenariats avec écoles',
    website: 'https://edugamify.com',
    social: { twitter: '#', linkedin: '#' },
    image: '/project-edugamify.jpeg',
  },
];

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-5xl font-extrabold text-center mb-12">Nos Projets Innovants</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            {project.image && (
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-6">
              <h2 className="text-2xl font-bold text-white mb-2 leading-tight">{project.name}</h2>
              <p className="text-gray-400 text-base mb-4">{project.description}</p>

              <div className="mb-4">
                <p className="text-sm text-gray-500">
                  <span className="font-semibold text-white">Fondateurs:</span> {project.founders.join(', ')}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  <span className="font-semibold text-white">Statut:</span> {project.status}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  <span className="font-semibold text-white">Besoins:</span> {project.needs}
                </p>
              </div>

              <div className="flex justify-between items-center mt-4">
                {project.website && (
                  <Link href={project.website} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 font-medium text-sm">
                    Site Web &rarr;
                  </Link>
                )}
                <div className="flex space-x-3">
                  {project.social.twitter && (
                    <a
                      href={project.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white"
                    >
                      <span className="sr-only">Twitter</span>
                      <Twitter className="w-5 h-5" /> {/* Icône Lucide */}
                    </a>
                  )}
                  {project.social.linkedin && (
                    <a
                      href={project.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white"
                    >
                      <span className="sr-only">LinkedIn</span>
                      <Linkedin className="w-5 h-5" /> {/* Icône Lucide */}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}