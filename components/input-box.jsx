"use client"

import { useState, useRef, useEffect } from "react"
import { Send, Loader2 } from 'lucide-react'

export function InputBox({ onSendMessage, isLoading }) {
  const [message, setMessage] = useState("")
  const textareaRef = useRef(null)

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleSend = () => {
    if (message.trim() && !isLoading) {
      onSendMessage(message)
      setMessage("")
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto"
      }
    }
  }

  const handleTextChange = (e) => {
    setMessage(e.target.value)
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + "px"
    }
  }

  const charCount = message.length
  const hasContent = message.trim().length > 0

  return (
    <div className="border-t border-gray-200 p-4 sm:p-6 bg-white shadow-lg">
      <div className="space-y-2">
        <div className="flex gap-2 sm:gap-3 items-end">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={handleTextChange}
            onKeyDown={handleKeyDown}
            placeholder="Type your message... (Shift+Enter for newline)"
            disabled={isLoading}
            className="flex-1 px-4 py-3 bg-gray-50 text-gray-900 rounded-lg border-2 border-gray-200 resize-none focus:outline-none focus:border-blue-500 focus:ring-0 focus:bg-white disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-100 max-h-48 transition-all duration-200 placeholder:text-gray-400 text-sm sm:text-base"
            rows={1}
            aria-label="Message input"
          />

          <button
            onClick={handleSend}
            disabled={isLoading || !message.trim()}
            className="p-3 sm:p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:scale-95 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0 font-medium shadow-md hover:shadow-lg"
            aria-label="Send message"
            title={isLoading ? "Waiting for response..." : "Send (Enter)"}
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>

        {hasContent && (
          <p className="text-xs text-gray-500 text-right animate-fadeIn">
            {charCount} characters
          </p>
        )}
      </div>
    </div>
  )
}
