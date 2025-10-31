import { createClient } from "@/lib/supabase/server"
import { ProfileSection } from "@/components/profile-section"
import { ParentalControlsSection } from "@/components/parental-controls-section"
import { ArtistAccountSection } from "@/components/artist-account-section"

export default async function AccountPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return null
  }

  // Fetch profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  // Fetch parental controls
  const { data: parentalControls } = await supabase
    .from("parental_controls")
    .select("*")
    .eq("user_id", user.id)
    .single()

  // Check if user has artist account
  const { data: artistAccount } = await supabase.from("artist_accounts").select("id").eq("user_id", user.id).single()

  return (
    <div className="h-full">
      <div className="bg-gradient-to-b from-neutral-900 to-black p-6">
        <h1 className="text-4xl font-bold text-white mb-8">Account</h1>

        <div className="max-w-4xl space-y-6">
          <ProfileSection user={user} profile={profile} />
          <ParentalControlsSection userId={user.id} parentalControls={parentalControls} />
          <ArtistAccountSection hasArtistAccount={!!artistAccount} />
        </div>
      </div>
    </div>
  )
}
