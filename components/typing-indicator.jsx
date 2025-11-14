"use client"

export function TypingIndicator() {
  return (
    <div className="flex gap-2 sm:gap-3 items-center animate-fadeIn">
      <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
        <div className="flex gap-1.5">
          <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
          <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.15s" }} />
          <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.3s" }} />
        </div>
      </div>
      <p className="text-xs sm:text-sm text-gray-600 font-medium">AI is typing...</p>
    </div>
  )
}
