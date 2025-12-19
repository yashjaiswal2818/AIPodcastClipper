"use client";

import { useRouter } from "next/navigation";
import { Button } from "~/components/ui/button";
import { motion } from "framer-motion";
import { CheckIcon, UploadCloud, Sparkles, Scissors } from "lucide-react";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white px-6 py-20 flex flex-col items-center justify-center space-y-20">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-6"
      >
        <h1 className="text-5xl sm:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-yellow-500">
          AI-Powered Podcast Clipper
        </h1>
        <p className="text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Upload your podcast. Let AI turn it into viral clips, ready to share across social platforms.
        </p>
        <Button
          size="lg"
          className="rounded-full text-xl px-10 py-5 bg-pink-600 hover:bg-pink-700 shadow-2xl transition-all duration-300"
          onClick={() => router.push("/dashboard")}
        >
          🚀 Get Started
        </Button>
      </motion.div>

      {/* Mockup Video Preview */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="rounded-xl overflow-hidden shadow-xl border border-white/10 w-full max-w-xl"
      >
        <img
          src="/mockup-preview.png"
          alt="Podcast Clipper Preview"
          className="w-full object-cover"
        />
      </motion.div>

      {/* Value Points */}
      <motion.ul
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-left max-w-2xl text-xl space-y-4 text-gray-200"
      >
        {[
          "🎧 1 credit = 1 minute of podcast processing",
          "✂️ About 1 clip per 5 minutes of podcast",
          "📥 Clips are downloadable and shareable",
          "♾️ Credits never expire",
          "💸 No subscriptions – just one-time purchases",
        ].map((point, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <CheckIcon className="text-green-400 mt-1 h-5 w-5" />
            <span>{point}</span>
          </li>
        ))}
      </motion.ul>

      {/* How It Works */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="w-full max-w-4xl text-center"
      >
        <h2 className="text-3xl font-semibold mb-10 text-white">
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-gray-300">
          <div className="flex flex-col items-center">
            <UploadCloud className="w-10 h-10 text-pink-500 mb-3" />
            <h3 className="text-xl font-medium">1. Upload</h3>
            <p className="text-sm mt-2">Upload your podcast or paste a YouTube link.</p>
          </div>
          <div className="flex flex-col items-center">
            <Sparkles className="w-10 h-10 text-yellow-400 mb-3" />
            <h3 className="text-xl font-medium">2. AI Magic</h3>
            <p className="text-sm mt-2">AI finds the best moments worth clipping.</p>
          </div>
          <div className="flex flex-col items-center">
            <Scissors className="w-10 h-10 text-green-400 mb-3" />
            <h3 className="text-xl font-medium">3. Get Clips</h3>
            <p className="text-sm mt-2">Download ready-to-share 9:16 video clips.</p>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
