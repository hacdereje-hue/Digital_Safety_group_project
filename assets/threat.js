/* CyberSafe Ethiopia | THREATS page only.
   The header, footer and language switch come from script.js (CS).
   All the words are in the CS.addText block. Amharic and Afaan Oromoo can be added later
   in the same shape (am: {...}, om: {...}); until then the page falls back to English. */
CS.addText({
  en: {
    tTitle: "Know the Threats",
    tIntro: "Learn how common online threats work, the warning signs to notice, and the safe actions to take.",
    tRead: "Topics read: {n} of {m}", tReset: "Reset",
    tWhat: "What it is", tSigns: "Warning signs", tHint: "Tick the signs you notice in a message or offer.",
    tSpotted: "Signs spotted: {n} of {m}",
    tV0: "Nothing ticked yet.", tV1: "One sign found. Be careful and double-check before you act.",
    tV2: "Several signs found. Treat this as suspicious: do not click, pay or reply.",
    tActions: "Safe actions", tMark: "Mark as read", tMarked: "Read ✓", tNext: "Next topic →",
    tCtaTitle: "Ready to practise?",
    tCtaText: "Try the Phishing Awareness Activity with fictional messages. Nothing real is collected.",
    tCtaReady: "You have read all four topics. Now test what you learned.",
    tCtaBtn: "Try the Phishing Activity",
    threatList: [
      { id: "phishing", name: "Phishing",
        what: "Phishing is a fake message, email or website that pretends to be a trusted sender to trick you into sharing passwords, codes or money.",
        signs: ["Urgent threats such as \"your account will be closed today\"", "A sender address or website name with small spelling changes",
          "Requests for passwords, PINs or one-time codes (OTP)", "A link that does not match the real website when you look closely", "A general greeting instead of your name"],
        actions: ["Do not click. Open the official app or type the website address yourself.", "Never share a PIN or OTP with anyone.",
          "Check with the organisation using a number you already trust.", "Report the message, then delete it."] },
      { id: "scams", name: "Online Scams",
        what: "An online scam tricks you into paying money or giving personal details for something that is not real, such as a fake job, prize or loan.",
        signs: ["A prize or easy money you never asked for", "A fee to pay before you can start a job or receive money",
          "Pressure to act fast or to keep it secret", "Payment requested to a personal number or account", "A new page or profile with few followers or copied photos"],
        actions: ["Stop and talk to a family member or friend first.", "Search the offer's name together with the word \"scam\".",
          "Never pay a fee to receive a job or a prize.", "Report the page or account to the platform."] },
      { id: "malware", name: "Malware Awareness",
        what: "Malware is harmful software that can damage your device, steal information or spy on you. It often hides inside files or apps from unsafe sources.",
        signs: ["Your phone or computer suddenly becomes slow or very hot", "Pop-ups or apps you did not install", "The battery drains much faster than usual",
          "Files or apps that came from unknown links or chat groups", "Warnings or ads that keep appearing out of nowhere"],
        actions: ["Install apps only from the official store.", "Keep your phone, apps and browser updated.",
          "Do not open attachments from people you do not know.", "Use a trusted security app and run a scan if something feels wrong."] },
      { id: "identity", name: "Identity Theft",
        what: "Identity theft happens when someone uses your personal details, such as your name, ID or account information, without your permission.",
        signs: ["Messages about accounts or loans you never opened", "You are locked out of your own accounts", "Transactions or login alerts you do not recognise",
          "Someone asks for photos of your ID \"for verification\"", "Friends say they received strange messages from you"],
        actions: ["Share ID details only with services you trust.", "Use a different strong password for each account.",
          "Turn on two-step login.", "Tell your bank or provider quickly if something looks wrong."] }
    ]
  }
});

