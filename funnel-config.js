/**
 * 全站轉單漏斗唯一設定檔（改這 1 個檔案，copy.html / audit.html / disclosure.html 全站自動同步）
 * =========================================================================================
 * 上線前只需把下方 4 個欄位換成你的真實參數：
 *   1. bitgetInviteCode   -> 你的 Bitget 專屬推薦碼
 *   2. bitgetRegisterUrl  -> 你的 Bitget 合夥人專屬註冊連結
 *   3. discordInviteUrl   -> 你的 Discord 社群永久邀請連結
 *   4. telegramGroupUrl   -> 你的 Telegram 頻道/群組連結（與審核窗口帳號 telegramVerifyHandle）
 */
window.FUNNEL_CONFIG = {
  brandName: "鏈上查帳室",
  brandSub: "真實數據回測驗屍 × 鏈上透明查帳",

  // ---- Bitget 50% 合夥人返佣與私域帶單設定 ----
  exchangeName: "Bitget",
  bitgetInviteCode: "ALPHA20",                           // TODO: 換成你的真實 Bitget 優惠碼
  bitgetRegisterUrl: "https://partner.bitget.com/bg/ALPHA20", // TODO: 換成你的真實 Bitget 註冊連結
  partnerTotalTierPct: "50%",                            // 你的合夥人總額度（僅用於利益揭露透明說明）
  userFeeRebatePct: "20%",                               // 撥給觀眾的永久手續費自動減免/返現比例（依後台實際設定填寫）
  minCopyCapitalUsdt: 200,                               // 建議最低跟單本金（保護私域 100 席名額、避免最小下單精度漏單）
  privateSlotsTotal: 100,                                // Bitget 私域帶單單一項目官方預設名額上限
  privateSlotsRemaining: 62,                             // 目前剩餘可核發席次（可依後台實際剩餘名額手動更新）
  creatorCoInvestUsdt: 1000,                             // 頻道主同池真錢陪跑本金 (USDT)

  // ---- Discord & Telegram 雙軌審核/社群入口 ----
  discordInviteUrl: "https://discord.gg/alpha-autopsy",  // TODO: 換成你的真實 Discord 邀請連結
  telegramGroupUrl: "https://t.me/alpha_autopsy_tw",     // TODO: 換成你的真實 Telegram 群組連結
  telegramVerifyHandle: "@alpha_autopsy_admin"           // TODO: 換成你的 TG 審核管理員或審核 Bot 帳號
};
