import { useState } from "react";
import { analyzeSymptoms } from "./ai/engine";

function App() {
  // Dark/Light mode state
  const [darkMode, setDarkMode] = useState(true);

  // Chat messages
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hi, I’m your Medical Assistant 🤖🩺\nDescribe your symptoms to get started!",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { from: "user", text: input }]);

    // AI Medical Engine reply
    const botReply = analyzeSymptoms(input);

    // Add bot reply
    setMessages((prev) => [
      ...prev,
      { from: "bot", text: botReply },
    ]);

    // Clear input box
    setInput("");
  };

  return (
    <div
      className={`min-h-screen ${
        darkMode ? "bg-slate-900" : "bg-gray-200"
      } flex items-center justify-center p-4`}
    >
      <div className="bg-slate-800/80 w-full max-w-2xl rounded-2xl border border-slate-700 shadow-xl flex flex-col h-[80vh] backdrop-blur">

        {/* Header */}
        <div className="p-4 border-b border-slate-700 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white">AI Medical Assistant 🩺</h1>
            <p className="text-xs text-slate-400">Not a doctor — for guidance only</p>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1 text-sm bg-slate-700 hover:bg-slate-600 text-white rounded-lg"
          >
            {darkMode ? "Light Mode 🌞" : "Dark Mode 🌙"}
          </button>
        </div>

        {/* Chat Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"} animate-chat`}
            >
              <div
                className={`px-3 py-2 rounded-xl max-w-[75%] whitespace-pre-line text-sm ${
                  msg.from === "user"
                    ? "bg-teal-600 text-white rounded-br-none"
                    : "bg-slate-700 text-white rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input Box */}
        <form onSubmit={sendMessage} className="p-3 border-t border-slate-700 flex gap-2">
          <input
            type="text"
            className={`flex-1 px-3 py-2 rounded-lg ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-black"
            } border border-slate-600 focus:border-teal-400 focus:outline-none`}
            placeholder="Describe your symptoms..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button className="px-4 py-2 bg-teal-500 hover:bg-teal-400 text-black font-semibold rounded-lg">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
