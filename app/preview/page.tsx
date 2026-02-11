"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import ParticleBackground from "@/components/ParticleBackground";

export default function PreviewPage() {
  const router = useRouter();
  const [leadData, setLeadData] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    // Check if lead data exists
    const storedData = localStorage.getItem("leadData");
    if (!storedData) {
      router.push("/lead-capture");
      return;
    }

    const data = JSON.parse(storedData);
    setLeadData(data);
  }, [router]);

  const handleGenerateReport = async () => {
    if (!leadData) return;

    setIsGenerating(true);
    setError("");

    try {
      const response = await fetch("/api/generate-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: leadData.name,
          birthDate: leadData.birthDate,
          email: leadData.email,
          questionnaire: leadData.questionnaire,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "生成報告失敗");
      }

      // 將報告數據存儲到 localStorage
      localStorage.setItem("generatedReport", JSON.stringify(data));

      // 跳轉到報告查看頁面
      router.push("/report-viewer");
    } catch (err: any) {
      console.error("Error generating report:", err);
      setError(err.message || "生成報告時發生錯誤，請稍後再試");
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a0a2e] via-[#0a0a0a] to-[#16213e] relative overflow-hidden">
      {/* Background elements */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='horsePattern' x='0' y='0' width='200' height='200' patternUnits='userSpaceOnUse'%3E%3Cpath d='M50 50 Q60 40 70 50 T90 50 Q100 40 110 50' stroke='%23D4AF37' fill='none' stroke-width='1.5' opacity='0.6'/%3E%3Cpath d='M50 100 Q60 90 70 100 T90 100 Q100 90 110 100' stroke='%23D4AF37' fill='none' stroke-width='1.5' opacity='0.6'/%3E%3Cpath d='M50 150 Q60 140 70 150 T90 150 Q100 140 110 150' stroke='%23D4AF37' fill='none' stroke-width='1.5' opacity='0.6'/%3E%3Ccircle cx='30' cy='50' r='2' fill='%23D4AF37' opacity='0.4'/%3E%3Ccircle cx='150' cy='100' r='2' fill='%23D4AF37' opacity='0.4'/%3E%3Ccircle cx='80' cy='150' r='2' fill='%23D4AF37' opacity='0.4'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23horsePattern)'/%3E%3C/svg%3E")`,
          backgroundSize: "300px 300px",
          backgroundRepeat: "repeat",
        }}
      />
      <ParticleBackground />

      {/* Main content */}
      <main className="relative z-[2] container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-[#1a0a2e]/90 to-[#16213e]/90 backdrop-blur-md border border-[#D4AF37]/30 rounded-3xl p-8 sm:p-12 shadow-2xl text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="text-6xl mb-6"
            >
              📊
            </motion.div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-[#D4AF37] to-[#E63946] bg-clip-text text-transparent">
              免費預覽版運程報告
            </h1>
            <p className="text-gray-300 mb-8 text-lg">
              您的專屬 2026 馬年運程報告已準備就緒
            </p>

            {error && (
              <div className="mb-6 p-4 bg-[#E63946]/20 border border-[#E63946]/50 rounded-lg text-[#E63946]">
                {error}
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleGenerateReport}
              disabled={isGenerating}
              animate={{
                boxShadow: !isGenerating
                  ? [
                      "0 0 20px rgba(212, 175, 55, 0.5)",
                      "0 0 40px rgba(212, 175, 55, 0.8)",
                      "0 0 20px rgba(212, 175, 55, 0.5)",
                    ]
                  : [],
              }}
              transition={{
                duration: 2,
                repeat: !isGenerating ? Infinity : 0,
                ease: "easeInOut",
              }}
              className={`px-8 py-4 rounded-lg font-bold text-lg transition-all relative overflow-hidden mb-6 ${
                !isGenerating
                  ? "bg-gradient-to-r from-[#D4AF37] to-[#E63946] text-white hover:shadow-2xl hover:shadow-[#D4AF37]/50"
                  : "bg-gray-800 text-gray-500 cursor-not-allowed"
              }`}
            >
              {isGenerating ? (
                <span>🔮 AI 正在生成報告中...</span>
              ) : (
                <>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{
                      x: ["-100%", "100%"],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <span className="relative z-10">✨ 生成免費預覽版報告</span>
                </>
              )}
            </motion.button>

            <div className="text-sm text-gray-400 space-y-2">
              <p>💡 預覽版包含：整體運勢、關鍵月份、基礎建議</p>
              <p>🔓 升級完整版可解鎖：12 條深度建議 + 每月詳細策略</p>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
