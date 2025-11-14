"use client"

import { useState } from "react"
import { Plus, Trash2, Edit2, Check, X, MessageCircle } from "lucide-react"
import { useChat } from "@/lib/chat-context"

export function Sidebar({ onCloseMobile }) {
  const { chats, activeChatId, createChat, selectChat, deleteChat, renameChat } = useChat()
  const [renamingId, setRenamingId] = useState(null)
  const [renameValue, setRenameValue] = useState("")

  const startRename = (id, currentTitle) => {
    setRenamingId(id)
    setRenameValue(currentTitle)
  }

  const confirmRename = (id) => {
    if (renameValue.trim()) {
      renameChat(id, renameValue.trim())
    }
    setRenamingId(null)
  }

  const cancelRename = () => {
    setRenamingId(null)
    setRenameValue("")
  }

  const handleNewChat = () => {
    createChat()
    onCloseMobile?.()
  }

  const handleSelectChat = (id) => {
    selectChat(id)
    onCloseMobile?.()
  }

  return (
    <div className="w-64 h-full bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <button
          onClick={handleNewChat}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors duration-200 font-medium text-sm"
          aria-label="Create new chat"
        >
          <Plus className="w-4 h-4" />
          New Chat
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {chats.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <MessageCircle className="w-6 h-6 mx-auto mb-2 opacity-40" />
            <p className="text-sm">No chats yet</p>
          </div>
        ) : (
          chats.map((chat) => (
            <div
              key={chat.id}
              className={`group relative px-3 py-2.5 rounded-lg cursor-pointer transition-colors duration-150 ${
                activeChatId === chat.id ? "bg-gray-200 text-gray-900" : "hover:bg-gray-100 text-gray-700"
              }`}
            >
              {renamingId === chat.id ? (
                <div className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={renameValue}
                    onChange={(e) => setRenameValue(e.target.value)}
                    className="flex-1 px-2 py-1 bg-white text-gray-900 rounded border border-gray-300 text-xs focus:outline-none focus:ring-2 focus:ring-gray-900"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === "Enter") confirmRename(chat.id)
                      if (e.key === "Escape") cancelRename()
                    }}
                  />
                  <button
                    onClick={() => confirmRename(chat.id)}
                    className="p-1 hover:bg-gray-300 rounded transition-colors"
                    aria-label="Confirm rename"
                  >
                    <Check className="w-3 h-3" />
                  </button>
                  <button
                    onClick={cancelRename}
                    className="p-1 hover:bg-red-200 rounded transition-colors"
                    aria-label="Cancel rename"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2">
                  <div className="flex-1 min-w-0 cursor-pointer" onClick={() => handleSelectChat(chat.id)}>
                    <p className="text-sm truncate font-medium">{chat.title}</p>
                    <p className="text-xs opacity-60">{new Date(chat.createdAt).toLocaleDateString()}</p>
                  </div>

                  <div className="hidden group-hover:flex gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        startRename(chat.id, chat.title)
                      }}
                      className="p-1 hover:bg-gray-300 rounded transition-colors"
                      aria-label="Rename chat"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteChat(chat.id)
                      }}
                      className="p-1 hover:bg-red-200 rounded transition-colors"
                      aria-label="Delete chat"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
