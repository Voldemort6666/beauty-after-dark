
export default function Home() {
  return (
    <main className="min-h-screen bg-white px-6 py-12 text-gray-900">
      <div className="mx-auto max-w-3xl space-y-8">

        <header>
          <h1 className="text-3xl font-semibold">
            The Aesthetics of the Everyday
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Art Appreciation · Michaela Perez
          </p>
        </header>

        <div className="mx-auto w-full max-w-sm overflow-hidden rounded-lg bg-black">
          <iframe
            className="aspect-[9/16] w-full"
            src="https://www.youtube.com/embed/7AItcSRTE-0"
            title="The Aesthetics of the Everyday - Beauty After Dark"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        <section>
          <h2 className="mb-3 text-xl font-semibold">
            Location Note
          </h2>

          <p className="leading-7 text-gray-700">
            This video was filmed along an ordinary neighborhood street in
            Santa Rosa, Laguna. The observation focuses on the warm streetlights,
            shadows, and classic appearance of the surrounding houses at night.
            These everyday details show how aesthetics can change the way we
            experience a familiar place.
          </p>

          <a
            href="https://maps.app.goo.gl/UWtdPT53Wcvk4fTH6"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-blue-600 underline"
          >
            View Location
          </a>
        </section>

        <footer className="border-t pt-4 text-sm text-gray-500">
          Owner: Michaela Perez
        </footer>

      </div>
    </main>
  );
}
