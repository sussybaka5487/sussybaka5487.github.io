const translations = {
  zh: {
    brandName: "林以晨",
    navAbout: "關於",
    navWork: "事蹟",
    navContact: "聯絡",
    heroEyebrow: "互動設計師 / AI 內容策展人 / 城市觀察者",
    heroTitleA: "林以晨",
    heroTitleB: "把複雜想法變成漂亮體驗。",
    heroIntro: "我喜歡研究人如何理解科技，並把資料、敘事與介面設計混合成令人想停留的數位作品。",
    heroCta: "聯絡我",
    heroSecondary: "瀏覽事蹟",
    statYears: "年跨域設計經驗",
    statProjects: "個互動展演專案",
    statFollowers: "內容社群追蹤",
    statCities: "座城市駐地創作",
    aboutEyebrow: "About Me",
    aboutTitle: "關於我",
    aboutP1: "林以晨是一位虛構的台北創作者，專長是互動式網頁、品牌敘事、AI 視覺資料整理與沉浸式展示。白天在設計顧問公司打造產品原型，晚上經營一份關於未來生活的電子報。",
    aboutP2: "她相信好的介面應該像一段被安排好的散步：方向清楚，但每一步都留有驚喜。",
    workEyebrow: "Milestones",
    workTitle: "事蹟與作品",
    workOneTitle: "策劃「城市資料聲景」互動展",
    workOneText: "將捷運流量、天氣與街區聲音轉換成即時視覺，讓觀眾用手勢操控一座發光的台北。",
    workTwoTitle: "入選亞洲新媒體設計 30 Under 30",
    workTwoText: "以「慢速科技」概念獲選，作品主張讓數位工具更安靜、更有情緒辨識能力。",
    workThreeTitle: "推出 AI 生活策展電子報",
    workThreeText: "每週整理設計、科技、人文與城市靈感，累積超過 19,000 位訂閱者。",
    interestsEyebrow: "Interests",
    interestsTitle: "興趣與專長",
    interestOneTitle: "生成式設計",
    interestOneText: "用演算法、資料與故事線做出不只好看，也能被理解的視覺系統。",
    interestTwoTitle: "夜間攝影",
    interestTwoText: "喜歡拍下雨後城市反光，並把色彩採樣變成網站主題。",
    interestThreeTitle: "展演科技",
    interestThreeText: "研究投影、感測器、WebGL 與現場動線如何一起說故事。",
    contactEyebrow: "Contact",
    contactTitle: "聯絡我",
    contactLead: "歡迎聊聊網站、品牌、AI 內容策展，或只是交換一份好喝咖啡清單。",
    footerText: "© 2026 林以晨。此網站資料皆為虛構示範。"
  },
  en: {
    brandName: "Yichen Lin",
    navAbout: "About",
    navWork: "Milestones",
    navContact: "Contact",
    heroEyebrow: "Interaction Designer / AI Curator / Urban Observer",
    heroTitleA: "Yichen Lin",
    heroTitleB: "Turns complex ideas into beautiful experiences.",
    heroIntro: "I study how people understand technology, then blend data, storytelling, and interface design into digital work that feels worth staying with.",
    heroCta: "Contact Me",
    heroSecondary: "View Work",
    statYears: "years of cross-disciplinary design",
    statProjects: "interactive exhibition projects",
    statFollowers: "content community followers",
    statCities: "cities for residency projects",
    aboutEyebrow: "About Me",
    aboutTitle: "About",
    aboutP1: "Yichen Lin is a fictional Taipei-based creator specializing in interactive websites, brand narratives, AI visual research, and immersive installations. By day, she prototypes products at a design consultancy; by night, she writes a newsletter about future living.",
    aboutP2: "She believes a good interface should feel like a carefully planned walk: clear in direction, but full of small surprises.",
    workEyebrow: "Milestones",
    workTitle: "Work & Highlights",
    workOneTitle: "Curated City Data Soundscape",
    workOneText: "Transformed metro traffic, weather, and neighborhood audio into live visuals, letting visitors control a glowing Taipei with gestures.",
    workTwoTitle: "Named Asia New Media Design 30 Under 30",
    workTwoText: "Selected for her slow technology concept, advocating for calmer digital tools with a stronger sense of emotional context.",
    workThreeTitle: "Launched an AI Lifestyle Newsletter",
    workThreeText: "A weekly digest of design, technology, culture, and urban inspiration with more than 19,000 subscribers.",
    interestsEyebrow: "Interests",
    interestsTitle: "Interests & Skills",
    interestOneTitle: "Generative Design",
    interestOneText: "Using algorithms, data, and story structures to build visual systems that are both beautiful and legible.",
    interestTwoTitle: "Night Photography",
    interestTwoText: "Capturing rainy city reflections and turning color samples into website themes.",
    interestThreeTitle: "Exhibition Technology",
    interestThreeText: "Exploring how projection, sensors, WebGL, and visitor flow can tell a shared story.",
    contactEyebrow: "Contact",
    contactTitle: "Contact",
    contactLead: "Happy to talk websites, brands, AI content curation, or simply trade excellent coffee lists.",
    footerText: "© 2026 Yichen Lin. All profile content is fictional demo data."
  }
};

