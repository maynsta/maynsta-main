import { Music } from "lucide-react"

export default function LibraryPage() {
  return (
    <div className="h-full">
      <div className="bg-gradient-to-b from-neutral-900 to-black p-6">
        <h1 className="text-4xl font-bold text-white mb-6">Library</h1>

        {/* Empty state */}
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
          <div className="w-24 h-24 rounded-full bg-neutral-800 flex items-center justify-center mb-6">
            <Music className="w-12 h-12 text-neutral-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Deine Bibliothek ist leer</h2>
          <p className="text-neutral-400 max-w-md mb-6">
            Füge Songs zu deiner Bibliothek hinzu, um sie hier zu sehen. Durchsuche neue Musik oder erstelle ein
            Künstlerkonto, um deine eigenen Songs hochzuladen.
          </p>
        </div>
      </div>
    </div>
  )
}
