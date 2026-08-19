// ─────────────────────────────────────────────
//  CONFIG — Update these when your token launches
// ─────────────────────────────────────────────
const CONFIG = {
  tokenAddress: "9U7SRJ3aB6SaD7RpPhuFfRmK8GypcXdDUUGvzEtPpump",

  // Optional: DexScreener pair address (overrides tokenAddress for chart)
  dexScreenerPair: "",

  // pump.fun coin page — auto-built from tokenAddress if left empty
  pumpFunUrl: "",

  twitter: "https://x.com/buttbullsol",
  telegram: "https://t.me/buttbullsol",
};

const PLACEHOLDER_CA = "9U7SRJ3aB6SaD7RpPhuFfRmK8GypcXdDUUGvzEtPpump";

function isTokenLive() {
  const addr = CONFIG.tokenAddress;
  return Boolean(addr) && addr !== "9U7SRJ3aB6SaD7RpPhuFfRmK8GypcXdDUUGvzEtPpump";
}

function getChartId() {
  if (CONFIG.dexScreenerPair) return CONFIG.dexScreenerPair;
  return isTokenLive() ? CONFIG.tokenAddress : "";
}

function getPumpFunUrl() {
  if (CONFIG.pumpFunUrl) return CONFIG.pumpFunUrl;
  if (isTokenLive()) return `https://pump.fun/coin/9U7SRJ3aB6SaD7RpPhuFfRmK8GypcXdDUUGvzEtPpump/coin/${CONFIG.tokenAddress}`;
  return "https://pump.fun/coin/9U7SRJ3aB6SaD7RpPhuFfRmK8GypcXdDUUGvzEtPpump";
}

function buildDexScreenerEmbedUrl(id) {
  const params = new URLSearchParams({
    embed: "1",
    loadChartSettings: "0",
    trades: "0",
    tabs: "0",
    info: "0",
    chartLeftToolbar: "0",
    chartDefaultOnMobile: "1",
    chartTheme: "dark",
    chartStyle: "1",
    chartType: "usd",
    interval: "15",
  });
  return `https://dexscreener.com/solana/9U7SRJ3aB6SaD7RpPhuFfRmK8GypcXdDUUGvzEtPpump/${id}?${params.toString()}`;
}

function initContract() {
  const display = document.getElementById("ca-display");
  const copyBtn = document.getElementById("copy-ca");
  const toast = document.getElementById("copy-toast");
  const address = isTokenLive() ? CONFIG.tokenAddress : PLACEHOLDER_CA;

  display.textContent = address;

  copyBtn.addEventListener("click", async () => {
    if (!isTokenLive()) {
      toast.textContent = "Token address not set yet!";
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2500);
      return;
    }

    try {
      await navigator.clipboard.writeText(CONFIG.tokenAddress);
      copyBtn.classList.add("copied");
      copyBtn.querySelector("span").textContent = "Copied!";
      toast.textContent = "Contract address copied!";
      toast.classList.add("show");

      setTimeout(() => {
        copyBtn.classList.remove("copied");
        copyBtn.querySelector("span").textContent = "Copy";
        toast.classList.remove("show");
      }, 2500);
    } catch {
      toast.textContent = "Copy failed — select and copy manually.";
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2500);
    }
  });
}

function initChart() {
  const iframe = document.getElementById("dexscreener-embed");
  const placeholder = document.getElementById("chart-placeholder");
  const link = document.getElementById("dexscreener-link");
  const chartId = getChartId();

  if (!chartId) {
    iframe.classList.add("hidden");
    placeholder.classList.remove("hidden");
    link.href = "https://dexscreener.com/solana/9U7SRJ3aB6SaD7RpPhuFfRmK8GypcXdDUUGvzEtPpump";
    link.textContent = "Browse Solana pairs on DexScreener →";
    return;
  }

  iframe.src = buildDexScreenerEmbedUrl(chartId);
  link.href = `https://dexscreener.com/solana/9U7SRJ3aB6SaD7RpPhuFfRmK8GypcXdDUUGvzEtPpump/${chartId}`;
}

function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });

  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initMemeLightbox() {
  const lightbox = document.getElementById("meme-lightbox");
  const lightboxImg = document.getElementById("meme-lightbox-img");
  const closeBtn = lightbox.querySelector(".meme-lightbox-close");

  function openMeme(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeMeme() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".meme-card").forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      openMeme(card.dataset.meme || img.src, img.alt);
    });
  });

  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeMeme();
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeMeme();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeMeme();
  });
}

function initSocialLinks() {
  const pumpUrl = getPumpFunUrl();

  document.querySelectorAll("[data-pumpfun]").forEach((el) => {
    el.href = pumpUrl;
  });

  document.querySelectorAll("[data-telegram]").forEach((el) => {
    el.href = CONFIG.telegram;
  });

  document.querySelectorAll("[data-twitter]").forEach((el) => {
    el.href = CONFIG.twitter;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initContract();
  initChart();
  initNav();
  initSocialLinks();
  initMemeLightbox();
});
