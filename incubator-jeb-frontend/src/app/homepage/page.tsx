import React from "react";
import { Inter } from "next/font/google";
import Link from "next/link";
import Head from "next/head";
import Image from "next/image";
import "../globals.css";
import { FeatureCard } from "@/components/FeatureCard";

const inter = Inter({ subsets: ["latin"] });

const Homepage = () => {
  return (
    <main className={inter.className}>
      <Head>
        <title>JEB Incubator</title>
      </Head>
      <section className="bg-gray-100 py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-[#EED5FB] via-[#CB90F1] to-[#F8CACF] py-3">
            Turning Ideas Into Successful Ventures            

          </h1>
          <h2 className="text-lg md:text-xl pb-3 text-gray-600">
            JEB Incubator provides resources, mentorship, and funding to help
            startups thrive.
          </h2>
          <Link href="/login" className="bg-[#F18585] text-white font-semibold py-2 px-6 rounded-lg hover:bg-[#F49C9C]">
              Learn more
          </Link>
        </div>
      </section>
      <section className="py-12 text-center">
        <h3 className="text-xl md:text-2xl pb-6 font-semibold">Our Startups</h3>
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            className="w-full"
            title="SmartFarm"
            description="Mental health support through personalized digital programs."
            image="/images/Ecotech.png"
          />
          <FeatureCard
            className="w-full"
            title="CodeNest"
            description="Talent acquisition platform focused on diversity and inclusion."
            image="/images/Financeai.png"
          />
          <FeatureCard
            className="w-full"
            title="CityPulse"
            description="App integrating public transport and micro-mobility options."
            image="/images/HealthSync.png"
          />
        </div>
        <Link 
            href="/startups" 
            className="flex justify-center items-center mx-auto bg-black text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-600 w-full sm:w-auto max-w-xs mt-4"
          >
            See more Startups
        </Link>
      </section>
    </main>
  );
};

export default Homepage;