/**
 * 全站轉單漏斗唯一設定檔 & 雙語切換引擎
 * （改這 1 個檔案，copy.html / audit.html / disclosure.html 全站自動同步）
 * =========================================================================================
 * 上線前只需把下方真實商業參數替換即可：
 *   1. bitgetInviteCode / bitgetRegisterUrl -> Bitget 合夥人推薦碼與註冊連結
 *   2. hlReferralCode / hlReferralUrl       -> Hyperliquid 官方 4% 手續費折扣推薦連結
 *   3. onchainCopyBotUrl                    -> 鏈上自動跟單 Bot (20%~35% 返佣) 推廣連結
 *   4. discordInviteUrl / telegramGroupUrl  -> Discord 與 Telegram 雙語社群與審核入口
 */
window.FUNNEL_CONFIG = {
  brandName: "鏈上查帳室",
  brandNameEn: "On-Chain Autopsy Lab",
  brandSub: "真實數據回測驗屍 × 鏈上透明查帳",
  brandSubEn: "Fee-Adjusted Strategy Autopsy × Live On-Chain Audit",

  // ---- 1. Bitget 50% 合夥人返佣、私域帶單與門檻設定 ----
  exchangeName: "Bitget",
  bitgetInviteCode: "ALPHA20",                                  // TODO: 換成你的真實 Bitget 優惠碼
  bitgetRegisterUrl: "https://partner.bitget.com/bg/ALPHA20",   // TODO: 換成你的真實 Bitget 註冊連結
  partnerTotalTierPct: "50%",                                   // 合夥人總額度（僅用於利益揭露透明說明）
  userFeeRebatePct: "20%",                                      // 撥給觀眾的永久手續費自動減免/返現比例
  userFeeRebateRate: 0.20,                                      // 計算機退佣比例數值 (0.20 = 20%)
  minCopyCapitalUsdt: "1,000~2,000",                            // 私域跟單建議門檻（保護 100 席名額、防最小下單精度漏單）
  privateSlotsTotal: 100,                                       // Bitget 私域帶單單一項目官方預設名額上限
  privateSlotsRemaining: 62,                                    // 目前剩餘可核發席次（依後台實際剩餘名額更新）
  creatorCoInvestUsdt: "1,000",                                 // 頻道主同池真錢陪跑本金 (USDT)

  // ---- 2. 老手 / 量化 API 大戶「免跟單・純退佣」VIP 通道參數 ----
  vipMonthlyVolThresholdUsdt: 1000000,                          // 月交易量達此門檻自動高亮 VIP 大戶通道 ($1M USDT)
  vipMinCapitalUsdt: "10,000",                                  // 自營老手 / API 量化大戶參考本金門檻 (USDT)
  defaultTakerFeePct: 0.05,                                     // 計算機預設主流交易所永續合約 Taker 費率 (%)

  // ---- 3. 鏈上免 KYC 雙出口抽成設定（Hyperliquid 折扣 + 鏈上跟單 Bot） ----
  hlReferralCode: "ALPHA4",                                     // TODO: 換成你的真實 Hyperliquid 推薦碼
  hlReferralUrl: "https://app.hyperliquid.xyz/join/ALPHA4",     // TODO: 換成你的真實 Hyperliquid 4% 折扣連結
  hlUserDiscountPct: "4%",                                      // Hyperliquid 推薦碼提供給用戶之官方手續費折扣
  onchainCopyBotName: "HyperCopy Bot",                          // 鏈上自動跟單 Bot 名稱（如 Copin / PvP / TG Copy Bot）
  onchainCopyBotUrl: "https://t.me/HyperCopyBot?start=ref_alpha", // TODO: 換成你的真實鏈上跟單 Bot 20%~35% 返佣連結
  onchainBotRebateTierPct: "20%~35%",                           // 鏈上跟單 Bot 推廣分潤比例區間（用於透明揭露）

  // ---- 4. Discord & Telegram 雙軌審核 / 雙語社群入口 ----
  discordInviteUrl: "https://discord.gg/alpha-autopsy",         // TODO: 換成你的真實 Discord 邀請連結
  telegramGroupUrl: "https://t.me/alpha_autopsy_tw",            // TODO: 換成你的真實 Telegram 繁中群組連結
  telegramGroupUrlEn: "https://t.me/alpha_autopsy_global",      // TODO: 換成你的真實 Telegram 英文群組連結（可與主群相同）
  telegramVerifyHandle: "@alpha_autopsy_admin"                  // TODO: 換成你的 TG 審核管理員 / VIP 大戶對接窗口帳號
};

/**
 * 同網域中英雙語切換核心 (`?lang=zh` / `?lang=en` + localStorage + navigator.language 自動偵測)
 */
