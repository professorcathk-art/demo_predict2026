"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import ParticleBackground from "@/components/ParticleBackground";

interface Question {
  id: number;
  question: string;
  type: "single" | "text";
  options?: Array<{ value: string; label: string; icon: string }>;
  hint?: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: "你目前最關注 2026 年的哪個領域？",
    type: "single",
    options: [
      { value: "career", label: "事業發展（升職、創業、跳槽）", icon: "🏢" },
      { value: "wealth", label: "財富增長（投資、理財、收入）", icon: "💰" },
      { value: "love", label: "感情姻緣（戀愛、婚姻、桃花）", icon: "💑" },
      { value: "health", label: "健康平安（身體、心理、家人）", icon: "🏥" },
    ],
    hint: "關注的領域反映你當下的能量焦點",
  },
  {
    id: 2,
    question: "以下顏色中，你最近一年內最常穿戴或使用哪種？",
    type: "single",
    options: [
      { value: "fire", label: "紅色、紫色系（火）", icon: "🔴" },
      { value: "wood", label: "綠色、青色系（木）", icon: "🟢" },
      { value: "water", label: "藍色、黑色系（水）", icon: "🔵" },
      { value: "metal", label: "白色、金色系（金）", icon: "⚪" },
      { value: "earth", label: "黃色、褐色系（土）", icon: "🟡" },
    ],
    hint: "五行色彩反映你的能量場",
  },
  {
    id: 3,
    question: "朋友們通常如何形容你？",
    type: "single",
    options: [
      { value: "action", label: "行動派，雷厲風行", icon: "⚡" },
      { value: "thinker", label: "思考型，謀定後動", icon: "🧘" },
      { value: "creative", label: "創意型，天馬行空", icon: "🎨" },
      { value: "social", label: "社交型，人緣極佳", icon: "🤝" },
    ],
    hint: "性格特質影響你的運勢走向",
  },
  {
    id: 4,
    question: "過去一年，你感覺運勢如何？",
    type: "single",
    options: [
      { value: "excellent", label: "諸事順利，勢如破竹", icon: "🌟" },
      { value: "stable", label: "平穩過渡，有得有失", icon: "⚖️" },
      { value: "challenging", label: "波折較多，需要突破", icon: "🌧️" },
      { value: "unpredictable", label: "起伏不定，難以預測", icon: "🔄" },
    ],
    hint: "過往運勢是預測未來的基礎",
  },
  {
    id: 5,
    question: "2026 年，你最想實現的目標是？",
    type: "text",
    hint: "明確的目標有助於運勢聚焦",
  },
];

