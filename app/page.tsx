import Navbar from "../components/Navbar";

export default function Home() {
  const today = new Date().toLocaleDateString();

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center">
      <Navbar />
      <h1 className="text-4xl font-bold mb-4 text-blue-700 mt-10">
        Welcome to Next.js
      </h1>
      <p className="text-lg mb-2">Aidriane Carl Esmeña – Frontend Intern</p>
      <p className="text-gray-600">Today's date: {today}</p>
    </main>
  );
}
