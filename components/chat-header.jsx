"use client"

import { Download, Info } from 'lucide-react'

export function ChatHeader({ chat, onDownload }) {
  const createdDate = new Date(chat.createdAt)
  const createdDateStr = createdDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: createdDate.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined,
  })

  return (
    <div className="border-b border-gray-200 p-4 flex items-center justify-between bg-white">
      <div className="group cursor-help min-w-0 pl-12 md:pl-0">
        <h1 className="text-lg md:text-xl font-semibold truncate text-gray-900 group-hover:text-gray-700 transition-colors">
          {chat.title}
        </h1>
        <p className="text-xs text-gray-600 flex items-center gap-1.5">
          <Info className="w-3 h-3" />
          {chat.messages.length} messages • Created {createdDateStr}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onDownload}
          className="p-2 hover:bg-gray-100 rounded-lg transition-all duration-200 group"
          aria-label="Download chat history as JSON"
          title="Download chat history"
        >
          <Download className="w-5 h-5 text-gray-600 group-hover:text-gray-900 transition-colors" />
        </button>
      </div>
    </div>
  )
}