const $ = id => document.getElementById(id);
const ART = {   // simple, calm illustrations (decorative)
  phishing: '<rect x="40" y="35" width="100" height="65" rx="8" fill="#0D1B31" stroke="#22D3C5" stroke-width="3"/><path d="M40 42l50 36 50-36" fill="none" stroke="#22D3C5" stroke-width="3"/><path d="M165 10v55a11 11 0 11-22 0" fill="none" stroke="#FFB347" stroke-width="5" stroke-linecap="round"/>',
  scams: '<path d="M45 60l30-30h80v60H75z" fill="#0D1B31" stroke="#22D3C5" stroke-width="3" stroke-linejoin="round"/><circle cx="72" cy="60" r="5" fill="#22D3C5"/><text x="115" y="67" text-anchor="middle" font-family="Inter" font-size="20" font-weight="700" fill="#FFB347">FREE!</text>',
  malware: '<rect x="45" y="20" width="110" height="70" rx="8" fill="#0D1B31" stroke="#22D3C5" stroke-width="3"/><path d="M80 102h40M100 90v12" stroke="#22D3C5" stroke-width="3"/><path d="M100 34l24 42H76z" fill="#FFB347"/><text x="100" y="68" text-anchor="middle" font-family="Inter" font-size="20" font-weight="700" fill="#06101F">!</text>',
  identity: '<rect x="40" y="25" width="120" height="75" rx="10" fill="#0D1B31" stroke="#22D3C5" stroke-width="3"/><circle cx="75" cy="55" r="11" fill="#E8F1FA"/><path d="M58 86a17 13 0 0134 0z" fill="#E8F1FA"/><path d="M110 50h35M110 65h35M110 80h25" stroke="#34507A" stroke-width="4" stroke-linecap="round"/><circle cx="160" cy="25" r="16" fill="#FFB347"/><text x="160" y="32" text-anchor="middle" font-family="Inter" font-size="20" font-weight="700" fill="#06101F">?</text>'
};
const list = () => CS.get("threatList");
const ticks = {};                 // topic id -> numbers of the signs the user ticked
let read = [];                    // topic ids marked as read (saved on this device)
try { read = JSON.parse(localStorage.getItem("threatsRead")) || []; } catch (e) {}
const saveRead = () => { try { localStorage.setItem("threatsRead", JSON.stringify(read)); } catch (e) {} };
let current = list()[0].id;

/* ----- tabs ----- */
function renderTabs() {
  $("tabs").innerHTML = list().map(x => `<button class="tab" role="tab" id="tab-${x.id}" aria-controls="panel"
    aria-selected="${x.id === current}" tabindex="${x.id === current ? 0 : -1}" data-id="${x.id}">${x.name}${read.includes(x.id) ? '<span class="done" aria-hidden="true">✓</span>' : ""}</button>`).join("");
  $("tabs").querySelectorAll(".tab").forEach(b => b.addEventListener("click", () => select(b.dataset.id)));
}
$("tabs").addEventListener("keydown", e => {     // arrow keys move between tabs
  const ids = list().map(x => x.id), i = ids.indexOf(current);
  const to = { ArrowRight: (i + 1) % ids.length, ArrowLeft: (i - 1 + ids.length) % ids.length, Home: 0, End: ids.length - 1 }[e.key];
  if (to === undefined) return;
  e.preventDefault(); select(ids[to]); $("tab-" + ids[to]).focus();
});

