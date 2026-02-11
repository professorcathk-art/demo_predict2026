"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import DatePicker from "react-datepicker";
import ParticleBackground from "@/components/ParticleBackground";

export default function Home() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [errors, setErrors] = useState<{ name?: string; birthDate?: string }>({});

  const validateForm = () => {
    const newErrors: { name?: string; birthDate?: string } = {};

    if (!name || name.trim().length < 2) {
      newErrors.name = "請輸入至少2個字的真實姓名";
    }

    if (!birthDate) {
      newErrors.birthDate = "請選擇出生日期";
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (birthDate > today) {
        newErrors.birthDate = "出生日期不能是未來日期";
      }
      const minDate = new Date("1950-01-01");
      if (birthDate < minDate) {
        newErrors.birthDate = "出生日期不能早於1950年";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Store data in localStorage
      localStorage.setItem(
        "userData",
        JSON.stringify({
          name: name.trim(),
          birthDate: birthDate?.toISOString(),
        })
      );
      // Navigate to questionnaire page
      router.push("/questionnaire");
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a0a2e] via-[#0a0a0a] to-[#16213e] relative overflow-hidden">
      {/* Horse pattern texture background */}
      <div 
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='horsePattern' x='0' y='0' width='200' height='200' patternUnits='userSpaceOnUse'%3E%3Cpath d='M50 50 Q60 40 70 50 T90 50 Q100 40 110 50' stroke='%23D4AF37' fill='none' stroke-width='1.5' opacity='0.6'/%3E%3Cpath d='M50 100 Q60 90 70 100 T90 100 Q100 90 110 100' stroke='%23D4AF37' fill='none' stroke-width='1.5' opacity='0.6'/%3E%3Cpath d='M50 150 Q60 140 70 150 T90 150 Q100 140 110 150' stroke='%23D4AF37' fill='none' stroke-width='1.5' opacity='0.6'/%3E%3Ccircle cx='30' cy='50' r='2' fill='%23D4AF37' opacity='0.4'/%3E%3Ccircle cx='150' cy='100' r='2' fill='%23D4AF37' opacity='0.4'/%3E%3Ccircle cx='80' cy='150' r='2' fill='%23D4AF37' opacity='0.4'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23horsePattern)'/%3E%3C/svg%3E")`,
          backgroundSize: '300px 300px',
          backgroundRepeat: 'repeat',
        }}
      />
      
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#D4AF37] rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-[#6A0DAD] rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-[#E63946] rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      {/* Golden particle animation */}
      <ParticleBackground />

      {/* Main content */}
      <main className="relative z-[2] container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-6xl mx-auto"
        >
          {/* Hero Section */}
          <motion.section
            variants={itemVariants}
            className="text-center mb-16 mt-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="text-6xl sm:text-8xl mb-6"
            >
              🐴
            </motion.div>
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-[#D4AF37] via-[#E63946] to-[#D4AF37] bg-clip-text text-transparent leading-tight"
            >
              揭開你的 2026 馬年運程密碼
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto"
            >
              結合千年堪輿智慧與 AI 科技，為你量身定制的運勢指南
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="inline-block px-4 py-2 bg-gradient-to-r from-[#6A0DAD] to-[#E63946] rounded-full text-sm text-white mb-8"
            >
              ⏰ 限時體驗：2026 馬年專屬
            </motion.div>
          </motion.section>

          {/* Value Proposition Cards */}
          <motion.section
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
          >
            {[
              {
                icon: "🔮",
                title: "專業堪輿解讀",
                description: "資深玄學經驗加持",
              },
              {
                icon: "🤖",
                title: "AI 精準分析",
                description: "結合五行八字與大數據算法",
              },
              {
                icon: "📊",
                title: "個性化報告",
                description: "針對你的生辰八字量身打造",
              },
            ].map((card, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gradient-to-br from-[#1a0a2e] to-[#16213e] border border-[#D4AF37]/30 rounded-2xl p-6 backdrop-blur-sm shadow-lg hover:shadow-[#D4AF37]/20 hover:shadow-2xl transition-all duration-300"
              >
                <div className="text-4xl mb-4">{card.icon}</div>
                <h3 className="text-xl font-bold text-[#D4AF37] mb-2">
                  {card.title}
                </h3>
                <p className="text-gray-400">{card.description}</p>
              </motion.div>
            ))}
          </motion.section>

          {/* Form Section */}
          <motion.section
            variants={itemVariants}
            className="max-w-2xl mx-auto mb-16"
          >
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-[#1a0a2e]/90 to-[#16213e]/90 backdrop-blur-md border border-[#D4AF37]/30 rounded-3xl p-8 sm:p-12 shadow-2xl"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 bg-gradient-to-r from-[#D4AF37] to-[#E63946] bg-clip-text text-transparent">
                開始你的 2026 運程探索之旅
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Input */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    姓名
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="請輸入你的真實姓名"
                    className={`w-full px-4 py-3 bg-white/10 backdrop-blur-md border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all shadow-lg ${
                      errors.name
                        ? "border-[#E63946]"
                        : "border-[#D4AF37]/30"
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-[#E63946]">{errors.name}</p>
                  )}
                </div>

                {/* Birth Date Input */}
                <div>
                  <label
                    htmlFor="birthDate"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    出生日期
                  </label>
                  <DatePicker
                    id="birthDate"
                    selected={birthDate}
                    onChange={(date: Date | null) => setBirthDate(date)}
                    dateFormat="yyyy年MM月dd日"
                    placeholderText="請選擇出生日期"
                    maxDate={new Date()}
                    minDate={new Date("1950-01-01")}
                    showYearDropdown
                    showMonthDropdown
                    dropdownMode="select"
                    className={`w-full px-4 py-3 bg-white/10 backdrop-blur-md border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition-all shadow-lg ${
                      errors.birthDate
                        ? "border-[#E63946]"
                        : "border-[#D4AF37]/30"
                    }`}
                  />
                  {errors.birthDate && (
                    <p className="mt-1 text-sm text-[#E63946]">
                      {errors.birthDate}
                    </p>
                  )}
                </div>

                {/* CTA Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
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
                  className="w-full py-4 px-6 bg-gradient-to-r from-[#D4AF37] to-[#E63946] text-white text-lg font-bold rounded-lg shadow-lg hover:shadow-[#D4AF37]/50 hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden"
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
                  <span className="relative z-10">🚀</span>
                  <span className="relative z-10">立即開始測算</span>
                </motion.button>
              </form>

              {/* Trust Section */}
              <div className="mt-8 text-center space-y-4">
                <p className="text-sm text-gray-400">
                  已有 <span className="text-[#D4AF37] font-bold">18,234</span>{" "}
                  人獲得專屬運程指引
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                  <span>🔒</span>
                  <span>您的資料絕對保密</span>
                </div>
                <p className="text-xs text-gray-500 mt-4">
                  結合周易、紫微斗數、奇門遁甲三大體系
                </p>
                <p className="text-xs text-gray-500">
                  免費獲取基礎運程，升級可解鎖完整秘笈
                </p>
              </div>
            </motion.div>
          </motion.section>
        </motion.div>
      </main>

      {/* Add animation styles */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
