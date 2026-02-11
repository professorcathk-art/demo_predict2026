"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import ParticleBackground from "@/components/ParticleBackground";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface FullReportData {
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

export default function FullReportPage() {
  const router = useRouter();
  const [reportData, setReportData] = useState<FullReportData | null>(null);
  const [showReport, setShowReport] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 從 localStorage 獲取完整報告數據
    const storedReport = localStorage.getItem("fullReport");
    if (storedReport) {
      try {
        const data = JSON.parse(storedReport);
        setReportData(data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error parsing report data:", error);
        router.push("/report-viewer");
      }
    } else {
      // 如果沒有報告數據，跳轉回報告查看頁
      router.push("/report-viewer");
    }
  }, [router]);

  const handleViewReport = () => {
    setShowReport(true);
  };

  const handleExportPDF = async () => {
    if (!reportRef.current) return;

    try {
      // 顯示加載提示
      const loadingToast = document.createElement("div");
      loadingToast.className = "fixed top-4 right-4 bg-[#D4AF37] text-white px-6 py-3 rounded-lg shadow-lg z-50";
      loadingToast.textContent = "正在生成 PDF...";
      document.body.appendChild(loadingToast);

      // 使用 html2canvas 將報告轉換為圖片
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#1a0a2e",
      });

      // 創建 PDF
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      // 下載 PDF
      const leadData = JSON.parse(localStorage.getItem("leadData") || "{}");
      const fileName = `${leadData.name || "運程報告"}_2026馬年完整版報告.pdf`;
      pdf.save(fileName);

      // 移除加載提示
      document.body.removeChild(loadingToast);

      // 顯示成功提示
      const successToast = document.createElement("div");
      successToast.className = "fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50";
      successToast.textContent = "PDF 下載成功！";
      document.body.appendChild(successToast);
      setTimeout(() => {
        document.body.removeChild(successToast);
      }, 3000);
    } catch (error) {
      console.error("Error exporting PDF:", error);
      alert("導出 PDF 失敗，請稍後再試");
    }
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
                💎
              </motion.div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-[#D4AF37] to-[#E63946] bg-clip-text text-transparent">
                完整版運程報告已生成
              </h1>
              <p className="text-gray-300 mb-8 text-lg">
                您的專屬 2026 馬年完整版運程報告已準備就緒
              </p>

              {reportData && (
                <div className="mb-8 p-6 bg-white/5 rounded-xl border border-[#D4AF37]/20">
                  <h3 className="text-xl font-bold text-[#D4AF37] mb-4">
                    報告內容
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                    <div>
                      <p className="text-gray-400 text-sm mb-1">報告類型</p>
                      <p className="text-white font-medium">完整版</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-1">包含內容</p>
                      <p className="text-white font-medium">12個月詳解 + 四大領域</p>
                    </div>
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
                className="px-8 py-4 rounded-lg font-bold text-xl transition-all relative overflow-hidden bg-gradient-to-r from-[#D4AF37] to-[#E63946] text-white hover:shadow-2xl hover:shadow-[#D4AF37]/50 mb-4"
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
                <p>💡 完整版包含：深度剖析、12個月詳解、四大領域分析</p>
                <p>📄 支援導出 PDF 格式保存</p>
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
                  📊 您的 2026 馬年完整版運程報告
                </h2>
                <div className="flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleExportPDF}
                    className="px-4 py-2 bg-[#D4AF37] text-black font-medium rounded-lg hover:bg-[#b8941f] transition-colors text-sm"
                  >
                    📄 導出 PDF
                  </motion.button>
                  <button
                    onClick={() => setShowReport(false)}
                    className="text-gray-400 hover:text-white text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
                  >
                    ←
                  </button>
                </div>
              </div>

              {/* Report Content */}
              <div className="overflow-y-auto max-h-[calc(100vh-200px)] p-6 sm:p-8">
                {reportData && (
                  <div
                    ref={reportRef}
                    className="prose prose-invert max-w-none text-gray-300 report-content"
                    style={{
                      color: "#e5e7eb",
                      backgroundColor: "#1a0a2e",
                      padding: "2rem",
                    }}
                    dangerouslySetInnerHTML={{ __html: reportData.report }}
                  />
                )}
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* Report Modal */}
      <AnimatePresence>
        {showReport && reportData && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowReport(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-4 sm:inset-8 md:inset-12 lg:inset-16 z-50 overflow-hidden"
            >
              <div className="w-full h-full bg-gradient-to-br from-[#1a0a2e] to-[#16213e] border border-[#D4AF37]/30 rounded-3xl shadow-2xl flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-[#D4AF37]/30">
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#E63946] bg-clip-text text-transparent">
                    📊 您的 2026 馬年完整版運程報告
                  </h2>
                  <div className="flex items-center gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleExportPDF}
                      className="px-4 py-2 bg-[#D4AF37] text-black font-medium rounded-lg hover:bg-[#b8941f] transition-colors text-sm"
                    >
                      📄 導出 PDF
                    </motion.button>
                    <button
                      onClick={() => setShowReport(false)}
                      className="text-gray-400 hover:text-white text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
                    >
                      ×
                    </button>
                  </div>
                </div>

                {/* Report Content */}
                <div className="flex-1 overflow-y-auto p-6 sm:p-8">
                  {reportData && (
                    <div
                      ref={reportRef}
                      className="prose prose-invert max-w-none text-gray-300 report-content"
                      style={{
                        color: "#e5e7eb",
                        backgroundColor: "#1a0a2e",
                        padding: "2rem",
                      }}
                      dangerouslySetInnerHTML={{ __html: reportData.report }}
                    />
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Custom styles for report content */}
      <style jsx global>{`
        .prose h2 {
          color: #d4af37;
          font-size: 1.75rem;
          font-weight: bold;
          margin-top: 2rem;
          margin-bottom: 1rem;
          border-bottom: 2px solid rgba(212, 175, 55, 0.3);
          padding-bottom: 0.5rem;
        }
        .prose h3 {
          color: #d4af37;
          font-size: 1.5rem;
          font-weight: bold;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
        }
        .prose h4 {
          color: #e63946;
          font-size: 1.25rem;
          font-weight: bold;
          margin-top: 1.25rem;
          margin-bottom: 0.5rem;
        }
        .prose p {
          margin-bottom: 1rem;
          line-height: 1.75;
          text-align: justify;
        }
        .prose ul {
          list-style-type: disc;
          margin-left: 1.5rem;
          margin-bottom: 1rem;
        }
        .prose li {
          margin-bottom: 0.5rem;
          line-height: 1.75;
        }
        .prose strong {
          color: #d4af37;
          font-weight: bold;
        }
        .prose span[style*="color: #D4AF37"] {
          color: #d4af37 !important;
        }
        .report-content {
          background: #1a0a2e;
        }
      `}</style>
    </div>
  );
}
