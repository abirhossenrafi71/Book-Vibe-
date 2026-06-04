import React from "react";
import { Link } from "react-router";

export default function ErrorPage() {
  return (
    
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        {/* Error Code */}
        <h1 className="text-8xl md:text-9xl font-extrabold text-green-400">
          404
        </h1>

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold mt-4">
          Oops! Page Not Found
        </h2>

        {/* Description */}
        <p className="text-base-content/70 mt-4 text-lg">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Link to="/">
            <button className="btn bg-green-400 text-white px-8">
              Go Home
            </button>
          </Link>

          <button
            onClick={() => window.history.back()}
            className="btn btn-outline"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}