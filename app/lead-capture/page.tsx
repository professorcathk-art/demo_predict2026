"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import ParticleBackground from "@/components/ParticleBackground";

const testimonials = [
  { name: "張小姐", text: "準到嚇人！每個月運勢都說中了", rating: 5 },
  { name: "李先生", text: "比算命師傅還專業，AI 分析很到位", rating: 5 },
  { name: "王太太", text: "免費版已經很詳細，準備升級完整版", rating: 5 },
  { name: "陳先生", text: "幸運色和數字真的有用，投資賺了", rating: 5 },
  { name: "林小姐", text: "2026 年的建議很實用，值得推薦", rating: 5 },
];

export default function LeadCapturePage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [userCount, setUserCount] = useState(3247);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [remainingSpots, setRemainingSpots] = useState(127);

  useEffect(() => {
    // Check if questionnaire data exists
    const questionnaireData = localStorage.getItem("questionnaire");
    if (!questionnaireData) {
      // Redirect to questionnaire if no data
      router.push("/questionnaire");
      return;
    }

    // Animate progress bar from 0% to 90%
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 2;
      });
    }, 50);

    // Animate user count (increment every 3 seconds)
    const countInterval = setInterval(() => {
      setUserCount((prev) => prev + 1);
    }, 3000);

    // Rotate testimonials every 4 seconds
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    // Decrease remaining spots occasionally
    const spotsInterval = setInterval(() => {
      setRemainingSpots((prev) => {
        if (prev > 0) {
          return prev - Math.floor(Math.random() * 3);
        }
        return prev;
      });
    }, 5000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(countInterval);
      clearInterval(testimonialInterval);
      clearInterval(spotsInterval);
    };
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("請輸入有效的電子郵件地址");
      return;
    }

    setIsSubmitting(true);

    // Get all user data
    const userData = JSON.parse(localStorage.getItem("userData") || "{}");
    const questionnaireData = JSON.parse(
      localStorage.getItem("questionnaire") || "{}"
    );

    // Complete lead data
    const leadData = {
      ...userData,
      email: email.trim(),
      questionnaire: questionnaireData,
      capturedAt: new Date().toISOString(),
    };

    // Save to localStorage
    localStorage.setItem("leadData", JSON.stringify(leadData));

    // Here you would typically send to an API
    // For now, we'll simulate API call
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // In production, you would call your API here:
      // await fetch('/api/generate-report', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(leadData)
      // });

      // Navigate to preview page
      router.push("/preview");
    } catch (error) {
      console.error("Error submitting lead:", error);
      alert("提交失敗，請稍後再試");
      setIsSubmitting(false);
    }
  };

  const progressColor = `linear-gradient(to right, 
    #E63946 0%, 
    #E63946 ${progress * 0.3}%, 
    #D4AF37 ${progress * 0.7}%, 
    #D4AF37 100%)`;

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
      <main className="relative z-[2] container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto">
          {/* Visual Attraction Area */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="text-7xl mb-4"
            >
              🎁
            </motion.div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-[#D4AF37] via-[#E63946] to-[#D4AF37] bg-clip-text text-transparent">
              你的 2026 馬年運程報告已生成
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 mb-6">
              只差最後一步，輸入 Email 即可免費領取預覽版
            </p>

            {/* Fake Progress Bar */}
            <div className="max-w-md mx-auto mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">報告生成進度</span>
                <span className="text-sm text-[#D4AF37] font-medium">
                  {progress}%
                </span>
              </div>
              <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: progressColor }}
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </div>
            </div>
          </motion.div>

          {/* Value Reinforcement Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Card 1: Monthly Fortune Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-[#1a0a2e]/90 to-[#16213e]/90 backdrop-blur-md border border-[#D4AF37]/30 rounded-2xl p-6 shadow-lg"
            >
              <div className="text-4xl mb-3">📅</div>
              <h3 className="text-lg font-bold text-[#D4AF37] mb-3">
                月份運勢圖
              </h3>
              <div className="h-32 bg-gray-800/50 rounded-lg relative overflow-hidden">
                {/* Blurred chart preview */}
                <div className="absolute inset-0 flex items-end justify-around p-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((month) => (
                    <div
                      key={month}
                      className="w-4 bg-gradient-to-t from-[#D4AF37] to-[#E63946] rounded-t"
                      style={{
                        height: `${Math.random() * 60 + 20}%`,
                        filter: "blur(2px)",
                      }}
                    />
                  ))}
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/50" />
              </div>
              <p className="text-xs text-gray-400 mt-2">1-12 月運勢曲線</p>
            </motion.div>

            {/* Card 2: Lucky Colors & Numbers */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-[#1a0a2e]/90 to-[#16213e]/90 backdrop-blur-md border border-[#D4AF37]/30 rounded-2xl p-6 shadow-lg"
            >
              <div className="text-4xl mb-3">💎</div>
              <h3 className="text-lg font-bold text-[#D4AF37] mb-3">
                幸運色與數字
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-400 mb-1">幸運色：</p>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-[#E63946]/20 border border-[#E63946]/50 rounded text-[#E63946] text-sm">
                      紅
                    </span>
                    <span className="px-3 py-1 bg-gray-800 border border-gray-700 rounded text-gray-500 text-sm">
                      ？
                    </span>
                    <span className="px-3 py-1 bg-gray-800 border border-gray-700 rounded text-gray-500 text-sm">
                      ？
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">幸運數字：</p>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-[#D4AF37]/20 border border-[#D4AF37]/50 rounded text-[#D4AF37] text-sm">
                      8
                    </span>
                    <span className="px-3 py-1 bg-gray-800 border border-gray-700 rounded text-gray-500 text-sm">
                      ？
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 3: AI Recommendations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-[#1a0a2e]/90 to-[#16213e]/90 backdrop-blur-md border border-[#D4AF37]/30 rounded-2xl p-6 shadow-lg"
            >
              <div className="text-4xl mb-3">🔮</div>
              <h3 className="text-lg font-bold text-[#D4AF37] mb-3">
                AI 專屬建議
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                根據你的生辰八字和問卷回答，AI 分析顯示你在 2026
                年將迎來事業轉折點。建議在春季把握機會，特別是在...
                <span className="text-gray-500">...</span>
              </p>
            </motion.div>
          </div>

          {/* Email Form Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-br from-[#1a0a2e]/90 to-[#16213e]/90 backdrop-blur-md border border-[#D4AF37]/30 rounded-3xl p-8 sm:p-12 shadow-2xl mb-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  電子郵件地址
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="輸入你的常用郵箱"
                  required
                  className="w-full px-4 py-4 bg-white/10 backdrop-blur-md border border-[#D4AF37]/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all shadow-lg text-lg"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
                animate={{
                  boxShadow: !isSubmitting
                    ? [
                        "0 0 20px rgba(212, 175, 55, 0.5)",
                        "0 0 40px rgba(212, 175, 55, 0.8)",
                        "0 0 20px rgba(212, 175, 55, 0.5)",
                      ]
                    : [],
                }}
                transition={{
                  duration: 2,
                  repeat: !isSubmitting ? Infinity : 0,
                  ease: "easeInOut",
                }}
                className={`w-full py-5 px-6 rounded-lg font-bold text-xl transition-all relative overflow-hidden ${
                  !isSubmitting
                    ? "bg-gradient-to-r from-[#D4AF37] to-[#E63946] text-white hover:shadow-2xl hover:shadow-[#D4AF37]/50"
                    : "bg-gray-800 text-gray-500 cursor-not-allowed"
                }`}
              >
                {isSubmitting ? (
                  <span>處理中...</span>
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
                    <span className="relative z-10">✨ 立即免費領取</span>
                  </>
                )}
              </motion.button>
            </form>

            {/* Privacy Promise */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-400 flex items-center justify-center gap-2">
                <span>🔒</span>
                <span>我們承諾不會向第三方洩露你的郵箱</span>
              </p>
            </div>

            {/* Marketing Copy */}
            <div className="mt-8 space-y-3 text-center">
              <p className="text-sm text-[#D4AF37] font-medium">
                ✨ 零成本體驗專業堪輿服務
              </p>
              <p className="text-sm text-[#E63946] font-medium">
                ⏰ 限時免費，名額剩餘{" "}
                <span className="text-2xl font-bold">{remainingSpots}</span>{" "}
                個
              </p>
            </div>
          </motion.div>

          {/* Social Proof */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* User Count */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-gradient-to-br from-[#1a0a2e]/90 to-[#16213e]/90 backdrop-blur-md border border-[#D4AF37]/30 rounded-2xl p-6 text-center"
            >
              <div className="text-3xl mb-2">👥</div>
              <p className="text-gray-300 mb-1">已有</p>
              <p className="text-3xl font-bold text-[#D4AF37] mb-1">
                {userCount.toLocaleString()}
              </p>
              <p className="text-gray-400 text-sm">人領取今日報告</p>
            </motion.div>

            {/* Testimonials */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-gradient-to-br from-[#1a0a2e]/90 to-[#16213e]/90 backdrop-blur-md border border-[#D4AF37]/30 rounded-2xl p-6"
            >
              <div className="text-3xl mb-3 text-center">💬</div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-center"
                >
                  <div className="flex justify-center gap-1 mb-2">
                    {[...Array(testimonials[currentTestimonial].rating)].map(
                      (_, i) => (
                        <span key={i} className="text-[#D4AF37]">
                          ⭐
                        </span>
                      )
                    )}
                  </div>
                  <p className="text-gray-300 mb-2 italic">
                    "{testimonials[currentTestimonial].text}"
                  </p>
                  <p className="text-sm text-gray-400">
                    — {testimonials[currentTestimonial].name}
                  </p>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
