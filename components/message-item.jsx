"use client"

import { formatDistanceToNow, format } from "date-fns"
import { parseMarkdown } from "@/lib/markdown-parser"
import { AlertCircle, RotateCcw, Bot, User } from 'lucide-react'

export function MessageItem({ message, index, onRetry }) {
  const isUser = message.role === "user"
  const isError = message.status === "error"
  
  const timeString = formatDistanceToNow(new Date(message.timestamp), {
    addSuffix: true,
  })
  
  const fullTime = format(new Date(message.timestamp), "HH:mm")

  return (
    <div
      className={`flex ${isUser ? "justify-end" : "justify-start"} gap-2 sm:gap-3 animate-fadeIn`}
      style={{
        animation: `fadeIn 0.3s ease-out ${index * 0.05}s forwards`,
        opacity: 0,
      }}
      role="article"
      aria-label={`${isUser ? "Your" : "Assistant"} message`}
    >
      {!isUser && (
        <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-600 flex items-center justify-center mt-1 shadow-sm">
          <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
        </div>
      )}

      <div className={`flex flex-col ${isUser ? "items-end" : "items-start"} max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg`}>
        <div
          className={`px-3 sm:px-4 py-2 sm:py-3 rounded-xl transition-all duration-200 ${
            isUser
              ? "bg-blue-600 text-white rounded-br-none shadow-md hover:shadow-lg"
              : isError
                ? "bg-red-50 border border-red-200 text-red-900 rounded-bl-none"
                : "bg-gray-100 text-gray-900 rounded-bl-none shadow-sm"
          }`}
        >
          {isError ? (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm font-medium">Error</span>
              </div>
              <div className="text-sm">{message.content}</div>
              {onRetry && (
                <button
                  onClick={() => onRetry(message.id)}
                  className="mt-2 flex items-center gap-2 px-3 py-1 bg-red-500 text-white rounded text-xs font-medium hover:bg-red-600 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  Retry
                </button>
              )}
            </div>
          ) : (
            <div className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap break-words">
              {isUser ? message.content : parseMarkdown(message.content)}
            </div>
          )}
        </div>

        {/* Timestamp - shown on hover for cleaner look */}
        <div className="text-xs text-gray-500 mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-1">
          {fullTime}
        </div>
        <div className="text-xs text-gray-400 px-1">
          {timeString}
        </div>
      </div>

      {isUser && (
        <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-green-600 flex items-center justify-center mt-1 shadow-sm">
          <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
        </div>
      )}
    </div>
  )
}
