"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const timer = setTimeout(() => {
      if (Math.random() > 0.5) {
        /// Trigger Error.js
        setError(new Error("Client Component failed."));
      } else {
        setData("Data Fetched Successfully!");
      }
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Show loading while fetching
  if (loading)
    return (
      <div style={{ padding: "20px", color: "grey" }}>
        <h3>Client Component is loading...</h3>
      </div>
    );

  // Throw Error to trigger error.js
  if (error) throw error;

  // "Show Fetched data"
  return (
    <div style={{ padding: "20px" }}>
      <h2>{data}</h2>
      <p>Click try again in Error page to retry</p>
    </div>
  );
}
