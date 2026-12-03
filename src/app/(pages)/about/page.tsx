'use client';

export default function About() {
  return (
    <div className="min-h-screen px-6 py-10 sm:py-14">
      <main className="max-w-2xl mx-auto flex flex-col gap-8 text-gray-700 leading-relaxed">

        <section className="space-y-5">
          <p className="text-base">
            Avondale Events is a community calendar for the Avondale neighborhood of Chicago. It brings together events
            submitted by community members and events automatically indexed from the websites of local businesses and
            organizations (with a little bit of manual cleanup along the way).
          </p>

          <p>
            The Avondale Events project was started in 2024. It is currently used by the <a
              href="https://www.avondaleneighbors.org/membership"
              className="text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900 hover:decoration-blue-700 transition-colors"
            >Avondale Neighborhood Association&apos;s weekly newsletter</a> and the <a
              href="https://avondalesba.org/events"
              className="text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900 hover:decoration-blue-700 transition-colors"
            >Avondale Small Business Association&apos;s event calendar</a>. There are early talks about integrating the event data into <a
              href="https://avondale.chicago.com/calendar"
              className="text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900 hover:decoration-blue-700 transition-colors"
            >avondale.chicago.com&apos;s event calendar</a>. In a typical week, the project shares dozens of events and reaches several thousand Avondale residents.
          </p>
        </section>

        <section className="pt-6 space-y-5">
          <h2 className="text-2xl font-semibold text-gray-900">
            Technical Details
          </h2>

          <p>
            If you&apos;d like to host your own version of this event indexer or create one for your community, the indexer&apos;s
            source code is publicly available <a
              href="https://github.com/smacmullan/avondale-event-indexer"
              className="text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900 hover:decoration-blue-700 transition-colors"
            >here</a>. The indexer is licensed under an
            open-source <a
              href="https://www.gnu.org/licenses/agpl-3.0.en.html"
              className="text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900 hover:decoration-blue-700 transition-colors"
            >AGPL license</a>. In simple terms, this means
            the indexer is free to use and modify (even for commercial use), but modifications and derivative works must
            retain the AGPL license and make their source code available to anyone using them.
          </p>

          <p>
            If you would like to use Avondale Events&apos; data without setting up your own indexer, this site&apos;s event data is
            publicly available at <a
              href="https://events.avondalechicago.org/events.json"
              className="text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900 hover:decoration-blue-700 transition-colors break-all"
            >https://events.avondalechicago.org/events.json</a>. The event data is updated once a week (usually on Sunday) and loosely follows the JSON-LD event format. If you use the event data for your projects, we ask that you credit the Avondale Events project as the source.
          </p>
        </section>

      </main>
    </div>
  );
}