// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-purple-50 p-8">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-purple-900 mb-4">
        Feel the Music
      </h1>

      {/* Subtext */}
      <p className="text-lg text-purple-700 mb-6 text-center max-w-xl">
        Music speaks where words fail.  
        Tune in, turn up, and let the rhythm move your soul.
      </p>

      {/* Picture */}
      <img
        src="/music.jpg"
        alt="Music"
        className="max-w-3xl w-full rounded-2xl shadow-lg"
      />
    </main>
  );
}
