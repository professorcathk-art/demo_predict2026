"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import ParticleBackground from "@/components/ParticleBackground";

function UpgradeButton() {
  const router = useRouter();
  const [isGenerating, setIsGenerating] = useState(false);

  const handleUpgrade = async () => {
    setIsGenerating(true);

    try {
      // 獲取用戶數據
      const leadData = JSON.parse(localStorage.getItem("leadData") || "{}");
      
      if (!leadData.name || !leadData.birthDate || !leadData.email || !leadData.questionnaire) {
        alert("缺少必要數據，請重新填寫問卷");
        router.push("/");
        return;
      }

      // 調用完整版報告 API
      const response = await fetch("/api/generate-full-report", {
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
        throw new Error(data.error || "生成完整版報告失敗");
      }

      // 將完整版報告存儲到 localStorage
      localStorage.setItem("fullReport", JSON.stringify(data));

      // 跳轉到完整報告頁面
      router.push("/full-report");
    } catch (err: any) {
      console.error("Error generating full report:", err);
      alert(err.message || "生成完整版報告時發生錯誤，請稍後再試");
      setIsGenerating(false);
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleUpgrade}
      disabled={isGenerating}
      className={`px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#E63946] text-white font-bold rounded-lg ${
        isGenerating ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      {isGenerating ? "🔮 正在生成完整版報告..." : "💎 升級完整版（HK$68）"}
    </motion.button>
  );
}

interface ReportData {
  report: string;
  fortuneData: {
    zodiac: string;
    element: string;
    score: number;
    luckyColors: string[];
    luckyNumbers: number[];
    luckyDirection: string;
  };
}

export default function ReportViewerPage() {
  const router = useRouter();
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [showReport, setShowReport] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 從 localStorage 獲取報告數據
    const storedReport = localStorage.getItem("generatedReport");
    if (storedReport) {
      try {
        const data = JSON.parse(storedReport);
        setReportData(data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error parsing report data:", error);
        router.push("/preview");
      }
    } else {
      // 如果沒有報告數據，跳轉回預覽頁
      router.push("/preview");
    }
  }, [router]);

  const handleViewReport = () => {
    setShowReport(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1a0a2e] via-[#0a0a0a] to-[#16213e] relative overflow-hidden flex items-center justify-center">
        <ParticleBackground />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="text-6xl mb-4">🔮</div>
          <p className="text-gray-300 text-lg">載入中...</p>
        </motion.div>
      </div>
    );
  }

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
          {!showReport ? (
            // 報告準備就緒頁面
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-[#1a0a2e]/90 to-[#16213e]/90 backdrop-blur-md border border-[#D4AF37]/30 rounded-3xl p-8 sm:p-12 shadow-2xl text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="text-7xl mb-6"
              >
                ✨
              </motion.div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-[#D4AF37] to-[#E63946] bg-clip-text text-transparent">
                您的運程報告已生成
              </h1>
              <p className="text-gray-300 mb-8 text-lg">
                基於您的生辰八字和問卷回答，AI 已為您量身定制了專屬運程報告
              </p>

              {reportData && (
                <div className="mb-8 p-6 bg-white/5 rounded-xl border border-[#D4AF37]/20">
                  <h3 className="text-xl font-bold text-[#D4AF37] mb-4">
                    報告摘要
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                    <div>
                      <p className="text-gray-400 text-sm mb-1">生肖</p>
                      <p className="text-white font-medium">
                        {reportData.fortuneData.zodiac}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-1">五行屬性</p>
                      <p className="text-white font-medium">
                        {reportData.fortuneData.element}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-1">運勢評分</p>
                      <p className="text-white font-medium">
                        {reportData.fortuneData.score}/10 分
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-1">幸運方位</p>
                      <p className="text-white font-medium">
                        {reportData.fortuneData.luckyDirection}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleViewReport}
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(212, 175, 55, 0.5)",
                    "0 0 40px rgba(212, 175, 55, 0.8)",
                    "0 0 20px rgba(212, 175, 55, 0.5)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="px-8 py-4 rounded-lg font-bold text-xl transition-all relative overflow-hidden bg-gradient-to-r from-[#D4AF37] to-[#E63946] text-white hover:shadow-2xl hover:shadow-[#D4AF37]/50"
              >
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
                <span className="relative z-10">📖 查看完整報告</span>
              </motion.button>

              <div className="mt-8 text-sm text-gray-400 space-y-2">
                <p>💡 報告包含：整體運勢、關鍵月份、基礎建議</p>
                <p>🔓 升級完整版可解鎖：深度剖析 + 12個月詳解 + 四大領域分析</p>
              </div>
            </motion.div>
          ) : (
            // 報告顯示頁面
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-[#1a0a2e]/90 to-[#16213e]/90 backdrop-blur-md border border-[#D4AF37]/30 rounded-3xl shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-[#D4AF37]/30 bg-gradient-to-r from-[#1a0a2e] to-[#16213e]">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#E63946] bg-clip-text text-transparent">
                  📊 您的 2026 馬年運程報告
                </h2>
                <button
                  onClick={() => setShowReport(false)}
                  className="text-gray-400 hover:text-white text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
                >
                  ←
                </button>
              </div>

              {/* Report Content */}
              <div className="overflow-y-auto max-h-[calc(100vh-300px)] p-6 sm:p-8">
                {reportData && (
                  <div
                    className="prose prose-invert max-w-none text-gray-300"
                    style={{
                      color: "#e5e7eb",
                    }}
                    dangerouslySetInnerHTML={{ __html: reportData.report }}
                  />
                )}

                {/* Upgrade CTA */}
                <div className="mt-8 p-6 bg-gradient-to-r from-[#D4AF37]/20 to-[#E63946]/20 border border-[#D4AF37]/30 rounded-xl">
                  <h3 className="text-xl font-bold text-[#D4AF37] mb-3">
                    🔓 解鎖完整版報告
                  </h3>
                  <p className="text-gray-300 mb-4">
                    完整版包含：深度剖析 + 12 個月逐月詳解 + 四大領域深度分析（每個領域 500+ 字）+ 專屬吉祥物建議 + 精確到日期的運勢預測
                  </p>
                  <UpgradeButton />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* Custom styles for report content */}
      <style jsx global>{`
        .prose h2 {
          color: #d4af37;
          font-size: 1.5rem;
          font-weight: bold;
          margin-top: 1.5rem;
          margin-bottom: 1rem;
        }
        .prose h3 {
          color: #d4af37;
          font-size: 1.25rem;
          font-weight: bold;
          margin-top: 1.25rem;
          margin-bottom: 0.75rem;
        }
        .prose p {
          margin-bottom: 1rem;
          line-height: 1.75;
        }
        .prose ul {
          list-style-type: disc;
          margin-left: 1.5rem;
          margin-bottom: 1rem;
        }
        .prose li {
          margin-bottom: 0.5rem;
        }
        .prose strong {
          color: #d4af37;
          font-weight: bold;
        }
        .prose span[style*="color: #D4AF37"] {
          color: #d4af37 !important;
        }
      `}</style>
    </div>
  );
}
