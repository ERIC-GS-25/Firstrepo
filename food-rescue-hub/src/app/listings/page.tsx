import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Listings() {
  const listings = await prisma.listing.findMany({
    where: { status: "AVAILABLE" },
    include: { author: { select: { name: true, email: true } } },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-6">Available Food Donations</h1>
      {listings.length === 0 ? (
        <p className="text-gray-500">No available food listings at the moment.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {listings.map((listing) => (
            <div key={listing.id} className="border p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold">{listing.title}</h2>
              <p className="text-gray-600 mt-2">{listing.description}</p>
              <div className="mt-4 text-sm text-gray-500">
                <p><strong>Quantity:</strong> {listing.quantity}</p>
                <p><strong>Location:</strong> {listing.location}</p>
                <p><strong>Donated by:</strong> {listing.author.name || listing.author.email}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
