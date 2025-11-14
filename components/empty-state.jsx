"use client"

import { MessageCircle } from "lucide-react"

export function EmptyState() {
  return (
    <div className="flex items-center justify-center h-full text-center bg-white">
      <div className="space-y-4">
        <div className="flex justify-center">
          <div className="p-6 bg-gray-100 rounded-2xl">
            <MessageCircle className="w-12 h-12 text-gray-900" />
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Start a Conversation</h2>
          <p className="text-gray-600 max-w-md">Create a new chat to begin exploring AI capabilities.</p>
        </div>

        <div className="flex gap-2 justify-center text-xs text-gray-600">
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 bg-gray-900 rounded-full" />
            <span>Markdown Support</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 bg-gray-900 rounded-full" />
            <span>Auto Save</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 bg-gray-900 rounded-full" />
            <span>Export History</span>
          </div>
        </div>
      </div>
    </div>
  )
}
