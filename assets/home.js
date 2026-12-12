
const CS = (() => {
 
  const TEXT = {
  "en": {
    "nHome": "Home",
    "nLearn": "Learn",
    "nThreat": "Threats",
    "nCheck": "Scam Checker",
    "nSim": "Simulator",
    "nQuiz": "Quiz",
    "nHelp": "Help Now",
    "nAbout": "About",
    "start": "Get Started",
    "close": "Close",
    "wTitle": "Welcome to CyberSafe",
    "wName": "Your name (optional)",
    "wGo": "Start Learning",
    "wNote": "Saved on this device only. No account is created.",
    "foot": "A student project. Not an official institution.",
    "menu": "Menu"
  },
  "am": {
    "nHome": "ዋና ገጽ",
    "nLearn": "ትምህርት",
    "nThreat": "ስጋቶች",
    "nCheck": "የማጭበርበር መፈተሻ",
    "nSim": "ልምምድ",
    "nQuiz": "ጥያቄ",
    "nHelp": "አሁን እርዳታ",
    "nAbout": "ስለ እኛ",
    "start": "ይጀምሩ",
    "close": "ዝጋ",
    "wTitle": "ወደ CyberSafe እንኳን በደህና መጡ",
    "wName": "ስምዎ (አማራጭ)",
    "wGo": "ትምህርት ይጀምሩ",
    "wNote": "በዚህ መሣሪያ ላይ ብቻ ይቀመጣል። መለያ አይፈጠርም።",
    "foot": "የተማሪዎች ፕሮጀክት ነው፤ ይፋዊ ተቋም አይደለም።",
    "menu": "ምናሌ"
  },
  "om": {
    "nHome": "Mana",
    "nLearn": "Barnoota",
    "nThreat": "Balaa",
    "nCheck": "Mirkaneessaa Sobaa",
    "nSim": "Shaakala",
    "nQuiz": "Gaaffii",
    "nHelp": "Gargaarsa Amma",
    "nAbout": "Waa'ee Keenya",
    "start": "Eegali",
    "close": "Cufi",
    "wTitle": "Baga nagaan gara CyberSafe dhufte",
    "wName": "Maqaa kee (filannoo)",
    "wGo": "Barachuu eegali",
    "wNote": "Meeshaa kana irratti qofa kuufama. Akkaawuntiin hin uumamu.",
    "foot": "Pirojektii barattootaati; dhaabbata idilee miti.",
    "menu": "Baafata"
  }
};

  /* The navbar lives HERE only. To add or rename a page, edit this one list. */
  const PAGES = [
    ["home", "index.html", "nHome"], ["learn", "learn.html", "nLearn"], ["threats", "threats.html", "nThreat"],
    ["checker", "scam-checker.html", "nCheck"], ["simulator", "simulator.html", "nSim"], ["quiz", "quiz.html", "nQuiz"],
    ["help", "help-now.html", "nHelp"], ["about", "about.html", "nAbout"]
  ];
  const page = document.body.dataset.page || "";   // set on each page: <body data-page="learn">
  const listeners = [];
  let lang = "en";

  /* ---------- text and language ---------- */
  const get = key => (TEXT[lang] && TEXT[lang][key]) ?? TEXT.en[key] ?? key;
  const t = (key, vars = {}) => {
    let s = String(get(key));
    for (const k in vars) s = s.replace(`{${k}}`, vars[k]);
    return s;
  };
  const addText = obj => { for (const code in obj) TEXT[code] = Object.assign(TEXT[code] || {}, obj[code]); };
  const onLang = fn => listeners.push(fn);

  function setLang(code) {
    lang = TEXT[code] ? code : "en";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll(".lang-btn").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    const menu = document.getElementById("menuBtn"); if (menu) menu.setAttribute("aria-label", t("menu"));
    listeners.forEach(fn => fn());
  }

  /* ---------- visited pages (used by the Home cards) ---------- */
  const visited = () => { try { return JSON.parse(localStorage.getItem("visited")) || []; } catch (e) { return []; } };
  const markVisited = id => {
    const v = visited();
    if (id && !v.includes(id)) { v.push(id); try { localStorage.setItem("visited", JSON.stringify(v)); } catch (e) {} }
  };
  const resetVisited = () => { try { localStorage.removeItem("visited"); } catch (e) {} };

  /* ---------- dialogs: close with a Close button, Escape or a click outside ---------- */
  const wireDialog = d => {
    d.addEventListener("click", e => { if (e.target === d) d.close(); });
    d.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => d.close()));
  };

  
  function build() {
    const links = PAGES.map(([id, href, key]) =>
      `<a href="${href}" data-i18n="${key}"${id === page ? ' class="active" aria-current="page"' : ""}></a>`).join("");
    const h = document.getElementById("site-header");
    if (h) h.innerHTML = `<header class="site-header">
      <a href="index.html" class="brand"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#22D3C5" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke-linecap="round"/></svg><span>CyberSafe<br><em>Ethiopia</em></span></a>
      <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="nav"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
      <nav id="nav" aria-label="Main">${links}</nav>
      <div class="actions">
        <div class="langs" role="group" aria-label="Language">
          <button class="lang-btn" data-lang="en">EN</button><button class="lang-btn" data-lang="am">አማ</button><button class="lang-btn" data-lang="om">Oromoo</button>
        </div>
        <button class="btn primary" id="startBtn" data-i18n="start"></button>
      </div></header>`;
    const f = document.getElementById("site-footer");
    if (f) f.innerHTML = `<footer class="site-footer"><strong>CyberSafe Ethiopia</strong>
      <nav aria-label="Footer">${links}</nav><small data-i18n="foot"></small></footer>`;
    document.body.insertAdjacentHTML("beforeend", `<dialog id="welcomeDlg" aria-labelledby="wTitle">
      <form method="dialog" id="welcomeForm"><h2 id="wTitle" data-i18n="wTitle"></h2>
        <label for="wName" data-i18n="wName"></label><input id="wName" type="text" autocomplete="given-name" maxlength="40">
        <div class="row"><button class="btn primary" type="submit" data-i18n="wGo"></button><button class="btn ghost" type="button" data-close data-i18n="close"></button></div>
        <p class="note" data-i18n="wNote"></p></form></dialog>`);

    document.querySelectorAll(".lang-btn").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
    const menu = document.getElementById("menuBtn");
    menu.addEventListener("click", () => {
      const open = document.getElementById("nav").classList.toggle("open");
      menu.setAttribute("aria-expanded", open);
    });
    const dlg = document.getElementById("welcomeDlg"), name = document.getElementById("wName");
    wireDialog(dlg);
    document.getElementById("startBtn").addEventListener("click", () => {
      try { name.value = localStorage.getItem("name") || ""; } catch (e) {}
      dlg.showModal();
    });
    document.getElementById("welcomeForm").addEventListener("submit", () => {
      try { localStorage.setItem("name", name.value.trim()); } catch (e) {}
      location.href = "learn.html";
    });
  }

  
  document.addEventListener("DOMContentLoaded", () => {
    build();
    if (page && page !== "home") markVisited(page);
    let saved = "en";
    try { saved = localStorage.getItem("lang") || "en"; } catch (e) {}
    setLang(saved);
  });

  return { t, get, addText, onLang, visited, markVisited, resetVisited, wireDialog };
})();



