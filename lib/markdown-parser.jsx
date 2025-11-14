export function parseMarkdown(text) {
  const lines = text.split("\n")
  const elements = []
  let codeBlock = false
  let codeContent = ""
  let codeLanguage = ""

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    // Code blocks
    if (line.startsWith("```")) {
      if (!codeBlock) {
        codeBlock = true
        codeLanguage = line.slice(3).trim()
        codeContent = ""
      } else {
        codeBlock = false
        elements.push(
          <pre
            key={`code-${i}`}
            className="bg-gray-100 text-gray-900 p-3 rounded-lg overflow-auto my-2 text-xs font-mono border border-gray-300"
          >
            <code>{codeContent}</code>
          </pre>,
        )
      }
      continue
    }

    if (codeBlock) {
      codeContent += (codeContent ? "\n" : "") + line
      continue
    }

    // Headers
    if (line.startsWith("# ")) {
      elements.push(
        <h1 key={`h1-${i}`} className="text-2xl font-bold my-2">
          {line.slice(2)}
        </h1>,
      )
      continue
    }
    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={`h2-${i}`} className="text-xl font-bold my-2">
          {line.slice(3)}
        </h2>,
      )
      continue
    }
    if (line.startsWith("### ")) {
      elements.push(
        <h3 key={`h3-${i}`} className="text-lg font-bold my-2">
          {line.slice(4)}
        </h3>,
      )
      continue
    }

    // Blockquotes
    if (line.startsWith("> ")) {
      elements.push(
        <blockquote key={`quote-${i}`} className="border-l-4 border-gray-400 pl-3 italic text-gray-600 my-2">
          {line.slice(2)}
        </blockquote>,
      )
      continue
    }

    // Bold and italic inline formatting
    const content = line
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/`(.*?)`/g, "<code>$1</code>")

    if (line.trim()) {
      elements.push(<p key={`p-${i}`} className="my-1" dangerouslySetInnerHTML={{ __html: content }} />)
    }
  }

  return <div className="space-y-2">{elements}</div>
}