const root = document.documentElement;
const languageToggle = document.querySelector("#language-toggle");
const languageLabel = document.querySelector("#language-label");
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let language = localStorage.getItem("language") || "zh";
let theme = localStorage.getItem("theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

function applyLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translations[language][key];
  });
  languageLabel.textContent = language === "zh" ? "EN" : "中文";
  localStorage.setItem("language", language);

  if (window.gsap && !reduceMotion) {
    gsap.fromTo("[data-i18n]", { y: 10, opacity: 0.65 }, { y: 0, opacity: 1, duration: 0.42, stagger: 0.012, ease: "power2.out" });
  }
}

function applyTheme(nextTheme) {
  theme = nextTheme;
  root.dataset.theme = theme;
  themeIcon.textContent = theme === "dark" ? "☀" : "☾";
  localStorage.setItem("theme", theme);
}

languageToggle.addEventListener("click", () => {
  applyLanguage(language === "zh" ? "en" : "zh");
});

themeToggle.addEventListener("click", () => {
  applyTheme(theme === "dark" ? "light" : "dark");
});

applyLanguage(language);
applyTheme(theme);

function setupGsap() {
  if (!window.gsap || reduceMotion) {
    document.querySelectorAll(".reveal").forEach((element) => {
      element.style.opacity = 1;
      element.style.transform = "none";
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.to(".reveal", {
    opacity: 1,
    y: 0,
    duration: 0.9,
    stagger: 0.08,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "body",
      start: "top 82%"
    }
  });

  document.querySelectorAll(".section-panel, .stat-card").forEach((panel) => {
    gsap.fromTo(panel, {
      scale: 0.96,
      filter: "blur(10px)"
    }, {
      scale: 1,
      filter: "blur(0px)",
      duration: 0.85,
      ease: "power2.out",
      scrollTrigger: {
        trigger: panel,
        start: "top 88%",
        toggleActions: "play none none reverse"
      }
    });
  });

  gsap.to(".portrait-card", {
    rotateY: 9,
    rotateX: -7,
    y: -18,
    duration: 3.2,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut"
  });

  gsap.to(".hero-title", {
    letterSpacing: "0px",
    duration: 1.1,
    ease: "expo.out"
  });
}

window.addEventListener("load", setupGsap);

const canvas = document.querySelector("#particle-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
let width = 0;
let height = 0;
let pointer = { x: 0, y: 0, active: false };

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const count = Math.min(130, Math.max(56, Math.floor(width * height / 11500)));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.7,
    vy: (Math.random() - 0.5) * 0.7,
    size: Math.random() * 2.4 + 0.8,
    hue: Math.random() > 0.5 ? 204 : 344
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, width, height);
  const isDark = theme === "dark";

  particles.forEach((particle, index) => {
    particle.x += particle.vx;
    particle.y += particle.vy;

    if (pointer.active) {
      const dx = pointer.x - particle.x;
      const dy = pointer.y - particle.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 170) {
        particle.x -= dx * 0.006;
        particle.y -= dy * 0.006;
      }
    }

    if (particle.x < -20) particle.x = width + 20;
    if (particle.x > width + 20) particle.x = -20;
    if (particle.y < -20) particle.y = height + 20;
    if (particle.y > height + 20) particle.y = -20;

    ctx.beginPath();
    ctx.fillStyle = `hsla(${particle.hue}, 100%, ${isDark ? 70 : 45}%, ${isDark ? 0.72 : 0.42})`;
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fill();

    for (let next = index + 1; next < particles.length; next += 1) {
      const other = particles[next];
      const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
      if (distance < 120) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${isDark ? "120, 205, 255" : "0, 113, 227"}, ${1 - distance / 120})`;
        ctx.lineWidth = 0.45;
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(other.x, other.y);
        ctx.stroke();
      }
    }
  });

  requestAnimationFrame(drawParticles);
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("pointermove", (event) => {
  pointer = { x: event.clientX, y: event.clientY, active: true };
});
window.addEventListener("pointerleave", () => {
  pointer.active = false;
});

resizeCanvas();
if (!reduceMotion) {
  drawParticles();
}
