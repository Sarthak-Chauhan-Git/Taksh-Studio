import Link from "next/link";

export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to Taksh Studio</h1>
        <p className="text-lg text-gray-600 mb-8">
          Your portfolio and client management platform
        </p>
        <Link
          href="/form"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Get Started
        </Link>
      </div>
    </main>
  );
}
