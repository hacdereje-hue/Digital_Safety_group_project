(() => {
  const translations = {
    en: {
      statusProtected:"STATUS: PROTECTED", threatLevel:"THREAT LEVEL:", elevated:"ELEVATED", sampleFeed:"SAMPLE FEED: fake job offers and OTP requests are rising",
      simTitle:"Is This Message Safe?", simLead:"Look at the message below and decide if it is a phishing attempt.", fromLabel:"From:", subjectLabel:"Subject:", sampleSubject:"Your Account Will Be Suspended!", sampleGreeting:"Dear customer, we noticed unusual activity.", clickHere:"Click here", sampleUrgency:"within 24 hours to avoid account suspension.", checkLink:"Check Link", yourChoice:"Your answer", chooseOne:"Choose one answer", safeMessage:"Safe message", phishingMessage:"Phishing message", submitAnswer:"Submit answer", chooseError:"Please choose an answer before submitting.", correctFlags:"Correct. 3 red flags", flagExplanation:"1. The sender domain is misspelled. 2. It creates urgency with a 24-hour threat. 3. It uses a generic greeting instead of your name.", wrongAnswer:"Not quite. Try again.", wrongExplanation:"This message is a phishing attempt. Look for the misspelled sender domain, the urgent 24-hour threat and the generic greeting.", linkWarningKicker:"LINK SAFETY", linkWarningTitle:"Do not open suspicious links", linkWarningText:"This is a demonstration link. The sender domain imitates a familiar brand. Do not click links in unexpected messages; visit the official website or app yourself.", gotIt:"Got it"
    },
    am: {
      statusProtected:"ሁኔታ፦ የተጠበቀ", threatLevel:"የአደጋ ደረጃ፦", elevated:"ከፍ ያለ", sampleFeed:"የሙከራ መረጃ፦ የሐሰት ሥራ ቅናሾችና OTP ጥያቄዎች እየጨመሩ ነው",
      simTitle:"ይህ መልእክት ደህንነቱ የተጠበቀ ነው?", simLead:"ከታች ያለውን መልእክት ይመልከቱና የማስገር ሙከራ መሆኑን ይወስኑ።", fromLabel:"ከ፦", subjectLabel:"ርዕስ፦", sampleSubject:"መለያዎ ይታገዳል!", sampleGreeting:"ውድ ደንበኛ፣ ያልተለመደ እንቅስቃሴ አስተውለናል።", clickHere:"እዚህ ይጫኑ", sampleUrgency:"መለያዎ እንዳይታገድ በ24 ሰዓት ውስጥ።", checkLink:"ሊንኩን ይመርምሩ", yourChoice:"የእርስዎ መልስ", chooseOne:"አንድ መልስ ይምረጡ", safeMessage:"ደህንነቱ የተጠበቀ መልእክት", phishingMessage:"የማስገር መልእክት", submitAnswer:"መልስ ያስገቡ", chooseError:"ከማስገባትዎ በፊት መልስ ይምረጡ።", correctFlags:"ትክክል። 3 የአደጋ ምልክቶች", flagExplanation:"1. የላኪው ዶሜይን በስህተት ተጽፏል። 2. የ24 ሰዓት ማስፈራሪያ ቸኳይነት ይፈጥራል። 3. ስምዎን ሳይጠቅስ አጠቃላይ ሰላምታ ይጠቀማል።", wrongAnswer:"ትክክል አይደለም። እንደገና ይሞክሩ።", wrongExplanation:"ይህ የማስገር ሙከራ ነው። የተሳሳተውን የላኪ ዶሜይን፣ የ24 ሰዓት ጫናና አጠቃላይ ሰላምታ ይመልከቱ።", linkWarningKicker:"የሊንክ ደህንነት", linkWarningTitle:"አጠራጣሪ ሊንኮችን አይክፈቱ", linkWarningText:"ይህ የማሳያ ሊንክ ነው። የላኪው ዶሜይን የታወቀ ብራንድን ይመስላል። በማይጠበቅ መልእክት ያሉ ሊንኮችን አይጫኑ፤ ይልቁንስ ኦፊሴላዊውን ድረ-ገጽ ወይም መተግበሪያ በራስዎ ይክፈቱ።", gotIt:"ገባኝ"
    },
    om: {
      statusProtected:"HAALA: EEGAMEERA", threatLevel:"SADARKAA BAALAA:", elevated:"OL AANAA", sampleFeed:"ODEEFFANNOO FAKKEESSAA: hojii sobaa fi gaaffiin OTP dabalaa jiru",
      simTitle:"Ergaan kun nageenya qabaa?", simLead:"Ergaa armaan gadii ilaaliitii yaalii phishing ta'uu isaa murteessi.", fromLabel:"Irraa:", subjectLabel:"Mata-duree:", sampleSubject:"Akkaawuntiin kee ni cufama!", sampleGreeting:"Maamila kabajamaa, sochii hin baratamne argineerra.", clickHere:"As tuqi", sampleUrgency:"akkaawuntiin kee hin cufamneef sa'aatii 24 keessatti.", checkLink:"Liinkii qoradhu", yourChoice:"Deebii kee", chooseOne:"Deebii tokko filadhu", safeMessage:"Ergaa nageenya qabu", phishingMessage:"Ergaa phishing", submitAnswer:"Deebii ergi", chooseError:"Osoo hin erginiin dura deebii filadhu.", correctFlags:"Sirrii. Mallattoolee balaa 3", flagExplanation:"1. Domeeniin ergaa erge dogoggoraan barreeffameera. 2. Akeekkachiisa sa'aatii 24 tiin ariifachiisa. 3. Maqaa kee osoo hin fayyadamiin nagaa waliigalaa fayyadama.", wrongAnswer:"Sirrii miti. Irra deebi'i yaali.", wrongExplanation:"Ergaan kun yaalii phishing dha. Domeenii dogoggoraa, ariifachiisummaa sa'aatii 24 fi nagaa waliigalaa ilaali.", linkWarningKicker:"NAGEENYA LIINKII", linkWarningTitle:"Liinkii shakkisiisaa hin banin", linkWarningText:"Kun liinkii agarsiisaati. Domeeniin ergaa erge maqaa dhaabbata beekamaa fakkeessa. Ergaa hin eegamne keessaa liinkii hin tuqin; marsariitii ykn appii sirrii ofii keetiin bani.", gotIt:"Tole"
    }
  };

  if (window.CS && typeof CS.addText === "function") CS.addText(translations);
  const answerError = document.getElementById("answerError");
  const feedback = document.getElementById("feedbackCard");
  const feedbackTitle = document.getElementById("feedbackTitle");
  const feedbackText = document.getElementById("feedbackText");
  const dialog = document.getElementById("linkWarning");
  const currentLang = () => document.documentElement.lang || "en";
  const tr = key => (translations[currentLang()] || translations.en)[key] || translations.en[key];

  document.getElementById("submitAnswer").addEventListener("click", () => {
    const selected = document.querySelector('input[name="messageAnswer"]:checked');
    if (!selected) { answerError.hidden = false; return; }
    answerError.hidden = true;
    const correct = selected.value === "phishing";
    feedback.classList.toggle("is-correct", correct);
    feedback.classList.toggle("is-wrong", !correct);
    feedbackTitle.textContent = tr(correct ? "correctFlags" : "wrongAnswer");
    feedbackText.textContent = tr(correct ? "flagExplanation" : "wrongExplanation");
  });
  document.querySelectorAll('input[name="messageAnswer"]').forEach(input => input.addEventListener("change", () => { answerError.hidden = true; }));
  const showWarning = () => dialog.showModal();
  document.getElementById("checkLink").addEventListener("click", showWarning);
  document.getElementById("checkLinkButton").addEventListener("click", showWarning);
  if (window.CS && typeof CS.wireDialog === "function") CS.wireDialog(dialog);
  else dialog.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => dialog.close()));
})();
