// components/ModalUserName.js
"use client";

import { useState } from "react";

const ModalUserName = ({ updateUser }) => {
  const [userName, setUserName] = useState("");
  const [error, setError] = useState("");

  const handleSetUserName = (event) => {
    const { value } = event.target;
    if (value.length >= 20) return;
    if (error) setError("");
    setUserName(value);
  };
  
  const handleConfirm = () => {
    if (!userName.trim()) {
      setError('Por favor, me diga o seu nome.');
      return;
    }
    updateUser(userName.trim());
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleConfirm();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex justify-center items-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Bem-vindo ao Chatbot!</h2>
        <p className="text-gray-600 mb-6">
          Para personalizar sua experiência, por favor, digite seu nome abaixo.
        </p>
        
        <div className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Seu nome"
              className="text-gray-900 w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={handleSetUserName}
              onKeyPress={handleKeyPress}
              value={userName}
              autoFocus
            />
            {error && (
              <p className="text-red-500 text-sm mt-2">{error}</p>
            )}
          </div>
          
          <button
            onClick={handleConfirm}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            Entrar no Chat
          </button>
        </div>
        
        <p className="text-gray-500 text-sm mt-6 text-center">
          Seu nome será salvo para sua próxima visita.
        </p>
      </div>
    </div>
  );
};

export default ModalUserName;