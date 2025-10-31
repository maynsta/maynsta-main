"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { SearchIcon } from "lucide-react"

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="h-full">
      <div className="bg-gradient-to-b from-neutral-900 to-black p-6">
        <h1 className="text-4xl font-bold text-white mb-6">Search</h1>

        <div className="relative max-w-md">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
          <Input
            type="text"
            placeholder="Was möchtest du hören?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-neutral-800 border-none text-white placeholder:text-neutral-400 h-12"
          />
        </div>

        {searchQuery ? (
          <div className="mt-8">
            <p className="text-neutral-400">Suche nach "{searchQuery}"...</p>
          </div>
        ) : (
          <div className="mt-8">
            <p className="text-neutral-400">Suche nach Songs, Künstlern oder Alben</p>
          </div>
        )}
      </div>
    </div>
  )
}
