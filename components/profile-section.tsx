"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface ProfileSectionProps {
  user: {
    id: string
    email?: string
  }
  profile: {
    display_name: string | null
    profile_picture_url: string | null
  } | null
}

export function ProfileSection({ user, profile }: ProfileSectionProps) {
  const [displayName, setDisplayName] = useState(profile?.display_name || "")
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const router = useRouter()

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setMessage(null)

    try {
      const { error } = await supabase.from("profiles").upsert({
        id: user.id,
        display_name: displayName,
        updated_at: new Date().toISOString(),
      })

      if (error) throw error

      setMessage({ type: "success", text: "Profil erfolgreich aktualisiert" })
      router.refresh()
    } catch (error) {
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "Fehler beim Aktualisieren",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/auth/login")
    router.refresh()
  }

  return (
    <Card className="bg-neutral-900/40 border-neutral-800">
      <CardHeader>
        <CardTitle className="text-white">Profil verwalten</CardTitle>
        <CardDescription className="text-neutral-400">Verwalte deine Kontoinformationen</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={profile?.profile_picture_url || undefined} />
            <AvatarFallback className="bg-neutral-800 text-white text-2xl">
              {displayName?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm text-neutral-400">Profilbild</p>
            <Button variant="outline" size="sm" className="mt-2 bg-transparent">
              Bild hochladen
            </Button>
          </div>
        </div>

        <form onSubmit={handleUpdateProfile} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-white">
              E-Mail
            </Label>
            <Input id="email" type="email" value={user.email || ""} disabled className="bg-neutral-800 text-white" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="displayName" className="text-white">
              Anzeigename
            </Label>
            <Input
              id="displayName"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="bg-neutral-800 text-white"
              placeholder="Dein Name"
            />
          </div>

          {message && (
            <p className={`text-sm ${message.type === "success" ? "text-primary" : "text-destructive"}`}>
              {message.text}
            </p>
          )}

          <div className="flex gap-2">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Wird gespeichert..." : "Speichern"}
            </Button>
            <Button type="button" variant="outline" onClick={handleSignOut} className="bg-transparent">
              Abmelden
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
