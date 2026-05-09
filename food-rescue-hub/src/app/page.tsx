export default function Home() {
  return (
    <div className="max-w-4xl mx-auto text-center mt-20">
      <h1 className="text-5xl font-bold text-gray-800 mb-6">Reduce Waste. Feed Communities.</h1>
      <p className="text-xl text-gray-600 mb-8">
        Connect local businesses with surplus food to food banks, volunteers, and individuals in need.
      </p>
      <div className="flex justify-center space-x-4">
        <a href="/listings" className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition">
          View Food Listings
        </a>
        <a href="/register" className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition">
          Join as Organization
        </a>
      </div>
    </div>
  );
}