/* ----- topic panel ----- */
function renderPanel() {
  const x = list().find(i => i.id === current), on = ticks[x.id] || [];
  $("panel").setAttribute("aria-labelledby", "tab-" + x.id);
  $("panel").innerHTML = `<div class="p-grid">
    <div class="box"><div class="ill"><svg viewBox="0 0 200 120" aria-hidden="true">${ART[x.id]}</svg></div>
      <h2>${x.name}</h2><h3>${CS.t("tWhat")}</h3><p>${x.what}</p></div>
    <div class="p-main">
      <div class="box"><h3>${CS.t("tSigns")}</h3><p class="hint">${CS.t("tHint")}</p>
        <ul class="signs">${x.signs.map((s, i) => `<li class="${on.includes(i) ? "on" : ""}"><label><input type="checkbox" data-i="${i}" ${on.includes(i) ? "checked" : ""}><span>${s}</span></label></li>`).join("")}</ul>
        <div class="meter" id="meter"><strong id="spotted"></strong><div class="track"><span id="fill"></span></div><p class="verdict" id="verdict" role="status"></p></div></div>
      <div class="box"><h3>${CS.t("tActions")}</h3><ol class="safe">${x.actions.map(a => `<li>${a}</li>`).join("")}</ol></div>
      <div class="row"><button class="btn ghost" id="markBtn"></button><button class="btn primary" id="nextBtn">${CS.t("tNext")}</button></div>
    </div></div>`;
  $("panel").querySelectorAll(".signs input").forEach(c => c.addEventListener("change", () => {
    ticks[x.id] = [...$("panel").querySelectorAll(".signs input:checked")].map(i => +i.dataset.i);
    c.closest("li").classList.toggle("on", c.checked);
    updateMeter();
  }));
  $("markBtn").addEventListener("click", () => {
    read = read.includes(x.id) ? read.filter(i => i !== x.id) : [...read, x.id];
    saveRead(); updateRead(); renderTabs(); updateMark();
  });
  $("nextBtn").addEventListener("click", () => {
    const ids = list().map(i => i.id); select(ids[(ids.indexOf(current) + 1) % ids.length]);
  });
  updateMeter(); updateMark();
}
function updateMeter() {      // 0 signs = calm, 1 = careful, 2 or more = suspicious
  const x = list().find(i => i.id === current), n = (ticks[x.id] || []).length, level = n >= 2 ? 2 : n;
  $("meter").dataset.level = level;
  $("spotted").textContent = CS.t("tSpotted", { n, m: x.signs.length });
  $("fill").style.width = (n / x.signs.length * 100) + "%";
  $("verdict").textContent = CS.t("tV" + level);
}
function updateMark() { $("markBtn").textContent = CS.t(read.includes(current) ? "tMarked" : "tMark"); $("markBtn").setAttribute("aria-pressed", read.includes(current)); }

/* ----- reading progress and call to action ----- */
function updateRead() {
  const n = list().filter(x => read.includes(x.id)).length, m = list().length;
  $("readText").textContent = CS.t("tRead", { n, m });
  $("readFill").style.width = (n / m * 100) + "%";
  $("readBar").setAttribute("aria-valuenow", n);
  $("readReset").hidden = n === 0;
  $("cta").classList.toggle("ready", n === m);
  $("ctaText").textContent = CS.t(n === m ? "tCtaReady" : "tCtaText");
}
$("readReset").addEventListener("click", () => { read = []; saveRead(); updateRead(); renderTabs(); updateMark(); });

/* ----- choose a topic (also saved in the address: threats.html#malware) ----- */
function select(id) {
  if (!list().some(x => x.id === id)) return;
  current = id;
  history.replaceState(null, "", "#" + id);
  renderTabs(); renderPanel();
}
window.addEventListener("hashchange", () => select(location.hash.slice(1)));
if (list().some(x => x.id === location.hash.slice(1))) current = location.hash.slice(1);

/* Draw now, and again whenever the language changes */
CS.onLang(() => { renderTabs(); renderPanel(); updateRead(); });

