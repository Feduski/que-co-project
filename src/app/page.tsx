"use client";
import { useState } from "react";

export default function HeroSection() {
  const [ingredientes, setIngredientes] = useState("");
  const [loading, setLoading] = useState(false);
  const [respuesta, setRespuesta] = useState("");

  const generarRecetas = async () => {
    if (!ingredientes.trim()) return;

    setLoading(true);
    setRespuesta("");

    try {
      const response = await fetch("/api/recetas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredientes }),
      });

      const data = await response.json();

      if (response.ok) {
        setRespuesta(data.recetas);
      } else {
        setRespuesta("Ocurrió un error al generar recetas.");
      }
    } catch (err) {
      console.error("Error:", err);
      setRespuesta("Error de conexión con el servidor.");
    }

    setLoading(false);
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 py-16 text-white overflow-hidden">
      {/* Fondo dinámico (igual que antes) */}
      <div className="absolute inset-0 -z-10 bg-[#1e1433]">
        <div className="absolute w-[600px] h-[600px] bg-purple-800 opacity-30 rounded-full blur-3xl top-[-100px] left-[-150px]" />
        <div className="absolute w-[500px] h-[500px] bg-violet-600 opacity-20 rounded-full blur-2xl bottom-[-100px] right-[-100px]" />
        <div className="absolute w-[400px] h-[400px] bg-indigo-500 opacity-10 rounded-full blur-2xl top-[300px] left-[30%]" />
      </div>

      {/* Contenido */}
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-5xl font-extrabold mb-6 text-orange-400 drop-shadow-sm">
          ¿Qué comemos hoy?
        </h1>
        <p className="text-lg mb-10 text-gray-300">
          Ingresá los ingredientes que tenés y te sugerimos recetas simples, sabrosas y posibles.
        </p>

        <div className="bg-[#2c1a4d] border border-violet-700 rounded-xl p-6 shadow-xl flex flex-col sm:flex-row items-center gap-4 backdrop-blur-sm">
          <input
            type="text"
            placeholder="Ej: zapallito, arroz, queso..."
            value={ingredientes}
            onChange={(e) => setIngredientes(e.target.value)}
            className="flex-grow px-4 py-3 rounded-lg border border-gray-600 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <button
            onClick={generarRecetas}
            disabled={loading}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg shadow-lg transition border-2 border-transparent hover:border-green-400 disabled:opacity-50"
          >
            {loading ? "Cooking 4 you..." : "Generar recetas"}
          </button>
        </div>

        {/* Mostrar la respuesta */}
        {respuesta && (
          <div className="mt-8 text-left whitespace-pre-line text-sm bg-violet-900/50 p-4 rounded-xl border border-violet-700 max-w-2xl mx-auto text-gray-100">
            {respuesta}
          </div>
        )}
      </div>
    </section>
  );
}
