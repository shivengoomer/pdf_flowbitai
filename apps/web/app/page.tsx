// app/page.tsx
"use client";

import { useRouter } from "next/navigation";
import { FileText, Eye, Bot, Edit3, UploadCloud } from "lucide-react";

export default function Home() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-centeroverflow-hidden px-6">
      {/* Background glow */}
      <div className="absolute inset-0 blur-3xl animate"></div>

      {/* Hero Section */}
      <section className="relative z-10 backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-12 text-center max-w-4xl mx-auto space-y-6">
        <div className="mx-auto w-20 h-20 rounded-full flex items-center justify-center bg-gradient-to-r from-blue-700 to-blue-400 shadow-lg">
          <FileText className="w-10 h-10 text-white" />
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white bg-clip-text ">
          PDF Insight Pro
        </h1>

        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Upload, view, extract, and edit PDF invoices with AI. All-in-one
          professional dashboard powered by <span className="font-semibold">Gemini</span> or{" "}
          <span className="font-semibold">Groq</span>.
        </p>

        <button
          onClick={() => router.push("/invoices")}
          className="mt-6 inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-400 text-lg font-semibold text-white shadow-lg hover:scale-105 transition-transform hover:shadow-blue-500/50"
        >
          <UploadCloud className="w-5 h-5" />
          Upload Your Files
        </button>
      </section>

      {/* Features Section */}
      <section className="relative z-10 mt-20 max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            icon: <Eye className="w-8 h-8 text-blue-400" />,
            title: "PDF Viewer",
            desc: "View and navigate PDFs with a smooth, responsive in-browser viewer.",
          },
          {
            icon: <Bot className="w-8 h-8 text-blue-400" />,
            title: "AI Extraction",
            desc: "Extract invoice data instantly using Gemini or Groq AI models.",
          },
          {
            icon: <Edit3 className="w-8 h-8 text-red-400" />,
            title: "Data Editing",
            desc: "Easily review and edit extracted data with a professional UI.",
          },
        ].map((f, i) => (
          <div
            key={i}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 shadow-lg text-center transform transition hover:scale-105 hover:shadow-blue-500/30"
          >
            <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-gray-700 to-gray-900 shadow-md mb-4">
              {f.icon}
            </div>
            <h3 className="text-xl font-semibold text-white">{f.title}</h3>
            <p className="mt-2 text-gray-300 text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Decorative circles */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl animate-pulse "  style={{ animationDuration: "15s" }}></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl animate-pulse"  style={{ animationDuration: "15s" }}></div>
    </main>
  );
}