/* ----- phishing practice activity ----- */
const activityMessages = [
  { text: "Your account will be closed today. Confirm your password and one-time code now: secure-bank.example", sender: "From: Bank Security <alert@secure-bànk.example>", answer: "suspicious", why: "It pressures you to act urgently, asks for a password and one-time code, and uses a lookalike web address. Open your bank’s official app instead." },
  { text: "Your monthly statement is ready. Open your bank app directly to view it. We will never ask you to share your PIN or one-time code by message.", sender: "From: Example Bank <notices@examplebank.test>", answer: "safe", why: "This message does not ask you to click a link or share secret details. For real messages, still check through the official app or a trusted contact." },
  { text: "Congratulations! You won a new phone. Pay a small delivery fee today to claim your prize: claim-prize.example", sender: "From: Prize Desk <winner@claim-prize.example>", answer: "suspicious", why: "Unexpected prizes, upfront fees, and pressure to act quickly are common scam signs. Do not pay or follow the link." },
  { text: "Hi, I sent you a document to review. Please sign in at this unfamiliar page first: docs-login.example", sender: "From: A colleague <colleague@example.test>", answer: "suspicious", why: "Unexpected login links can steal passwords, even when a message appears to come from someone you know. Verify with them using a separate trusted channel." }
];
let activityIndex = 0, activityScore = 0, activityAnswered = false;
function renderActivity() {
  const host = $("activityPage");
  host.innerHTML = `<a class="back-link" href="#threats">← Back to threats</a><header class="sim-intro"><p class="eyebrow">PRACTICE ACTIVITY</p><h1>Can you spot the phishing message?</h1><p>Read each fictional message and decide whether it is suspicious or safe. Nothing real is sent or collected.</p></header><section class="activity box"><div class="round-meta"><span id="roundTitle"></span><span id="scoreText"></span></div><div class="message-card"><p class="message-label">FICTIONAL MESSAGE</p><p id="messageText" class="message-text"></p><p id="senderText" class="sender-text"></p></div><fieldset class="choices" id="activityChoices"><legend>What would you do?</legend><button type="button" class="btn ghost" data-answer="suspicious">Suspicious — check it carefully</button><button type="button" class="btn ghost" data-answer="safe">Looks safe</button></fieldset><div id="feedback" class="feedback" role="status" aria-live="polite" hidden></div><div class="activity-actions"><button type="button" class="btn primary" id="nextBtn" hidden>Next message</button><button type="button" class="link-btn" id="restartBtn" hidden>Try again</button></div></section>`;
  host.querySelector(".back-link").addEventListener("click", showThreats);
  const choices = [...host.querySelectorAll("[data-answer]")];
  function showMessage() {
    activityAnswered = false;
    $("roundTitle").textContent = `Message ${activityIndex + 1} of ${activityMessages.length}`;
    $("scoreText").textContent = `Score: ${activityScore}`;
    $("messageText").textContent = activityMessages[activityIndex].text;
    $("senderText").textContent = activityMessages[activityIndex].sender;
    $("feedback").hidden = true; $("feedback").replaceChildren(); $("nextBtn").hidden = true;
    choices.forEach(button => button.disabled = false);
  }
  choices.forEach(button => button.addEventListener("click", () => {
    if (activityAnswered) return;
    activityAnswered = true;
    const item = activityMessages[activityIndex], correct = button.dataset.answer === item.answer;
    if (correct) activityScore++;
    $("scoreText").textContent = `Score: ${activityScore}`;
    const feedback = $("feedback"); feedback.hidden = false; feedback.dataset.result = correct ? "correct" : "wrong";
    const heading = document.createElement("strong"); heading.textContent = correct ? "That’s right." : "Good chance to learn.";
    const detail = document.createElement("p"); detail.textContent = item.why; feedback.replaceChildren(heading, detail);
    choices.forEach(choice => choice.disabled = true);
    if (activityIndex + 1 < activityMessages.length) $("nextBtn").hidden = false;
    else {
      const summary = document.createElement("p"); summary.textContent = `Activity complete — you spotted ${activityScore} of ${activityMessages.length} correctly. Remember: pause, check the sender, and never share passwords or one-time codes.`; feedback.append(summary); $("restartBtn").hidden = false;
    }
  }));
  $("nextBtn").addEventListener("click", () => { activityIndex++; showMessage(); });
  $("restartBtn").addEventListener("click", () => { activityIndex = 0; activityScore = 0; $("restartBtn").hidden = true; showMessage(); });
  showMessage();
}
function showActivity() { $("threatsPage").hidden = true; $("activityPage").hidden = false; renderActivity(); window.scrollTo(0, 0); }
function showThreats() { $("activityPage").hidden = true; $("threatsPage").hidden = false; history.replaceState(null, "", location.pathname); window.scrollTo(0, 0); }
document.querySelector('[href="#activity"]').addEventListener("click", event => { event.preventDefault(); showActivity(); });
