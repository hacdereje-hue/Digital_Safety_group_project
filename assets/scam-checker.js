(() => {
  const form = document.getElementById("checkerForm");
  const input = document.getElementById("messageInput");
  const clear = document.getElementById("clearButton");
  const error = document.getElementById("inputError");
  const empty = document.getElementById("emptyState");
  const content = document.getElementById("resultContent");
  const scoreNode = document.getElementById("riskScore");
  const levelNode = document.getElementById("riskLevel");
  const descriptionNode = document.getElementById("riskDescription");
  const meter = document.getElementById("riskMeterFill");
  const flagsNode = document.getElementById("redFlags");
  const adviceNode = document.getElementById("recommendation");
  if (!form) return;

  const rules = [
    { points: 30, pattern: /\b(otp|one[- ]time password|verification code|security code|pin)\b/i, flag: "Asks for your OTP or security code" },
    { points: 22, pattern: /\b(within\s+\d+\s*(minute|minutes|hour|hours)|immediately|urgent|act now|expires today|account.{0,24}(blocked|suspended|locked))\b/i, flag: 'Creates urgency: for example, "within 1 hour"' },
    { points: 20, pattern: /\b(bit\.ly|tinyurl\.com|t\.co|shorturl\.at|is\.gd)\b/i, flag: "Shortened link hides the real site" },
    { points: 20, pattern: /\b(dear customer|dear user|dear account holder|valued customer|congratulations customer)\b/i, flag: "Generic greeting does not identify you by name" },
    { points: 25, pattern: /\b(registration fee|processing fee|pay.*advance|send money|transfer fee|activation fee)\b/i, flag: "Requests an upfront payment or money transfer" },
    { points: 15, pattern: /\b(you have won|claim your prize|free reward|selected winner|guaranteed profit)\b/i, flag: "Uses a prize, reward or guaranteed-profit promise" },
    { points: 18, pattern: /\b(password|bank details|card number|login details)\b/i, flag: "Requests sensitive account or financial information" },
    { points: 15, pattern: /\b(job offer|work from home|easy income|telegram job)\b/i, flag: "Mentions a job or easy-income offer that needs verification" }
  ];

  function analyze(message) {
    const matches = rules.filter(rule => rule.pattern.test(message));
    const score = Math.min(100, matches.reduce((total, rule) => total + rule.points, 0));
    let level = "LOW RISK";
    let description = "No common warning pattern was detected. This does not prove the message is safe.";
    let advice = "Do not share private information. If the message is unexpected, verify it using the organization's official app, website or phone number.";
    let color = "var(--threat-teal)";

    if (score >= 60) {
      level = "HIGH RISK";
      description = "Very likely to be suspicious. Do not reply.";
      advice = "Do not click links, reply, send money or share an OTP. Contact your provider or the named organization using its official number, then report the message.";
      color = "var(--threat-red)";
    } else if (score >= 25) {
      level = "MEDIUM RISK";
      description = "Warning signs were found. Verify before taking action.";
      advice = "Pause. Do not share codes or payment details. Verify the sender through an official channel you find independently.";
      color = "var(--threat-amber)";
    }

    return {
      score, level, description, advice, color,
      flags: matches.length ? matches.map(rule => rule.flag) : ["No listed warning pattern found. Scams can use other wording and techniques."]
    };
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message) {
      error.textContent = "Please paste a message or link before analyzing.";
      error.hidden = false;
      input.focus();
      return;
    }
    error.hidden = true;
    const result = analyze(message);
    scoreNode.textContent = String(result.score);
    levelNode.textContent = result.level;
    descriptionNode.textContent = result.description;
    adviceNode.textContent = result.advice;
    scoreNode.style.color = result.color;
    levelNode.style.color = result.color;
    meter.style.width = result.score + "%";
    meter.style.background = result.color;
    flagsNode.replaceChildren();
    result.flags.forEach(flag => {
      const li = document.createElement("li");
      li.textContent = flag;
      flagsNode.appendChild(li);
    });
    empty.hidden = true;
    content.hidden = false;
  });

  clear.addEventListener("click", () => {
    form.reset();
    error.hidden = true;
    content.hidden = true;
    empty.hidden = false;
    input.focus();
  });
})();