if (document.body.dataset.page === "home") {
  CS.addText({
    "en": {
      "h1a": "Stay Safe in the",
      "h1b": "Digital World",
      "lead": "Learn about online threats, protect your personal information and build safe internet habits.",
      "cta": "Start Learning",
      "c1t": "Interactive Lessons",
      "c1d": "Learn safe habits through short, practical lessons.",
      "c2t": "Threat Awareness",
      "c2d": "Know common online risks and their warning signs.",
      "c3t": "Safety Quiz",
      "c3d": "Check what you have learned with a short quiz.",
      "c4t": "Helpful Resources",
      "c4d": "Find trusted places to keep learning.",
      "visited": "Visited",
      "explored": "Explored {n} of {m} sections",
      "reset": "Reset",
      "tipLabel": "Tip of the day",
      "more": "More tips",
      "tipN": "Tip {n} of {m}",
      "prev": "Previous",
      "next": "Next",
      "tips": [
        "Never share a one-time code (OTP) with anyone, even if they say they are from your bank or telecom.",
        "Check the sender before you click. Fake messages often copy a real name with one letter changed.",
        "Use a different password for each important account, and turn on two-step login.",
        "A real job never asks you to pay a fee before you start."
      ]
    },
    "am": {
      "h1a": "በዲጂታል ዓለም ውስጥ",
      "h1b": "ደህንነትዎን ይጠብቁ",
      "lead": "ስለ መስመር ላይ አደጋዎች ይማሩ፣ የግል መረጃዎን ይጠብቁ፣ ደህንነቱ የተጠበቀ የበይነመረብ ልማድ ይገንቡ።",
      "cta": "ትምህርት ይጀምሩ",
      "c1t": "በይነተገናኝ ትምህርቶች",
      "c1d": "በአጫጭር ተግባራዊ ትምህርቶች ደህንነታቸው የተጠበቀ ልማዶችን ይማሩ።",
      "c2t": "የስጋት ግንዛቤ",
      "c2d": "የተለመዱ የመስመር ላይ አደጋዎችንና የማስጠንቀቂያ ምልክቶችን ይወቁ።",
      "c3t": "የደህንነት ጥያቄ",
      "c3d": "ያወቁትን በአጭር ጥያቄ ይፈትሹ።",
      "c4t": "ጠቃሚ ምንጮች",
      "c4d": "ለተጨማሪ ትምህርት የታመኑ ምንጮችን ያግኙ።",
      "visited": "ተጎብኝቷል",
      "explored": "{n} ከ {m} ክፍሎች ተጎብኝተዋል",
      "reset": "እንደገና ጀምር",
      "tipLabel": "የዕለቱ ምክር",
      "more": "ተጨማሪ ምክሮች",
      "tipN": "ምክር {n} ከ {m}",
      "prev": "ቀዳሚ",
      "next": "ቀጣይ",
      "tips": [
        "የአንድ ጊዜ ኮድ (OTP) ለማንም አያጋሩ፤ ከባንክዎ ወይም ከቴሌኮም ነን ቢሉም።",
        "ሊንክ ከመጫንዎ በፊት ላኪውን ያረጋግጡ። የሐሰት መልእክቶች ብዙ ጊዜ እውነተኛ ስምን በአንድ ፊደል ለውጠው ይኮርጃሉ።",
        "ለእያንዳንዱ አስፈላጊ መለያ የተለየ የይለፍ ቃል ይጠቀሙ፤ ባለሁለት ደረጃ መግቢያንም ያብሩ።",
        "እውነተኛ ሥራ ከመጀመርዎ በፊት ክፍያ አይጠይቅም።"
      ]
    },
    "om": {
      "h1a": "Addunyaa dijitaalaa keessatti",
      "h1b": "nagaa ta'i",
      "lead": "Balaawwan toora interneetii baradhu, odeeffannoo dhuunfaa kee eegi, amala interneetii nageenyaan guutame ijaari.",
      "cta": "Barachuu eegali",
      "c1t": "Barnoota Walquunnamsiisaa",
      "c1d": "Barnoota gabaabaa fi hojiirra oolaniin amala nageenyaa baradhu.",
      "c2t": "Hubannoo Balaa",
      "c2d": "Balaawwan toora interneetii beekamoo fi mallattoolee akeekkachiisaa beeki.",
      "c3t": "Gaaffii Nageenyaa",
      "c3d": "Waan baratte gaaffii gabaabaan of madaali.",
      "c4t": "Madda Gargaaraa",
      "c4d": "Odeeffannoo amanamaa barnoota dabalataaf argadhu.",
      "visited": "Ilaalameera",
      "explored": "Kutaalee {n} kan {m} ilaalameera",
      "reset": "Haaromsi",
      "tipLabel": "Gorsa guyyaa",
      "more": "Gorsa dabalataa",
      "tipN": "Gorsa {n} kan {m}",
      "prev": "Duraa",
      "next": "Itti aanu",
      "tips": [
        "Koodii al-tokkoo (OTP) nama kamiifuu hin qoodin, bankii ykn tilikoomii irraa jedhanis.",
        "Osoo liinkii hin cuqaasin dura ergaa-dhaan mirkaneessi. Ergaawwan sobaa maqaa dhugaa qubee tokko jijjiiranii wal fakkeessu.",
        "Akkaawuntii barbaachisaa hundaaf jecha iccitii adda addaa fayyadami; seensa lamaan-ga'aas banaa.",
        "Hojiin dhugaa osoo hin jalqabin kaffaltii hin gaafatu."
      ]
    }
  });

  CS.addText({
    en: { inside:"What you will find", openPage:"Open page",
      pv_learn1:"Short lessons on passwords, phishing and privacy", pv_learn2:"Practical tips you can use today",
      pv_threats1:"Phishing, scams, malware and identity theft explained", pv_threats2:"Warning signs and what to do next",
      pv_quiz1:"Quick multiple-choice questions with instant feedback", pv_quiz2:"A score and what to review",
      pv_about1:"Trusted places to keep learning", pv_about2:"Why this student project exists" },
    am: { inside:"ምን ያገኛሉ", openPage:"ገጹን ክፈት",
      pv_learn1:"ስለ የይለፍ ቃል፣ ማስገር እና ግላዊነት አጫጭር ትምህርቶች", pv_learn2:"ዛሬ ሊጠቀሙባቸው የሚችሉ ተግባራዊ ምክሮች",
      pv_threats1:"ማስገር፣ ማጭበርበር፣ ማልዌር እና የማንነት ስርቆት ተብራርተዋል", pv_threats2:"የማስጠንቀቂያ ምልክቶችና ቀጣይ እርምጃዎች",
      pv_quiz1:"አጫጭር ባለብዙ ምርጫ ጥያቄዎች ከፈጣን ግብረ መልስ ጋር", pv_quiz2:"ውጤትና መከለስ ያለብዎት ነጥቦች",
      pv_about1:"መማርዎን ለመቀጠል የታመኑ ምንጮች", pv_about2:"ይህ የተማሪዎች ፕሮጀክት ለምን እንደተፈጠረ" },
    om: { inside:"Waan argattu", openPage:"Fuula bani",
      pv_learn1:"Barnoota gabaabaa jecha iccitii, phishing fi dhuunfaa irratti", pv_learn2:"Gorsa hojiirra oolchuu dandeessu har'a",
      pv_threats1:"Phishing, gowwoomsaa, malware fi hatattamni eenyummaa ibsameera", pv_threats2:"Mallattoolee akeekkachiisaa fi tarkaanfii itti aanu",
      pv_quiz1:"Gaaffilee filannoo baay'ee gabaabaa deebii battalaa wajjin", pv_quiz2:"Qabxii fi waan irra deebi'ee ilaaluu qabdu",
      pv_about1:"Madda amanamaa barachuu itti fufuuf", pv_about2:"Maaliif pirojektiin barattootaa kun jiraate" }
  });

  const $ = id => document.getElementById(id);
  const SECTIONS = ["learn", "threats", "quiz", "about"];   // matches data-section on the cards
  let tipIndex = 0;
  const tips = () => CS.get("tips");
  const dayTipIndex = () => Math.floor(Date.now() / 86400000) % tips().length;   // a new tip every day

  
  function showTip(i) {
    tipIndex = (i + tips().length) % tips().length;
    $("tipText").textContent = tips()[tipIndex];
    $("tipCount").textContent = CS.t("tipN", { n: tipIndex + 1, m: tips().length });
  }
  CS.wireDialog($("tipDlg"));
  $("moreTips").addEventListener("click", () => { showTip(dayTipIndex()); $("tipDlg").showModal(); });
  $("prevTip").addEventListener("click", () => showTip(tipIndex - 1));
  $("nextTip").addEventListener("click", () => showTip(tipIndex + 1));

  /* Cards: "Visited" badge + progress bar. Clicking a card still opens its page. */
  function renderCards() {
    const seen = CS.visited();
    document.querySelectorAll(".card[data-section]").forEach(card => {
      const done = seen.includes(card.dataset.section);
      card.classList.toggle("visited", done);
      let badge = card.querySelector(".badge");
      if (done && !badge) { badge = document.createElement("span"); badge.className = "badge"; card.prepend(badge); }
      if (done) badge.textContent = "✓ " + CS.t("visited"); else if (badge) badge.remove();
    });
    const n = SECTIONS.filter(s => seen.includes(s)).length;
    $("exploreText").textContent = CS.t("explored", { n, m: SECTIONS.length });
    $("barFill").style.width = (n / SECTIONS.length * 100) + "%";
    $("bar").setAttribute("aria-valuenow", n);
    $("resetBtn").hidden = n === 0;
  }
 
  const CARD_PREVIEW = true;
  const cardDlg = $("cardDlg");
  CS.wireDialog(cardDlg);
  document.querySelectorAll(".card[data-section]").forEach(card => card.addEventListener("click", e => {
    const id = card.dataset.section;
    if (!CARD_PREVIEW || e.ctrlKey || e.metaKey || e.shiftKey) { CS.markVisited(id); return; }
    e.preventDefault();
    cardDlg.dataset.section = id;
    $("cardTitle").textContent = card.querySelector("h2").textContent;
    $("cardList").innerHTML = "";
    [1, 2].forEach(n => { const li = document.createElement("li"); li.textContent = CS.t("pv_" + id + n); $("cardList").append(li); });
    $("cardOpen").href = card.getAttribute("href");
    cardDlg.showModal();
  }));
  $("cardOpen").addEventListener("click", () => CS.markVisited(cardDlg.dataset.section));
  $("resetBtn").addEventListener("click", () => { CS.resetVisited(); renderCards(); });

  
  CS.onLang(() => { $("dayTip").textContent = tips()[dayTipIndex()]; showTip(tipIndex); renderCards(); });

}
