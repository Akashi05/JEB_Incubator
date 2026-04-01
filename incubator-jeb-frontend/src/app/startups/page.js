"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

const Startups = () => {
  const [startups, setStartups] = useState([]);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const fetchStartups = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/startups/");
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Failed to fetch startups: ${response.status} - ${errorText}`);
        }
        const data = await response.json();
        setStartups(data);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchStartups();
  }, []);
  if (error) return <p className="text-red-500 text-center mt-8">Error: {error}</p>;
  if (!startups.length) return <p className="text-center mt-8 text-gray-600">Loading...</p>;
  return (
  <div className="max-w-6xl mx-auto px-4 py-12">
    <h1 className="text-4xl font-extrabold mb-10 text-center text-gray-900">Our Startups</h1>
    <div className="mb-6 flex justify-start">
      <select onChange={(e) => setFilter(e.target.value)} className="p-2 border border-gray-300 rounded-md bg-white text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
        <option value="">All Sectors</option>
        <option value="DeepTech">DeepTech</option>
        <option value="FinTech">FinTech</option>
        <option value="SaaS">SaaS</option>
        <option value="Logistics">Logistics</option>
        <option value="Sustainability">Sustainability</option>
        <option value="HealthTech">HealthTech</option>
        <option value="EdTech">EdTech</option>
      </select>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {startups
        .filter((startup) => !filter || startup.sector === filter)
        .map((startup) => (
          <div
            key={startup.id}
            className="bg-white shadow-xl rounded-lg p-6 border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 relative"
          >
            <Link href={`/startup/${startup.id}`} passHref>
              <span className="cursor-pointer">
                <h2 className="text-2xl font-bold mb-3 text-indigo-700 hover:text-indigo-900 transition-colors duration-200">
                  {startup.name}
                </h2>
              </span>
            </Link>
            <p className="text-gray-700 mb-3 text-base line-clamp-3">{startup.detail.description}</p>
            <div className="border-t border-gray-200 pt-4 mt-4">
              <p className="mt-2 text-sm text-gray-600 mb-2">
                <span className="font-semibold">Founders:</span> {startup.detail?.founders?.map((founder) => founder.name).join(", ") || 'N/A'}
              </p>
              <p className="mt-1 text-sm text-gray-600 mb-2">
                <span className="font-semibold">Sector:</span> {startup.sector}
              </p>
              <p className="mt-1 text-sm text-gray-600">
                <span className="font-semibold">Maturity:</span> {startup.maturity}
              </p>
            </div>
          </div>
        ))}
    </div>
  </div>
  );
};

export default Startups;