export default function QuestionnairePage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [textAnswer, setTextAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Check if user data exists in localStorage
    const userData = localStorage.getItem("userData");
    if (!userData) {
      // Redirect to home if no data
      router.push("/");
    }
  }, [router]);

  const handleSelectOption = (value: string) => {
    const questionId = questions[currentQuestion].id;
    setAnswers({ ...answers, [questionId]: value });

    // Auto advance to next question after a short delay
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      }
    }, 300);
  };

  const handleTextChange = (value: string) => {
    if (value.length <= 200) {
      setTextAnswer(value);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    if (isSubmitting) return;

    // Validate all answers
    const questionIds = questions.map((q) => q.id);
    const allAnswered = questionIds.every((id) => {
      if (id === 5) {
        return textAnswer.trim().length > 0;
      }
      return answers[id] !== undefined;
    });

    if (!allAnswered) {
      alert("請完成所有問題");
      return;
    }

    setIsSubmitting(true);

    // Combine all answers
    const questionnaireData = {
      ...answers,
      5: textAnswer.trim(),
      timestamp: new Date().toISOString(),
    };

    // Save to localStorage
    localStorage.setItem("questionnaire", JSON.stringify(questionnaireData));

    // Navigate to lead capture page
    setTimeout(() => {
      router.push("/lead-capture");
    }, 500);
  };

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const isLastQuestion = currentQuestion === questions.length - 1;
  const canProceed =
    currentQ.type === "text"
      ? textAnswer.trim().length > 0
      : answers[currentQ.id] !== undefined;

  // Calculate progress color (from red to gold)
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
        <div className="max-w-3xl mx-auto">
          {/* Progress Indicator */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">
                問題 {currentQuestion + 1} / {questions.length}
              </span>
              <span className="text-sm text-[#D4AF37] font-medium">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: progressColor }}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </motion.div>

          {/* Question Card */}
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="bg-gradient-to-br from-[#1a0a2e]/90 to-[#16213e]/90 backdrop-blur-md border border-[#D4AF37]/30 rounded-3xl p-8 sm:p-12 shadow-2xl mb-6"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center bg-gradient-to-r from-[#D4AF37] to-[#E63946] bg-clip-text text-transparent">
              {currentQ.question}
            </h2>

            {/* Hint */}
            {currentQ.hint && (
              <p className="text-sm text-gray-400 text-center mb-8 italic">
                💡 {currentQ.hint}
              </p>
            )}

            {/* Options (for single choice) */}
            {currentQ.type === "single" && currentQ.options && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <AnimatePresence>
                  {currentQ.options.map((option, index) => {
                    const isSelected = answers[currentQ.id] === option.value;
                    return (
                      <motion.button
                        key={option.value}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSelectOption(option.value)}
                        className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                          isSelected
                            ? "bg-[#D4AF37]/20 border-[#D4AF37] shadow-lg shadow-[#D4AF37]/30"
                            : "bg-white/5 border-[#D4AF37]/30 hover:border-[#D4AF37]/50 hover:bg-white/10"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{option.icon}</span>
                          <span className="text-white font-medium">
                            {option.label}
                          </span>
                        </div>
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="mt-2 text-[#D4AF37] text-sm flex items-center gap-1"
                          >
                            <span>✓</span>
                            <span>已選擇</span>
                          </motion.div>
                        )}
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}

            {/* Text Input (for last question) */}
            {currentQ.type === "text" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6"
              >
                <textarea
                  value={textAnswer}
                  onChange={(e) => handleTextChange(e.target.value)}
                  placeholder="請描述你在 2026 年最想實現的目標..."
                  rows={6}
                  className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-[#D4AF37]/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all shadow-lg resize-none"
                />
                <div className="mt-2 text-right">
                  <span
                    className={`text-sm ${
                      textAnswer.length >= 200
                        ? "text-[#E63946]"
                        : "text-gray-400"
                    }`}
                  >
                    {textAnswer.length} / 200
                  </span>
                </div>
              </motion.div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  currentQuestion === 0
                    ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                    : "bg-white/10 text-white border border-[#D4AF37]/30 hover:bg-white/20"
                }`}
              >
                ← 上一題
              </motion.button>

              {!isLastQuestion ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNext}
                  disabled={!canProceed}
                  className={`px-6 py-3 rounded-lg font-medium transition-all ${
                    canProceed
                      ? "bg-gradient-to-r from-[#D4AF37] to-[#E63946] text-white hover:shadow-lg hover:shadow-[#D4AF37]/50"
                      : "bg-gray-800 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  下一題 →
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSubmit}
                  disabled={!canProceed || isSubmitting}
                  animate={{
                    boxShadow: canProceed
                      ? [
                          "0 0 20px rgba(212, 175, 55, 0.5)",
                          "0 0 40px rgba(212, 175, 55, 0.8)",
                          "0 0 20px rgba(212, 175, 55, 0.5)",
                        ]
                      : [],
                  }}
                  transition={{
                    duration: 2,
                    repeat: canProceed ? Infinity : 0,
                    ease: "easeInOut",
                  }}
                  className={`px-8 py-3 rounded-lg font-bold text-lg transition-all relative overflow-hidden ${
                    canProceed && !isSubmitting
                      ? "bg-gradient-to-r from-[#D4AF37] to-[#E63946] text-white hover:shadow-2xl hover:shadow-[#D4AF37]/50"
                      : "bg-gray-800 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  {isSubmitting ? (
                    <span>提交中...</span>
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
                      <span className="relative z-10">✨ 提交問卷</span>
                    </>
                  )}
                </motion.button>
              )}
            </div>
          </motion.div>

          {/* Question Summary (optional) */}
          <div className="text-center text-sm text-gray-500">
            <p>你的回答將用於生成專屬運程報告</p>
          </div>
        </div>
      </main>
    </div>
  );
}
