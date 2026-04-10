import { useState } from "react";
import { Play, RotateCcw, Copy, Download } from "lucide-react";

const templates = {
  useStateCounter: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ textAlign: 'center', padding: '2rem', fontFamily: 'sans-serif' }}>
      <h2 style={{ fontSize: '3rem', margin: '0 0 1rem' }}>{count}</h2>
      <button onClick={() => setCount(c => c - 1)} style={btnStyle}>−</button>
      <button onClick={() => setCount(c => c + 1)} style={btnStyle}>+</button>
    </div>
  );
}
const btnStyle = { margin: '0 0.5rem', padding: '0.5rem 1.5rem', fontSize: '1.2rem', cursor: 'pointer', borderRadius: '8px', border: '1px solid #ccc' };
export default Counter;`,

  useEffectFetch: `import { useState, useEffect } from 'react';

function UserFetch() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users/1')
      .then(r => r.json())
      .then(data => { setUser(data); setLoading(false); });
  }, []);

  if (loading) return <p style={{padding:'1rem',fontFamily:'sans-serif'}}>Loading...</p>;
  return (
    <div style={{padding:'1rem',fontFamily:'sans-serif'}}>
      <h2>{user.name}</h2>
      <p>📧 {user.email}</p>
      <p>🏙️ {user.address.city}</p>
    </div>
  );
}
export default UserFetch;`,

  CustomHook: `import { useState, useEffect } from 'react';

function useWindowSize() {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  useEffect(() => {
    const handler = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return size;
}

function App() {
  const { w, h } = useWindowSize();
  return (
    <div style={{padding:'2rem',fontFamily:'sans-serif',textAlign:'center'}}>
      <h2>Window Size</h2>
      <p style={{fontSize:'2rem',fontWeight:'bold'}}>{w} × {h}</p>
      <p style={{color:'#888'}}>Resize the window!</p>
    </div>
  );
}
export default App;`,

  ContextProvider: `import { createContext, useContext, useState } from 'react';

const ThemeCtx = createContext();

function ThemeProvider({ children }) {
  const [dark, setDark] = useState(false);
  return (
    <ThemeCtx.Provider value={{ dark, toggle: () => setDark(d => !d) }}>
      {children}
    </ThemeCtx.Provider>
  );
}

function Card() {
  const { dark, toggle } = useContext(ThemeCtx);
  return (
    <div style={{ padding:'2rem', background: dark?'#111':'#fff', color: dark?'#fff':'#111', minHeight:'100vh', fontFamily:'sans-serif', transition:'all 0.3s' }}>
      <h2>Context API Theme</h2>
      <button onClick={toggle} style={{padding:'0.5rem 1rem',cursor:'pointer',borderRadius:'8px',border:'1px solid currentColor'}}>
        Switch to {dark?'Light':'Dark'}
      </button>
    </div>
  );
}

function App() { return <ThemeProvider><Card /></ThemeProvider>; }
export default App;`,
};

const defaultCode = `import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>Hello React!</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>
    </div>
  );
}

export default App;`;

export default function Playground() {
  const [code, setCode] = useState(defaultCode);
  const [preview, setPreview] = useState(null);
  const [activeTab, setActiveTab] = useState("editor"); // mobile tab toggle

  const runCode = () => {
    const html = `<!DOCTYPE html>
<html>
<head>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>* { box-sizing: border-box; } body { margin: 0; }</style>
</head>
<body>
  <div id="root"></div>
  <script type="text/babel">
    ${code.replace(/^export default /, "const __App = ")}
    ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(__App));
  </script>
</body>
</html>`;
    setPreview(html);
    setActiveTab("preview");
  };

  const loadTemplate = (key) => {
    setCode(templates[key]);
    setPreview(null);
    setActiveTab("editor");
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div>
          <h1 className="text-white text-2xl md:text-3xl font-extrabold">
            React Playground
          </h1>
          <p className="text-gray-500 text-xs md:text-sm mt-1">
            Experiment with React code in real-time
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#161b27] border border-white/10 text-gray-300 px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm hover:border-white/20 transition-all">
          <Download size={13} />{" "}
          <span className="hidden sm:inline">Export</span>
        </button>
      </div>

      {/* Mobile Tab Toggle */}
      <div className="md:hidden flex bg-[#161b27] border border-white/8 rounded-xl p-1 mb-4">
        {["editor", "preview"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
              activeTab === tab
                ? "bg-indigo-600 text-white"
                : "text-gray-500 hover:text-gray-300"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Editor + Preview — side by side on desktop, tabbed on mobile */}
      <div className="md:grid md:grid-cols-2 md:gap-4 mb-4 md:mb-5">
        {/* Editor */}
        <div
          className={`bg-[#161b27] border border-white/8 rounded-2xl overflow-hidden ${activeTab === "preview" ? "hidden md:block" : "block"}`}
        >
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5">
            <span className="text-xs text-gray-500 font-mono">App.jsx</span>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setCode(defaultCode);
                  setPreview(null);
                }}
                className="p-1.5 rounded hover:bg-white/5 text-gray-500 hover:text-gray-300 transition-colors"
              >
                <RotateCcw size={12} />
              </button>
              <button
                onClick={() => navigator.clipboard.writeText(code)}
                className="p-1.5 rounded hover:bg-white/5 text-gray-500 hover:text-gray-300 transition-colors"
              >
                <Copy size={12} />
              </button>
            </div>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            className="w-full h-48 md:h-52 p-4 bg-transparent text-gray-300 text-xs font-mono resize-none focus:outline-none leading-relaxed"
          />
          <div className="px-3 pb-3">
            <button
              onClick={runCode}
              className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-black font-bold py-2.5 rounded-xl text-sm transition-colors"
            >
              <Play size={14} /> Run Code
            </button>
          </div>
        </div>

        {/* Preview */}
        <div
          className={`bg-white rounded-2xl overflow-hidden border border-white/8 ${activeTab === "editor" ? "hidden md:block" : "block"}`}
        >
          <div className="flex items-center justify-between px-4 py-2.5 bg-gray-100 border-b border-gray-200">
            <span className="text-xs text-gray-500">Preview</span>
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
          </div>
          <div className="h-52 md:h-52 flex items-center justify-center">
            {preview ? (
              <iframe
                srcDoc={preview}
                className="w-full h-full border-0"
                sandbox="allow-scripts"
                title="preview"
              />
            ) : (
              <p className="text-gray-400 text-sm px-4 text-center">
                Click "Run Code" to see the output
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Templates */}
      <div>
        <p className="text-gray-500 text-xs md:text-sm mb-3">Quick Templates</p>
        <div className="flex gap-2 md:gap-3 flex-wrap">
          {Object.keys(templates).map((key) => (
            <button
              key={key}
              onClick={() => loadTemplate(key)}
              className="px-3 md:px-4 py-1.5 md:py-2 rounded-xl bg-[#161b27] border border-white/10 text-gray-300 text-xs md:text-sm hover:border-white/20 hover:text-white transition-all font-mono"
            >
              {key}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
