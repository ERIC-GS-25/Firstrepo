"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function Dashboard() {
  const { status } = useSession();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();

  if (status === "loading") {
    return <div className="max-w-xl mx-auto mt-10 text-center">Loading...</div>;
  }

  if (status === "unauthenticated") {
    return (
      <div className="max-w-xl mx-auto mt-10 text-center">
        <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
        <p className="mb-4">You must be logged in to post food donations.</p>
        <button onClick={() => router.push("/login")} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Go to Login</button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const res = await fetch("/api/listings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, quantity, location })
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Failed to create listing");
    } else {
      setSuccess("Listing created successfully!");
      setTitle("");
      setDescription("");
      setQuantity("");
      setLocation("");
      router.refresh();
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-6">Post Food Donation</h1>
      {error && <div className="bg-red-100 text-red-700 p-3 mb-4 rounded">{error}</div>}
      {success && <div className="bg-green-100 text-green-700 p-3 mb-4 rounded">{success}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input required type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full border p-2 rounded" placeholder="e.g., 50 Loaves of Bread" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea required value={description} onChange={e => setDescription(e.target.value)} className="w-full border p-2 rounded" placeholder="Freshly baked bread from today's batch." />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Quantity</label>
          <input required type="text" value={quantity} onChange={e => setQuantity(e.target.value)} className="w-full border p-2 rounded" placeholder="e.g., 50 items, 20 lbs" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Pickup Location</label>
          <input required type="text" value={location} onChange={e => setLocation(e.target.value)} className="w-full border p-2 rounded" placeholder="123 Main St" />
        </div>
        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
          Post Listing
        </button>
      </form>
    </div>
  );
}
