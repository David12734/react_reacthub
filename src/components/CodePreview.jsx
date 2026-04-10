import { Copy, Play } from "lucide-react";
import { useState } from "react";

export default function CodePreview({ code, language = "jsx", title = "jsx" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // Simple syntax highlight via span coloring
  const highlight = (code) => {
    return code
      .replace(/\/\/.+/g, (m) => `<span style="color:#6a9955">${m}</span>`)
      .replace(
        /(".*?"|'.*?'|`.*?`)/g,
        (m) => `<span style="color:#ce9178">${m}</span>`,
      )
      .replace(
        /\b(function|const|let|var|return|async|await|import|from|export|default)\b/g,
        (m) => `<span style="color:#569cd6">${m}</span>`,
      )
      .replace(
        /\b(true|false|null|undefined)\b/g,
        (m) => `<span style="color:#569cd6">${m}</span>`,
      );
  };

  return (
    <div className="bg-[#161b27] border border-white/8 rounded-2xl overflow-hidden">
      
      {/* Window chrome */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <span className="text-xs text-gray-500 font-mono">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-1.5 rounded hover:bg-white/5 text-gray-500 hover:text-gray-300 transition-colors">
            <Play size={12} />
          </button>
          <button
            onClick={handleCopy}
            className="p-1.5 rounded hover:bg-white/5 text-gray-500 hover:text-gray-300 transition-colors"
          >
            <Copy size={12} />
          </button>
        </div>
      </div>

      {/* Code */}
      <pre className="p-4 text-xs font-mono text-gray-300 leading-relaxed overflow-x-auto">
        <code dangerouslySetInnerHTML={{ __html: highlight(code) }} />
      </pre>
    </div>
  );
}
