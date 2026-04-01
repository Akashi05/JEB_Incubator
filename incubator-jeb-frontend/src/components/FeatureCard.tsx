import React from "react";
import Image from "next/image";

interface FeatureCardInterface {
  title: string;
  description: string;
  image: string;
  className?: string;
}

export const FeatureCard: React.FC<FeatureCardInterface> = ({
  title,
  description,
  image,
  className,
}) => {
  return (
    <div
      className={`bg-white border border-gray-200 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow ${className || ""}`}
    >
      <div className="flex justify-center mb-4">
        <Image
          src={image}
          alt={title}
          width={200}
          height={200}
          className="object-cover rounded-md"
        />
      </div>
      <h4 className="text-lg font-semibold text-gray-800 mb-2">{title}</h4>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
};