"use client"

import { forwardRef } from "react"
import { MessageItem } from "./message-item"
import { TypingIndicator } from "./typing-indicator"

export const MessageList = forwardRef(({ messages, isLoading, onRetry }, ref) => {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3 sm:p-6 sm:space-y-4 bg-white scroll-smooth will-change-contents">
      {messages.length === 0 ? (
        <div className="flex items-center justify-center h-full text-center">
          <div>
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-blue-600 mx-auto mb-3 sm:mb-4 flex items-center justify-center shadow-lg">
              <span className="text-2xl sm:text-3xl">💬</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold mb-2 text-gray-900">Start a Conversation</h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-xs mx-auto">
              Ask me anything! I'm here to help with questions, writing, and more.
            </p>
          </div>
        </div>
      ) : (
        <>
          {messages.map((message, index) => (
            <MessageItem key={message.id} message={message} index={index} onRetry={onRetry} />
          ))}

          {isLoading && <TypingIndicator />}

          <div ref={ref} className="h-1" />
        </>
      )}
    </div>
  )
})

MessageList.displayName = "MessageList"