(function () {
  const STORAGE_KEY = "1of10_funnel_lang";
  let currentLang = "zh";
  let activeDictEn = {};
  let zhTitleCache = "";
  const listeners = [];

  function normalizeLang(raw) {
    if (!raw) return null;
    const s = String(raw).trim().toLowerCase();
    if (s.startsWith("en")) return "en";
    if (s.startsWith("zh")) return "zh";
    return null;
  }

  function detectInitialLang() {
    try {
      const q = new URLSearchParams(window.location.search).get("lang");
      const fromUrl = normalizeLang(q);
      if (fromUrl) {
        try { localStorage.setItem(STORAGE_KEY, fromUrl); } catch (_) {}
        return fromUrl;
      }
    } catch (_) {}
    try {
      const saved = normalizeLang(localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (_) {}
    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || "zh";
    return normalizeLang(nav) || "en";
  }

  currentLang = detectInitialLang();

  function applyConfigValues(lang) {
    const cfg = window.FUNNEL_CONFIG || {};
    document.querySelectorAll("[data-cfg]").forEach((el) => {
      const key = el.getAttribute("data-cfg");
      const enKey = key + "En";
      const val = (lang === "en" && cfg[enKey] !== undefined && cfg[enKey] !== "") ? cfg[enKey] : cfg[key];
      if (val !== undefined && val !== "") {
        el.textContent = val;
      }
    });
  }

  function syncUrlAndLinks(lang) {
    try {
      const u = new URL(window.location.href);
      u.searchParams.set("lang", lang);
      window.history.replaceState(null, "", u.pathname + u.search + u.hash);
    } catch (_) {}

    document.querySelectorAll('a[href]').forEach((a) => {
      const raw = a.getAttribute("href") || "";
      if (!/^\.\/(copy|audit|disclosure)\.html(\b|$|[?#])/.test(raw)) return;
      const hashIdx = raw.indexOf("#");
      const baseAndQuery = hashIdx >= 0 ? raw.slice(0, hashIdx) : raw;
      const hash = hashIdx >= 0 ? raw.slice(hashIdx) : "";
      const qIdx = baseAndQuery.indexOf("?");
      const basePath = qIdx >= 0 ? baseAndQuery.slice(0, qIdx) : baseAndQuery;
      const params = new URLSearchParams(qIdx >= 0 ? baseAndQuery.slice(qIdx + 1) : "");
      params.set("lang", lang);
      a.setAttribute("href", basePath + "?" + params.toString() + hash);
    });
  }

  function updateToggleButtons(lang) {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const target = btn.getAttribute("data-lang-btn");
      const active = target === lang;
      btn.className = active
        ? "px-2 py-1 rounded-lg bg-emerald-500 text-slate-950 font-black text-[11px] transition"
        : "px-2 py-1 rounded-lg text-slate-400 hover:text-white font-bold text-[11px] transition";
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function renderDom(lang) {
    document.documentElement.lang = lang === "en" ? "en" : "zh-Hant";
    if (!zhTitleCache) zhTitleCache = document.title;
    if (lang === "en" && activeDictEn.__title) {
      document.title = activeDictEn.__title;
    } else if (zhTitleCache) {
      document.title = zhTitleCache;
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (el.dataset.zhCache === undefined) {
        el.dataset.zhCache = el.innerHTML;
      }
      if (lang === "en" && activeDictEn[key] !== undefined) {
        el.innerHTML = activeDictEn[key];
      } else {
        el.innerHTML = el.dataset.zhCache;
      }
    });

    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const key = el.getAttribute("data-i18n-ph");
      if (el.dataset.zhPh === undefined) {
        el.dataset.zhPh = el.getAttribute("placeholder") || "";
      }
      if (lang === "en" && activeDictEn[key] !== undefined) {
        el.setAttribute("placeholder", activeDictEn[key]);
      } else {
        el.setAttribute("placeholder", el.dataset.zhPh);
      }
    });

    applyConfigValues(lang);
    updateToggleButtons(lang);
    syncUrlAndLinks(lang);
    listeners.forEach((fn) => {
      try { fn(lang); } catch (_) {}
    });
  }

  window.FUNNEL_I18N = {
    getLang: function () { return currentLang; },
    t: function (zhStr, enStr) { return currentLang === "en" ? enStr : zhStr; },
    setLang: function (lang) {
      const next = normalizeLang(lang) || "zh";
      currentLang = next;
      try { localStorage.setItem(STORAGE_KEY, next); } catch (_) {}
      renderDom(next);
    },
    toggleLang: function () {
      this.setLang(currentLang === "en" ? "zh" : "en");
    },
    initPage: function (dictEn, onChange) {
      activeDictEn = dictEn || {};
      if (typeof onChange === "function") listeners.push(onChange);
      document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
        if (btn.dataset.boundLang) return;
        btn.dataset.boundLang = "1";
        btn.addEventListener("click", () => this.setLang(btn.getAttribute("data-lang-btn")));
      });
      renderDom(currentLang);
    },
    getCommunityUrl: function (channel) {
      const cfg = window.FUNNEL_CONFIG || {};
      if (channel === "discord") return cfg.discordInviteUrl || "";
      if (currentLang === "en" && cfg.telegramGroupUrlEn) return cfg.telegramGroupUrlEn;
      return cfg.telegramGroupUrl || "";
    },
    applyConfigValues: function () {
      applyConfigValues(currentLang);
    }
  };
})();
