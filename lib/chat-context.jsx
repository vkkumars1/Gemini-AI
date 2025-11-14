"use client"

import { createContext, useContext, useState, useEffect } from "react"

const ChatContext = createContext(undefined)

export function ChatProvider({ children }) {
  const [chats, setChats] = useState([])
  const [activeChatId, setActiveChatId] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("chats")
    const lastChatId = localStorage.getItem("lastChatId")

    if (saved) {
      try {
        const parsedChats = JSON.parse(saved)
        setChats(parsedChats)
        if (lastChatId && parsedChats.find((c) => c.id === lastChatId)) {
          setActiveChatId(lastChatId)
        } else if (parsedChats.length > 0) {
          setActiveChatId(parsedChats[0].id)
        }
      } catch (e) {
        console.error("Failed to load chats:", e)
      }
    }
    setIsLoading(false)
  }, [])

  // Save to localStorage whenever chats change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("chats", JSON.stringify(chats))
    }
  }, [chats, isLoading])

  // Save active chat ID
  useEffect(() => {
    if (activeChatId) {
      localStorage.setItem("lastChatId", activeChatId)
    }
  }, [activeChatId])

  const createChat = () => {
    const newChat = {
      id: Date.now().toString(),
      title: "New Chat",
      messages: [],
      createdAt: Date.now(),
    }
    setChats((prev) => [newChat, ...prev])
    setActiveChatId(newChat.id)
  }

  const deleteChat = (id) => {
    setChats((prev) => prev.filter((chat) => chat.id !== id))
    if (activeChatId === id) {
      setActiveChatId(chats.length > 1 ? chats[0].id : null)
    }
  }

  const renameChat = (id, newTitle) => {
    setChats((prev) => prev.map((chat) => (chat.id === id ? { ...chat, title: newTitle } : chat)))
  }

  const selectChat = (id) => {
    setActiveChatId(id)
  }

  const addMessage = (message) => {
    if (!activeChatId) return
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChatId
          ? {
              ...chat,
              messages: [...chat.messages, message],
              title:
                chat.messages.length === 0
                  ? message.content.slice(0, 50) + (message.content.length > 50 ? "..." : "")
                  : chat.title,
            }
          : chat,
      ),
    )
  }

  const updateMessage = (messageId, content, status) => {
    if (!activeChatId) return
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChatId
          ? {
              ...chat,
              messages: chat.messages.map((msg) => (msg.id === messageId ? { ...msg, content, status } : msg)),
            }
          : chat,
      ),
    )
  }

  const downloadHistory = (chatId) => {
    const chat = chats.find((c) => c.id === chatId)
    if (!chat) return

    const exportData = {
      sessionId: chat.id,
      sessionTitle: chat.title,
      createdAt: new Date(chat.createdAt).toISOString(),
      messageCount: chat.messages.length,
      messages: chat.messages.map((m) => ({
        id: m.id,
        role: m.role,
        content: m.content,
        timestamp: new Date(m.timestamp).toISOString(),
        status: m.status || "success",
      })),
    }

    const dataStr = JSON.stringify(exportData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `chat-${chat.id}-${new Date().toISOString().slice(0, 10)}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <ChatContext.Provider
      value={{
        chats,
        activeChatId,
        createChat,
        deleteChat,
        renameChat,
        selectChat,
        addMessage,
        updateMessage,
        downloadHistory,
      }}
    >
      {children}
    </ChatContext.Provider>
  )
}

export function useChat() {
  const context = useContext(ChatContext)
  if (!context) {
    throw new Error("useChat must be used within ChatProvider")
  }
  return context
}
