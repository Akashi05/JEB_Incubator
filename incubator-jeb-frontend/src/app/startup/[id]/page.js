"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation"; // Correct hook for Next.js 13+ app directory
import Link from "next/link";

const StartupDetails = () => {
  const params = useParams(); 
  const router = useRouter(); 
  const startupId = params.id; 

  const [startup, setStartup] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStartupDetails = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/startups/");
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Failed to fetch startups: ${response.status} - ${errorText}`);
        }
        const data = await response.json();
        const foundStartup = data.find((s) => String(s.id) === String(startupId));

        if (foundStartup) {
          setStartup(foundStartup);
        } else {
          setError("Startup not found.");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    if (startupId) {
      fetchStartupDetails();
    }
  }, [startupId]);

  if (loading) return <p className="text-center mt-12 text-lg text-gray-700">Loading startup details...</p>;
  if (error) return <p className="text-red-600 text-center mt-12 text-lg">Error: {error}</p>;
  if (!startup) return <p className="text-center mt-12 text-lg text-gray-700">Startup not found.</p>;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg p-8 sm:p-10 border border-gray-100">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900">{startup.name}</h1>
          <Link href="/startups" passHref>
            <span className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200">
              Back to Startups
            </span>
          </Link>
        </div>
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">{startup.detail.description}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 mb-8 border-t border-b border-gray-200 py-6">
          <DetailItem label="Legal Status" value={startup.legal_status} />
          <DetailItem label="Sector" value={startup.sector} />
          <DetailItem label="Maturity" value={startup.maturity} />
          <DetailItem label="Project Status" value={startup.detail.project_status} />
          <DetailItem label="Needs" value={startup.detail.needs} />
          <DetailItem label="Address" value={startup.address} />
          <DetailItem label="Email" value={startup.email} />
          <DetailItem label="Phone" value={startup.phone} />
          <DetailItem label="Website" value={startup.detail.website_url} isLink />
          <DetailItem label="LinkedIn" value={startup.detail.social_media_url} isLink />
        </div>
        {startup.detail?.founders && startup.detail.founders.length > 0 && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Founders</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              {startup.detail.founders.map((founder) => (
                <li key={founder.id} className="text-lg">
                  {founder.name}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-8 text-sm text-gray-500 border-t border-gray-100 pt-4">
          <p>Created: {new Date(startup.created_at).toLocaleDateString()}</p>
          <p>Last Updated: {new Date(startup.updated_at).toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
};


const DetailItem = ({ label, value, isLink = false }) => {
  if (!value) return null; 

  return (
    <div>
      <p className="text-sm font-medium text-gray-500">{label}</p>
      {isLink ? (
        <a
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-600 hover:text-indigo-800 text-lg font-semibold break-all"
        >
          {value}
        </a>
      ) : (
        <p className="mt-1 text-lg text-gray-900 break-words">{value}</p>
      )}
    </div>
  );
};

export default StartupDetails;