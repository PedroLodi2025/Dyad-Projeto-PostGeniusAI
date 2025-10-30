"use client";

import * as React from "react";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-white p-8 rounded-2xl border-2 border-yellow-400 shadow-2xl">
        <h1 className="text-2xl font-bold text-gray-900 text-center mb-4">Instagram Post Generator</h1>
        <p className="text-gray-700 text-center mb-6">Crie post incríveis com IA</p>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input
              type="email"
              placeholder="seu@email.com"
              className="w-full p-2 border border-gray-300 rounded-md"
              required
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full p-2 border border-gray-300 rounded-md"
              required
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-2 px-4 rounded-md"
          >
            Entrar
          </button>
        </form>
        <div className="mt-4 text-center text-sm text-gray-600">
          Não tem uma conta? <a href="#" className="text-yellow-400 hover:underline">Cadastre-se</a>
        </div>
      </div>
    </div>
  );
};

export default Login;