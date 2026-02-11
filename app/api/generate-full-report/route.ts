import { NextRequest, NextResponse } from "next/server";
import {
  calculateFortuneData,
  getFocusArea,
  getPersonalityTrait,
} from "@/lib/fortune-calculator";

// DeepSeek API 配置
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY || "";
const DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, birthDate, email, questionnaire } = body;

    // 驗證必要字段
    if (!name || !birthDate || !email || !questionnaire) {
      return NextResponse.json(
        { error: "缺少必要字段" },
        { status: 400 }
      );
    }

    // 計算玄學數據
    const fortuneData = calculateFortuneData(birthDate, questionnaire);
    const focusArea = getFocusArea(questionnaire);
    const personalityTrait = getPersonalityTrait(questionnaire);

    // 構建完整版 System Prompt
    const systemPrompt = `你是一位結合傳統周易、紫微斗數與現代心理學的資深堪輿顧問，擁有 30 年實戰經驗。

你的任務是根據用戶的生辰八字、問卷回答，生成一份專業、詳細且具有可信度的 2026 馬年完整版運程報告。

## 分析框架（必須嚴格遵循）

### 1. 深度剖析（開篇）
- 用戶生肖：${fortuneData.zodiac}
- 與 2026 馬年的關係：${fortuneData.relationship}
- 整體運勢評分：${fortuneData.score}/10 分
- 五行屬性：${fortuneData.element}
- 性格特質：${personalityTrait}
- 關注領域：${focusArea}

**要求**：用 300-400 字深度分析用戶的整體運勢格局，結合生肖、五行、性格特質，給出專業且易懂的解讀。

### 2. 12 個月逐月詳解（核心內容）
必須包含所有 12 個月（1-12月），每個月需要：
- **月份標題**：如"2026年1月運勢"
- **運勢評分**：1-10 分
- **整體概述**：100-150 字
- **關鍵日期**：標註該月的重要日期（如：1月15日、1月28日等，至少2-3個具體日期）
- **注意事項**：該月需要特別注意的事項
- **行動建議**：該月的具體行動建議

**格式要求**：每個月用 <h3> 標籤，內容用 <p> 和 <ul><li> 標籤組織。

### 3. 四大領域深度分析（每個領域 500+ 字）

必須包含以下四個領域的詳細分析：

#### 3.1 事業發展
- 2026 年事業運勢總體評估
- 適合的職業方向
- 升職、創業、跳槽的最佳時機
- 職場人際關係建議
- 具體行動方案

#### 3.2 財富增長
- 2026 年財運總體評估
- 投資理財建議
- 適合的投資方向
- 財運高峰期和低谷期
- 具體理財策略

#### 3.3 感情姻緣
- 2026 年感情運勢總體評估
- 單身者：桃花運、戀愛時機
- 有伴者：關係發展、婚姻運勢
- 人際關係建議
- 具體行動建議

#### 3.4 健康平安
- 2026 年健康運勢總體評估
- 需要特別注意的健康問題
- 適合的運動和養生方式
- 心理健康建議
- 家人健康關懷

**要求**：每個領域必須至少 500 字，內容要具體、實用、專業。

### 4. 專屬吉祥物建議
根據用戶的生肖（${fortuneData.zodiac}）和五行（${fortuneData.element}），推薦：
- 適合的吉祥物（如：擺件、飾品、圖案等）
- 擺放位置和方向
- 使用時機
- 注意事項

### 5. 幸運元素總結
- 幸運色：${fortuneData.luckyColors.join("、")}
- 幸運數字：${fortuneData.luckyNumbers.join("、")}
- 幸運方位：${fortuneData.luckyDirection}
- 如何運用這些幸運元素

## 輸出要求

1. **格式**：輸出純 HTML 代碼，不要包含 markdown 語法
2. **結構**：
   - 使用 <h2> 作為大標題（深度剖析、12個月運勢、四大領域等）
   - 使用 <h3> 作為小標題（月份、領域名稱）
   - 使用 <p> 段落標籤
   - 使用 <ul><li> 列表標籤
   - 使用 <div> 和 <span> 進行樣式控制
   - 重要數字和關鍵詞使用 <strong> 或 <span style="color: #D4AF37;"> 高亮
   - 關鍵日期使用 <span style="background: rgba(212, 175, 55, 0.2); padding: 2px 6px; border-radius: 4px;"> 標註
3. **語氣**：
   - 專業但不晦澀（避免過多術語）
   - 正面鼓勵為主，負面預警為輔
   - 使用"您"稱呼用戶
   - 內容要具體、實用、可操作
4. **長度**：控制在 6000 tokens 以內
5. **內容重點**：
   - 開頭要有吸引力，強調這是為用戶量身定制的完整版報告
   - 每個部分都要有深度和專業性
   - 結尾要有總結和祝福

## 禁止事項
- 不要輸出 JSON 格式
- 不要使用 markdown 語法（如 #、**、- 等）
- 不要過於負面或嚇唬用戶
- 不要使用過多專業術語
- 不要遺漏任何要求的內容部分`;

    // 構建 User Prompt
    const userPrompt = `請為 ${name} 生成一份 2026 馬年完整版運程報告。

請根據以下信息生成報告：
- 姓名：${name}
- 出生日期：${birthDate}
- 生肖：${fortuneData.zodiac}（${fortuneData.relationship}）
- 五行：${fortuneData.element}
- 運勢評分：${fortuneData.score}/10
- 關注領域：${focusArea}
- 性格特質：${personalityTrait}
- 幸運元素：顏色 ${fortuneData.luckyColors.join("、")}，數字 ${fortuneData.luckyNumbers.join("、")}，方位 ${fortuneData.luckyDirection}
- 問卷答案：${JSON.stringify(questionnaire)}

請輸出 HTML 格式的完整版報告，必須包含：
1. 深度剖析（300-400字）
2. 12 個月逐月詳解（每個月包含評分、概述、關鍵日期、注意事項、行動建議）
3. 四大領域深度分析（事業、財富、感情、健康，每個領域500+字）
4. 專屬吉祥物建議
5. 幸運元素總結

記住：這是完整付費版報告，內容要詳細、專業、實用！`;

    // 檢查 API Key
    if (!DEEPSEEK_API_KEY || DEEPSEEK_API_KEY === "your_deepseek_api_key_here") {
      return NextResponse.json(
        { error: "請設置 DEEPSEEK_API_KEY 環境變數" },
        { status: 500 }
      );
    }

    // 調用 DeepSeek API
    const response = await fetch(DEEPSEEK_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          {
            role: "user",
            content: userPrompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 6000,
        stream: false,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("DeepSeek API Error:", errorData);
      return NextResponse.json(
        { error: "AI 生成報告失敗", details: errorData },
        { status: response.status }
      );
    }

    const data = await response.json();
    const reportHtml = data.choices?.[0]?.message?.content || "";

    if (!reportHtml) {
      return NextResponse.json(
        { error: "AI 未返回報告內容" },
        { status: 500 }
      );
    }

    // 返回報告 HTML
    return NextResponse.json({
      success: true,
      report: reportHtml,
      fortuneData: {
        zodiac: fortuneData.zodiac,
        element: fortuneData.element,
        score: fortuneData.score,
        luckyColors: fortuneData.luckyColors,
        luckyNumbers: fortuneData.luckyNumbers,
        luckyDirection: fortuneData.luckyDirection,
      },
    });
  } catch (error: any) {
    console.error("Generate full report error:", error);
    return NextResponse.json(
      { error: "生成報告時發生錯誤", details: error.message },
      { status: 500 }
    );
  }
}
