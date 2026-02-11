# API 設置說明

## DeepSeek API Key 設置

1. 在項目根目錄創建 `.env.local` 文件
2. 添加以下內容：

```
DEEPSEEK_API_KEY=your_actual_api_key_here
```

3. 獲取 API Key：
   - 訪問 https://platform.deepseek.com/
   - 註冊/登錄賬號
   - 在 API Keys 頁面創建新的 API Key
   - 將 API Key 複製到 `.env.local` 文件中

4. 重啟開發服務器：
   ```bash
   npm run dev
   ```

## 注意事項

- `.env.local` 文件已添加到 `.gitignore`，不會被提交到 Git
- 請妥善保管您的 API Key，不要分享給他人
- API Key 有使用限制，請注意用量
