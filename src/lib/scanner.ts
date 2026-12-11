type ValidationError = "empty" | "short" | "long" | "invalidUrl";
type Signal = "http" | "shortener" | "disguised" | "prompt" | "urgent" | "download";

export type ScanResult = {
  level: "low" | "medium" | "high";
  signals: Signal[];
};

const shorteners = new Set(["bit.ly", "tinyurl.com", "t.co", "cutt.ly", "is.gd", "ow.ly", "buff.ly"]);
const webLink = /https?:\/\/[^\s<>"“”]+|(?:[\p{L}\d-]+\.)+[\p{L}]{2,63}(?::\d+)?(?:[/?#][^\s<>"“”]*)?/giu;

function parseWebAddress(address: string) {
  const cleaned = address.replace(/[.,!?;)}]+$/, "");
  try {
    const url = new URL(/^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`);
    if (url.hostname.includes(".") || url.hostname.startsWith("[")) return url;
  } catch {
    return undefined;
  }
}

export function validateInput(value: string): ValidationError | undefined {
  const input = value.trim();
  if (!input) return "empty";
  if (input.length > 2000) return "long";
  if (/^https?:\/\/(?:\s|$)/i.test(input)) return "invalidUrl";

  if (!/\s/u.test(input)) {
    const hasScheme = /^[a-z][a-z\d+.-]*:/i.test(input) && !/^[^/:]+:\d+(?:[/?#]|$)/.test(input);
    const looksLikeAddress = hasScheme || /[\p{L}\d-]+\.[\p{L}]{2,}/iu.test(input);
    if (looksLikeAddress && ((hasScheme && !/^https?:\/\/[^/]/i.test(input)) || !parseWebAddress(input))) return "invalidUrl";
    return looksLikeAddress ? undefined : "short";
  }
  if (input.length < 8) return "short";
}

export function analyzeInput(input: string): ScanResult {
  const signals = new Map<Signal, number>();

  for (const match of input.matchAll(webLink)) {
    const url = parseWebAddress(match[0]);
    if (!url) continue;
    const host = url.hostname.replace(/^www\./, "").replace(/\.$/, "");
    if (url.protocol === "http:") signals.set("http", 1);
    if (shorteners.has(host)) signals.set("shortener", 2);
    if (url.username || url.password || /^\d+(?:\.\d+){3}$|^\[|(?:^|\.)xn--/i.test(host)) signals.set("disguised", 3);
    if (/\.(?:exe|scr|msi|apk|bat|cmd|ps1|js|zip)$/i.test(url.pathname)) signals.set("download", 2);
  }

  if (/login|log[ -]?in|sign[ -]?in|verif(?:y|ication)|password|payment|hesab|təsdiq|parol|ödəniş/iu.test(input)) signals.set("prompt", 1);
  if (/immediately|urgent|act now|today|24 hours?|dərhal|təcili|bu gün|24 saat/iu.test(input)) signals.set("urgent", 1);

  const score = Array.from(signals.values()).reduce((total, weight) => total + weight, 0);
  return { level: score >= 3 ? "high" : score >= 1 ? "medium" : "low", signals: [...signals.keys()] };
}
