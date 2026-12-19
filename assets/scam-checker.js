(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const form = $("checkerForm");
  if (!form) return;

  const input = $("messageInput"), clear = $("clearButton"), error = $("inputError");
  const empty = $("emptyState"), content = $("resultContent"), scoreNode = $("riskScore");
  const levelNode = $("riskLevel"), descriptionNode = $("riskDescription"), meter = $("riskMeter");
  const meterFill = $("riskMeterFill"), flagsNode = $("redFlags"), adviceNode = $("recommendation");
  const count = $("charCount"), saveHistory = $("saveHistory"), historyList = $("historyList");
  const historyEmpty = $("historyEmpty"), STORAGE_KEY = "cybersafe-scam-checker-session-history";

  const examples = {
    job: "Congratulations! You are selected for a guaranteed job. Pay a 500 ETB registration fee now to secure your position. Act now!",
    otp: "Your mobile money account will be blocked. Send your OTP and PIN to this agent within 30 minutes to keep your account active.",
    prize: "Congratulations! You have won 50,000 ETB. Click http://bit.ly/claim-prize and send your verification code to claim your reward today.",
    bank: "Dear valued customer, your bank account has been suspended. Verify your login details immediately at http://bank-secure-login.example.xyz to restore access.",
    friend: "Hi! Are we still meeting for coffee this afternoon? Let me know when you are on your way.",
    appointment: "Reminder: Your clinic appointment is scheduled for Tuesday at 10:00 AM. Please contact the clinic if you need to reschedule."
  };

  // One weighted rule per indicator category prevents duplicate phrases from inflating the score.
  const rules = [
    { id: "secret", points: 30, pattern: /\b(otp|one[- ]time password|verification code|security code|pin number|your pin)\b/i, flag: "Requests an OTP, PIN or verification code.", advice: "Never share your OTP, PIN or verification code, even with someone claiming to be support staff." },
    { id: "urgency", points: 15, pattern: /\b(within\s+\d+\s*(minutes?|hours?)|act now|immediately|urgent|right away|expires today|last chance|account.{0,35}(blocked|suspended|locked))\b/i, flag: "Creates pressure or threatens a deadline/account restriction.", advice: "Pause and verify the claim independently. Real providers should not pressure you to disclose secrets." },
    { id: "payment", points: 25, pattern: /\b(registration fee|processing fee|pay(?:ment)? in advance|send money|transfer money|transfer fee|activation fee|deposit fee|pay first|pay a fee|upfront fee|loan fee)\b/i, flag: "Requests an upfront payment, fee or money transfer.", advice: "Do not pay unexpected fees. Verify the organization and payment request through official channels." },
    { id: "urlshort", points: 20, pattern: /\b(?:bit\.ly|tinyurl\.com|t\.co|shorturl\.at|is\.gd|rb\.gy|cutt\.ly|ow\.ly|goo\.gl)\b/i, flag: "Contains a shortened URL that conceals its destination.", advice: "Do not open shortened or unexpected links. Visit the official website by typing its known address yourself." },
    { id: "prize", points: 15, pattern: /\b(you have won|you won|claim your prize|claim your reward|free reward|selected (as )?(a )?winner|lucky winner|cash prize|won\s+[\d,]+\s*(etb|birr))\b/i, flag: "Promises an unexpected prize, reward or winnings.", advice: "Treat unexpected prizes cautiously. Check the promotion on the organization's independently verified website; do not pay to claim a prize." },
    { id: "impersonation", points: 20, pattern: /\b(bank|telebirr|ethio telecom|mobile money|customer support|security team|account department)\b.{0,90}\b(verify|confirm|suspended|blocked|update|representative|agent|security)\b|\b(verify|confirm|suspended|blocked|update)\b.{0,90}\b(bank|telebirr|ethio telecom|mobile money|customer support|security team)\b/i, flag: "Appears to invoke a bank, telecom provider or support team to prompt action.", advice: "Contact the named bank or provider using the number or app on its official website, not details in the message." },
    { id: "phishing", points: 20, pattern: /\b(click (the )?(link|here)|login details|log in to verify|verify your account|confirm your password|update your password|account suspended|account will be closed)\b/i, flag: "Uses account-warning or login language commonly seen in phishing attempts.", advice: "Do not follow the message's login link. Open the service's official app or type its address yourself." },
    { id: "job", points: 15, pattern: /\b(job offer|work from home|guaranteed employment|guaranteed job|easy income|telegram job|no experience required|instant hiring)\b/i, flag: "Contains a job or easy-income offer that should be independently verified.", advice: "Verify the employer using independently found contact details. Be especially wary of registration, training or placement fees." },
    { id: "financial", points: 20, pattern: /\b(loan approved|instant loan|guaranteed loan|double your money|guaranteed profit|investment return|send (the )?(money|funds)|transfer (the )?(money|funds))\b/i, flag: "Contains a financial offer or request to move money.", advice: "Verify lenders and financial offers with the relevant regulated provider. Never transfer money based only on an unsolicited message." },
    { id: "sensitive", points: 20, pattern: /\b(password|bank details|card number|login credentials|cvv|account number)\b.{0,45}\b(send|share|reply|provide|submit|confirm)\b|\b(send|share|reply|provide|submit|confirm)\b.{0,45}\b(password|bank details|card number|login credentials|cvv)\b/i, flag: "Asks for passwords or sensitive account/payment information.", advice: "Never send passwords, card security codes or banking credentials in a message. Contact the provider directly." },
    { id: "generic", points: 5, pattern: /\b(dear customer|dear user|dear account holder|valued customer|dear beneficiary)\b/i, flag: "Uses a generic greeting rather than identifying the recipient.", advice: "A generic greeting alone does not prove fraud; check the sender and the rest of the message carefully." }
  ];

  function urlIndicators(text) {
    const urls = text.match(/(?:https?:\/\/|www\.)[^\s<>'"]+/gi) || [];
    const suspicious = [];
    urls.forEach(raw => {
      const candidate = raw.replace(/[),.;!?]+$/, "");
      try {
        const parsed = new URL(/^https?:\/\//i.test(candidate) ? candidate : `https://${candidate}`);
        const host = parsed.hostname.toLowerCase();
        if (host.includes("@") || /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.startsWith("xn--") || /\.(?:zip|mov|top|click|work|country|gq|tk)$/i.test(host) || /https?:\/\//i.test(parsed.pathname)) suspicious.push(candidate);
      } catch (_) { suspicious.push(candidate); }
    });
    return { urls, suspicious };
  }

  function analyze(message) {
    const matches = rules.filter(rule => rule.pattern.test(message));
    const url = urlIndicators(message);
    if (url.suspicious.length && !matches.some(rule => rule.id === "urlshort")) {
      matches.push({ id: "urlodd", points: 20, flag: "Contains a URL with an unusual domain or technical warning sign.", advice: "Do not open the link. Check the exact domain carefully and reach the organization through its official website." });
    }
    // Avoid scoring the same URL category twice (shortened + unusual).
    const score = Math.min(100, matches.reduce((sum, rule) => sum + rule.points, 0));
    let level = "LOW RISK", description = "Few or no listed warning signs were detected. This does not prove the message is safe.";
    let color = "var(--threat-teal)", advice = "No common indicator was found. Still verify unexpected requests through an official channel, and never share confidential information.";
    if (score >= 60) {
      level = "HIGH RISK"; description = "Multiple or serious warning signs were detected. Avoid interacting with this message.";
      color = "var(--threat-red)";
    } else if (score >= 30) {
      level = "MEDIUM RISK"; description = "Some suspicious indicators were detected. Verify independently before taking action.";
      color = "var(--threat-amber)";
    }
    const adviceItems = [...new Set(matches.map(rule => rule.advice).filter(Boolean))];
    if (adviceItems.length) advice = adviceItems.join(" ");
    return { score, level, description, color, advice, flags: matches.map(rule => rule.flag) };
  }

  function showResult(result) {
    scoreNode.textContent = String(result.score);
    levelNode.textContent = result.level;
    descriptionNode.textContent = result.description;
    $("scoreLabel").textContent = `${result.score}/100 – ${result.level.replace(" RISK", " risk").toLowerCase()}`;
    adviceNode.textContent = result.advice;
    scoreNode.style.color = result.color;
    levelNode.style.color = result.color;
    meterFill.style.width = `${result.score}%`;
    meterFill.style.background = result.color;
    meter.setAttribute("aria-valuenow", String(result.score));
    flagsNode.replaceChildren();
    const flags = result.flags.length ? result.flags : ["No listed suspicious indicator was found. Sophisticated scams may avoid these patterns."];
    flags.forEach(flag => { const li = document.createElement("li"); li.textContent = flag; flagsNode.appendChild(li); });
    empty.hidden = true; content.hidden = false;
  }

  function getHistory() {
    if (!saveHistory.checked) return [];
    try { const value = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "[]"); return Array.isArray(value) ? value : []; }
    catch (_) { return []; }
  }
  function renderHistory() {
    const items = getHistory(); historyList.replaceChildren();
    historyEmpty.hidden = items.length > 0;
    items.forEach(item => {
      const li = document.createElement("li"), detail = document.createElement("span"), time = document.createElement("small"), risk = document.createElement("strong");
      detail.textContent = item.preview; time.textContent = item.date; detail.appendChild(time);
      const kind = item.score >= 60 ? "high" : item.score >= 30 ? "medium" : "low";
      risk.className = `checker-history-score ${kind}`; risk.textContent = `${item.score}/100 · ${item.level}`;
      li.append(detail, risk); historyList.appendChild(li);
    });
  }
  function addHistory(message, result) {
    if (!saveHistory.checked) return;
    const items = getHistory();
    items.unshift({ date: new Date().toLocaleString(), preview: message.replace(/\s+/g, " ").slice(0, 58) + (message.length > 58 ? "…" : ""), score: result.score, level: result.level });
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 10))); } catch (_) { /* storage may be disabled */ }
    renderHistory();
  }

  input.addEventListener("input", () => { count.textContent = `${input.value.length.toLocaleString()} / 5,000`; if (input.value.trim()) { error.hidden = true; input.removeAttribute("aria-invalid"); } });
  form.addEventListener("submit", event => {
    event.preventDefault(); const message = input.value.trim();
    if (!message) { error.textContent = "Please paste a message or URL before analyzing."; error.hidden = false; input.setAttribute("aria-invalid", "true"); input.focus(); return; }
    if (message.length > 5000) { error.textContent = "Your message is too long. Please use 5,000 characters or fewer."; error.hidden = false; input.setAttribute("aria-invalid", "true"); input.focus(); return; }
    error.hidden = true; input.removeAttribute("aria-invalid"); const result = analyze(message); showResult(result); addHistory(message, result);
  });
  clear.addEventListener("click", () => { input.value = ""; count.textContent = "0 / 5,000"; error.hidden = true; input.removeAttribute("aria-invalid"); content.hidden = true; empty.hidden = false; input.focus(); });
  document.querySelectorAll("[data-example]").forEach(button => button.addEventListener("click", () => { input.value = examples[button.dataset.example] || ""; input.dispatchEvent(new Event("input")); input.focus(); }));
  saveHistory.addEventListener("change", () => { if (!saveHistory.checked) { try { sessionStorage.removeItem(STORAGE_KEY); } catch (_) {} } renderHistory(); });
  $("clearHistoryButton").addEventListener("click", () => { try { sessionStorage.removeItem(STORAGE_KEY); } catch (_) {} renderHistory(); historyEmpty.textContent = "Scan history cleared for this browser session."; });
  renderHistory();
})();
