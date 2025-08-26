"use client";

import { useState, useEffect } from "react";
import ModalUserName from "@/components/ModalUserName";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Carregar usuário do localStorage quando o componente montar
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem('@currentUserName');
      if (storedUser) {
        setUser(storedUser);
      }
    }
  }, []);

  async function sendMessage(e) {
    e.preventDefault();
    if (!input.trim()) return;

    // adiciona msg do usuário
    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      // chama API
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();

      // adiciona resposta do bot
      setMessages([...newMessages, { role: "assistant", content: data.reply }]);
    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
      setMessages([...newMessages, { 
        role: "assistant", 
        content: "Desculpe, ocorreu um erro. Tente novamente." 
      }]);
    } finally {
      setIsLoading(false);
    }
  }

  const handleUpdateUser = (userName) => {
    setUser(userName);
    if (typeof window !== 'undefined') {
      localStorage.setItem('@currentUserName', userName);
    }
  };

  return (
    <>
      {user ? (
        <div className="max-w-xl mx-auto mt-10 font-sans p-4">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">🤖 Chatbot</h1>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-200">Olá, {user}!</span>
              <button 
                onClick={() => {
                  setUser(null);
                  localStorage.removeItem('@currentUserName');
                }}
                className="text-sm text-gray-900 bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded"
              >
                Sair
              </button>
            </div>
          </div>

          <div className="border rounded-lg p-4 h-96 overflow-y-auto mb-4 bg-gray-50 flex flex-col">
            {messages.length === 0 ? (
              <div className="flex-1 flex items-center justify-center text-gray-500">
                <p>Envie uma mensagem para começar a conversa!</p>
              </div>
            ) : (
              messages.map((msg, i) => (
                <div
                  key={i}
                  className={`mb-3 p-3 rounded-lg max-w-[80%] ${
                    msg.role === "user" 
                      ? "bg-blue-100 text-blue-900 self-end text-right" 
                      : "bg-green-100 text-green-900 self-start"
                  }`}
                >
                  <strong className="block text-xs opacity-70 mb-1">
                    {msg.role === "user" ? user : "Assistente"}:
                  </strong>
                  {msg.content}
                </div>
              ))
            )}
            {isLoading && (
              <div className="bg-green-100 self-start p-3 rounded-lg max-w-[80%]">
                <strong className="block text-xs opacity-70 mb-1">Assistente:</strong>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={sendMessage} className="flex gap-2">
            <input
              className="flex-1 text-black border border-gray-200 text-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Digite sua mensagem..."
              disabled={isLoading}
            />
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 rounded-lg hover:bg-blue-600 disabled:bg-blue-300"
              disabled={isLoading || !input.trim()}
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <ModalUserName updateUser={handleUpdateUser} />
      )}
    </>
  );
}