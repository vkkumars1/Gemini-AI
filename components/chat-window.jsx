"use client"

import { useState, useRef, useEffect } from "react"
import { MessageList } from "./message-list"
import { InputBox } from "./input-box"
import { ChatHeader } from "./chat-header"
import { EmptyState } from "./empty-state"
import { useChat } from "@/lib/chat-context"
import { generateAIResponse } from "@/lib/api-actions"

export function ChatWindow() {
  const { activeChatId, chats, addMessage, updateMessage, downloadHistory } = useChat()
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const activeChat = chats.find((c) => c.id === activeChatId)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [activeChat?.messages])

  const handleSendMessage = async (content) => {
    if (!content.trim() || !activeChatId) return

    const userMessage = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: Date.now(),
      status: "success",
    }
    addMessage(userMessage)
    setIsLoading(true)

    // Create placeholder AI message
    const aiMessageId = (Date.now() + 1).toString()
    const aiMessage = {
      id: aiMessageId,
      role: "assistant",
      content: "",
      timestamp: Date.now(),
      status: "success",
    }
    addMessage(aiMessage)

    try {
      const aiResponse = await generateAIResponse(content)
      updateMessage(aiMessageId, aiResponse, "success")
    } catch (error) {
      console.error("Error calling API:", error)
      const errorMsg = error instanceof Error ? error.message : "Failed to get response. Please try again."
      updateMessage(aiMessageId, errorMsg, "error")
    } finally {
      setIsLoading(false)
    }
  }

  const handleRetry = async (failedMessageId) => {
    if (!activeChat) return

    const failedMessage = activeChat.messages.find((m) => m.id === failedMessageId)
    if (!failedMessage || failedMessage.role !== "assistant") return

    const messageIndex = activeChat.messages.findIndex((m) => m.id === failedMessageId)
    if (messageIndex <= 0) return

    const userMessage = activeChat.messages[messageIndex - 1]
    if (userMessage.role !== "user") return

    setIsLoading(true)
    try {
      const aiResponse = await generateAIResponse(userMessage.content)
      updateMessage(failedMessageId, aiResponse, "success")
    } catch (error) {
      console.error("Retry failed:", error)
      const errorMsg = error instanceof Error ? error.message : "Retry failed. Please try again."
      updateMessage(failedMessageId, errorMsg, "error")
    } finally {
      setIsLoading(false)
    }
  }

  if (!activeChat) {
    return (
      <div className="flex-1 flex flex-col h-full">
        <EmptyState />
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col h-full">
      <ChatHeader chat={activeChat} onDownload={() => downloadHistory(activeChat.id)} />

      <MessageList messages={activeChat.messages} isLoading={isLoading} ref={messagesEndRef} onRetry={handleRetry} />

      <InputBox onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  )
}
