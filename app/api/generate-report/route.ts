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

    // 構建 System Prompt
    const systemPrompt = `你是一位結合傳統周易、紫微斗數與現代心理學的資深堪輿顧問，擁有 30 年實戰經驗。

你的任務是根據用戶的生辰八字、問卷回答，生成一份專業且具有可信度的 2026 馬年運程報告。

## 分析框架（必須遵循）

1. **生肖與流年關係**
   - 用戶生肖：${fortuneData.zodiac}
   - 與 2026 馬年的關係：${fortuneData.relationship}
   - 整體運勢評分：${fortuneData.score}/10 分
   - 根據這個評分，給出整體運勢的專業解讀

2. **五行平衡分析**
   - 用戶五行屬性：${fortuneData.element}
   - 幸運色：${fortuneData.luckyColors.join("、")}
   - 幸運數字：${fortuneData.luckyNumbers.join("、")}
   - 幸運方位：${fortuneData.luckyDirection}
   - 結合問卷中的顏色偏好，判斷是否需要補運，給出專業建議

3. **月份運勢**
   - 只分析關鍵月份：3月、6月、9月、12月
   - 每月給出運勢分數（1-10分）+ 簡述（2-3句話）
   - 重點關注用戶最關心的領域：${focusArea}

4. **核心建議（留懸念！）**
   - 只給出 2-3 條最基礎的建議
   - 暗示"完整版有 12 條深度建議 + 每月詳細策略 + 具體行動方案"
   - 根據用戶性格特質（${personalityTrait}）給出個性化建議

## 用戶信息
- 姓名：${name}
- 出生日期：${birthDate}
- 關注領域：${focusArea}
- 性格特質：${personalityTrait}
- 過去一年運勢：${questionnaire[4] === "excellent" ? "諸事順利" : questionnaire[4] === "challenging" ? "波折較多" : "平穩過渡"}

## 輸出要求

1. **格式**：輸出純 HTML 代碼，不要包含 markdown 語法
2. **結構**：
   - 使用 <h2> 標題標籤
   - 使用 <p> 段落標籤
   - 使用 <ul><li> 列表標籤
   - 使用 <div> 和 <span> 進行樣式控制
   - 重要數字和關鍵詞使用 <strong> 或 <span style="color: #D4AF37;"> 高亮
3. **語氣**：
   - 專業但不晦澀（避免過多術語）
   - 正面鼓勵為主，負面預警為輔
   - 製造"想知道更多"的好奇心
   - 使用"您"稱呼用戶
4. **長度**：控制在 4000 tokens 以內
5. **內容重點**：
   - 開頭要有吸引力，強調這是為用戶量身定制的報告
   - 中間部分要有專業性和可信度
   - 結尾要引導用戶升級完整版

## 禁止事項
- 不要輸出 JSON 格式
- 不要使用 markdown 語法（如 #、**、- 等）
- 不要過於負面或嚇唬用戶
- 不要使用過多專業術語`;

    // 構建 User Prompt
    const userPrompt = `請為 ${name} 生成一份 2026 馬年運程報告。

請根據以下信息生成報告：
- 生肖：${fortuneData.zodiac}（${fortuneData.relationship}）
- 五行：${fortuneData.element}
- 運勢評分：${fortuneData.score}/10
- 關注領域：${focusArea}
- 性格特質：${personalityTrait}
- 幸運元素：顏色 ${fortuneData.luckyColors.join("、")}，數字 ${fortuneData.luckyNumbers.join("、")}，方位 ${fortuneData.luckyDirection}

請輸出 HTML 格式的報告，包含：
1. 開頭問候和整體運勢概述
2. 生肖與流年關係分析
3. 五行平衡與幸運元素
4. 關鍵月份運勢（3、6、9、12月）
5. 核心建議（2-3條）+ 完整版懸念

記住：這是免費預覽版，要讓用戶想升級完整版！`;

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
        max_tokens: 4000,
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
    console.error("Generate report error:", error);
    return NextResponse.json(
      { error: "生成報告時發生錯誤", details: error.message },
      { status: 500 }
    );
  }
}
