import { SongCard } from "@/components/song-card"

export default function HomePage() {
  return (
    <div className="h-full">
      <div className="bg-gradient-to-b from-neutral-900 to-black p-6 space-y-8">
        <h1 className="text-4xl font-bold text-white">Home</h1>

        {/* Neu Section */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Neu</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            <SongCard title="Song 1" />
            <SongCard title="Song 2" />
          </div>
        </section>

        {/* Zuletzt gehört Section */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-4">Zuletzt gehört</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            <SongCard title="Song 2" />
          </div>
        </section>
      </div>
    </div>
  )
}
