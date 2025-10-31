"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Upload } from "lucide-react"

export default function UploadSongPage() {
  const [title, setTitle] = useState("")
  const [audioFile, setAudioFile] = useState<File | null>(null)
  const [disnocUrl, setDisnocUrl] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleFileUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error("Nicht angemeldet")

      // Get artist account
      const { data: artistAccount } = await supabase
        .from("artist_accounts")
        .select("id")
        .eq("user_id", user.id)
        .single()

      if (!artistAccount) throw new Error("Kein Künstlerkonto gefunden")

      if (!audioFile) throw new Error("Bitte wähle eine Audiodatei aus")

      // For now, we'll just create the song entry without actual file upload
      // In production, you would upload to Vercel Blob or similar
      const { error: insertError } = await supabase.from("songs").insert({
        artist_id: artistAccount.id,
        title: title,
        audio_url: `placeholder-${audioFile.name}`, // Would be actual URL after upload
        duration: 0, // Would be calculated from audio file
      })

      if (insertError) throw insertError

      router.push("/artist")
      router.refresh()
    } catch (error) {
      setError(error instanceof Error ? error.message : "Fehler beim Hochladen")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDisnocImport = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error("Nicht angemeldet")

      // Get artist account
      const { data: artistAccount } = await supabase
        .from("artist_accounts")
        .select("id")
        .eq("user_id", user.id)
        .single()

      if (!artistAccount) throw new Error("Kein Künstlerkonto gefunden")

      // Import from disnoc.maynsta.com
      const response = await fetch(disnocUrl)
      if (!response.ok) throw new Error("Fehler beim Importieren von disnoc.maynsta.com")

      const { error: insertError } = await supabase.from("songs").insert({
        artist_id: artistAccount.id,
        title: title,
        audio_url: disnocUrl,
        duration: 0,
      })

      if (insertError) throw insertError

      router.push("/artist")
      router.refresh()
    } catch (error) {
      setError(error instanceof Error ? error.message : "Fehler beim Importieren")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-900 to-black p-6">
      <div className="max-w-2xl mx-auto">
        <Link href="/artist">
          <Button variant="ghost" className="mb-6 text-white hover:bg-neutral-800">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Zurück
          </Button>
        </Link>

        <Card className="bg-neutral-900/40 border-neutral-800">
          <CardHeader>
            <CardTitle className="text-3xl text-white">Song hochladen</CardTitle>
            <CardDescription className="text-neutral-400">
              Lade einen Song als Datei hoch oder importiere von disnoc.maynsta.com
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="file" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-neutral-800">
                <TabsTrigger value="file">Datei hochladen</TabsTrigger>
                <TabsTrigger value="disnoc">Von Disnoc importieren</TabsTrigger>
              </TabsList>

              <TabsContent value="file" className="space-y-4 mt-6">
                <form onSubmit={handleFileUpload} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-white">
                      Song-Titel *
                    </Label>
                    <Input
                      id="title"
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="bg-neutral-800 text-white"
                      placeholder="Mein neuer Song"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="audioFile" className="text-white">
                      Audiodatei *
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="audioFile"
                        type="file"
                        accept="audio/*"
                        onChange={(e) => setAudioFile(e.target.files?.[0] || null)}
                        className="bg-neutral-800 text-white"
                      />
                      <Upload className="w-5 h-5 text-neutral-400" />
                    </div>
                    <p className="text-xs text-neutral-400">Unterstützte Formate: MP3, WAV, FLAC</p>
                  </div>

                  {error && <p className="text-sm text-destructive">{error}</p>}

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Wird hochgeladen..." : "Song hochladen"}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="disnoc" className="space-y-4 mt-6">
                <form onSubmit={handleDisnocImport} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="titleDisnoc" className="text-white">
                      Song-Titel *
                    </Label>
                    <Input
                      id="titleDisnoc"
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="bg-neutral-800 text-white"
                      placeholder="Mein neuer Song"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="disnocUrl" className="text-white">
                      Disnoc URL *
                    </Label>
                    <Input
                      id="disnocUrl"
                      type="url"
                      required
                      value={disnocUrl}
                      onChange={(e) => setDisnocUrl(e.target.value)}
                      className="bg-neutral-800 text-white"
                      placeholder="https://disnoc.maynsta.com/..."
                    />
                    <p className="text-xs text-neutral-400">Gib die vollständige URL von disnoc.maynsta.com ein</p>
                  </div>

                  {error && <p className="text-sm text-destructive">{error}</p>}

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Wird importiert..." : "Von Disnoc importieren"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
