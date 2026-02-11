// 玄學計算工具函數

export interface FortuneData {
  zodiac: string; // 生肖
  element: string; // 五行屬性
  relationship: string; // 與馬年的關係
  score: number; // 運勢評分 1-10
  luckyColors: string[]; // 幸運色
  luckyNumbers: number[]; // 幸運數字
  luckyDirection: string; // 幸運方位
}

// 生肖對照表（根據出生年份）
const zodiacMap: Record<number, string> = {
  0: "猴", 1: "雞", 2: "狗", 3: "豬", 4: "鼠", 5: "牛",
  6: "虎", 7: "兔", 8: "龍", 9: "蛇", 10: "馬", 11: "羊"
};

// 五行對照表（根據出生年份末位數）
const elementMap: Record<number, string> = {
  0: "金", 1: "金", 2: "水", 3: "水", 4: "木", 5: "木",
  6: "火", 7: "火", 8: "土", 9: "土"
};

// 生肖與馬年的關係（2026年是馬年）
const horseRelationships: Record<string, { relation: string; score: number }> = {
  "馬": { relation: "本命年，值太歲", score: 6 },
  "鼠": { relation: "相沖，沖太歲", score: 4 },
  "牛": { relation: "相害，害太歲", score: 5 },
  "虎": { relation: "三合，大吉", score: 9 },
  "兔": { relation: "相合，小吉", score: 7 },
  "龍": { relation: "相合，小吉", score: 7 },
  "蛇": { relation: "相合，小吉", score: 7 },
  "羊": { relation: "六合，大吉", score: 9 },
  "猴": { relation: "相合，小吉", score: 7 },
  "雞": { relation: "相合，小吉", score: 7 },
  "狗": { relation: "三合，大吉", score: 9 },
  "豬": { relation: "相合，小吉", score: 7 }
};

// 五行幸運色對照
const elementLuckyColors: Record<string, string[]> = {
  "金": ["白色", "金色", "銀色"],
  "木": ["綠色", "青色", "翠色"],
  "水": ["藍色", "黑色", "深藍"],
  "火": ["紅色", "紫色", "粉色"],
  "土": ["黃色", "褐色", "咖啡色"]
};

// 五行幸運數字對照
const elementLuckyNumbers: Record<string, number[]> = {
  "金": [4, 9, 14],
  "木": [3, 8, 13],
  "水": [1, 6, 11],
  "火": [2, 7, 12],
  "土": [5, 10, 15]
};

// 五行幸運方位對照
const elementLuckyDirections: Record<string, string> = {
  "金": "西方",
  "木": "東方",
  "水": "北方",
  "火": "南方",
  "土": "中央/西南"
};

/**
 * 計算生肖
 */
export function calculateZodiac(birthDate: string): string {
  const date = new Date(birthDate);
  const year = date.getFullYear();
  // 生肖年份從立春開始，簡化處理：以農曆新年為界
  // 這裡簡化為：1900年為鼠年（index 4），每12年一循環
  const baseYear = 1900;
  const zodiacIndex = (year - baseYear) % 12;
  return zodiacMap[zodiacIndex] || "未知";
}

/**
 * 計算五行屬性
 */
export function calculateElement(birthDate: string): string {
  const date = new Date(birthDate);
  const year = date.getFullYear();
  const lastDigit = year % 10;
  return elementMap[lastDigit] || "未知";
}

/**
 * 計算與馬年的關係和運勢評分
 */
export function calculateHorseRelationship(zodiac: string): { relation: string; score: number } {
  return horseRelationships[zodiac] || { relation: "相合，小吉", score: 7 };
}

/**
 * 根據問卷答案調整運勢評分
 */
export function adjustScoreByQuestionnaire(
  baseScore: number,
  questionnaire: Record<number, string>
): number {
  let adjustedScore = baseScore;

  // 問題4：過去一年運勢
  const q4Answer = questionnaire[4];
  if (q4Answer === "excellent") {
    adjustedScore += 1;
  } else if (q4Answer === "challenging") {
    adjustedScore -= 1;
  }

  // 確保分數在 1-10 範圍內
  return Math.max(1, Math.min(10, adjustedScore));
}

/**
 * 計算完整的運勢數據
 */
export function calculateFortuneData(
  birthDate: string,
  questionnaire: Record<number, string>
): FortuneData {
  const zodiac = calculateZodiac(birthDate);
  const element = calculateElement(birthDate);
  const relationship = calculateHorseRelationship(zodiac);
  const baseScore = relationship.score;
  const adjustedScore = adjustScoreByQuestionnaire(baseScore, questionnaire);

  // 根據問卷問題2（顏色偏好）判斷是否需要補運
  const q2Answer = questionnaire[2];
  let luckyColors = [...elementLuckyColors[element]];
  
  // 如果用戶選擇的顏色與五行不匹配，可能需要補運
  const colorElementMap: Record<string, string> = {
    "fire": "火",
    "wood": "木",
    "water": "水",
    "metal": "金",
    "earth": "土"
  };
  
  if (q2Answer && colorElementMap[q2Answer] !== element) {
    // 添加補運顏色
    luckyColors.push(...elementLuckyColors[colorElementMap[q2Answer] || "火"]);
  }

  return {
    zodiac,
    element,
    relationship: relationship.relation,
    score: adjustedScore,
    luckyColors: luckyColors.slice(0, 3), // 只取前3個
    luckyNumbers: elementLuckyNumbers[element] || [8, 9, 10],
    luckyDirection: elementLuckyDirections[element] || "中央"
  };
}

/**
 * 根據問卷答案獲取關注領域
 */
export function getFocusArea(questionnaire: Record<number, string>): string {
  const q1Answer = questionnaire[1];
  const areaMap: Record<string, string> = {
    "career": "事業發展",
    "wealth": "財富增長",
    "love": "感情姻緣",
    "health": "健康平安"
  };
  return areaMap[q1Answer] || "整體運勢";
}

/**
 * 根據問卷答案獲取性格特質
 */
export function getPersonalityTrait(questionnaire: Record<number, string>): string {
  const q3Answer = questionnaire[3];
  const traitMap: Record<string, string> = {
    "action": "行動派，雷厲風行",
    "thinker": "思考型，謀定後動",
    "creative": "創意型，天馬行空",
    "social": "社交型，人緣極佳"
  };
  return traitMap[q3Answer] || "穩重務實";
}
