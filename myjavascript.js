
let currentLevel = "";
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let answered = false;

let language = "en";

const translations = {
    en: {
        mainTitle: "Cybersecurity Quiz",
        mainDescription: "Choose your level and test your digital safety knowledge.",
        beginnerTitle: "Beginner",
        beginnerDescription: "Learn the basic rules of staying safe online.",
        intermediateTitle: "Intermediate",
        intermediateDescription: "Learn how to recognize common online threats.",
        advancedTitle: "Advanced",
        advancedDescription: "Apply your knowledge to real-life digital situations.",
        question: "Question",
        of: "of",
        hint: "💡 Hint",
        next: "Next Question →",
        continue: "Continue →",
        progress: "Your Progress",
        badges: "Your Badges",
        score: "Your Score",
        correctAnswers: "Correct answers",
        badgeNote: "Score at least 4 out of 5 to earn a level badge.",
        back: "← Back to Levels",
        resultTitle: "Level Completed!",
        resultDescription: "You have completed this level.",
        passed: "Congratulations! You earned this level's badge.",
        failed: "Good effort! Try again to earn your badge.",
        retry: "Try Again",
        choose: "Choose Another Level",
        correct: "Correct answer!",
        incorrect: "Not quite right. Here is the correct answer.",
        selectAnswer: "Please select an answer first.",
        earned: "Badge Earned!",
        notEarned: "Badge Not Earned",
        questionCount: "5 Questions"
    },

    om: {
        mainTitle: "Gaaffii Nageenya Saayibarii",
        mainDescription: "Sadarkaa kee filadhu, beekumsa nageenya dijitaalaa kees qoradhu.",
        beginnerTitle: "Jalqabaa",
        beginnerDescription: "Seerota bu'uuraa interneetii irratti of eegu baradhu.",
        intermediateTitle: "Giddugaleessa",
        intermediateDescription: "Balaa interneetii irratti mul'atu adda baasuu baradhu.",
        advancedTitle: "Ogeessa",
        advancedDescription: "Beekumsa kee haala jireenya dhugaa keessatti fayyadami.",
        question: "Gaaffii",
        of: "keessaa",
        hint: "💡 Gorsa",
        next: "Gaaffii Itti Aanu →",
        continue: "Itti Fufi →",
        progress: "Adeemsa Kee",
        badges: "Badges Kee",
        score: "Qabxii Kee",
        correctAnswers: "Deebii sirrii",
        badgeNote: "Badge sadarkaa argachuuf 5 keessaa yoo xiqqaate 4 argadhu.",
        back: "← Gara Sadarkaatti Deebi'i",
        resultTitle: "Sadarkaa Xumurame!",
        resultDescription: "Sadarkaa kana xumuratteetta.",
        passed: "Baga gammaddan! Badge sadarkaa kanaa argatteetta.",
        failed: "Yaalii gaarii! Badge argachuuf irra deebi'ii yaali.",
        retry: "Irra Deebi'i",
        choose: "Sadarkaa Biraa Filadhu",
        correct: "Deebiin kee sirrii dha!",
        incorrect: "Deebiin kee sirrii miti. Deebiin sirrii kunooti.",
        selectAnswer: "Dura deebii tokko filadhu.",
        earned: "Badge Argatteetta!",
        notEarned: "Badge Hin Argatin",
        questionCount: "Gaaffii 5"
    },

    am: {
        mainTitle: "የሳይበር ደህንነት ጥያቄዎች",
        mainDescription: "ደረጃህን ምረጥ እና የዲጂታል ደህንነት እውቀትህን ፈትሽ።",
        beginnerTitle: "ጀማሪ",
        beginnerDescription: "በኢንተርኔት ላይ ደህንነትህን የምትጠብቅባቸውን መሠረታዊ ህጎች ተማር።",
        intermediateTitle: "መካከለኛ",
        intermediateDescription: "በኢንተርኔት ላይ የሚከሰቱ የተለመዱ አደጋዎችን መለየት ተማር።",
        advancedTitle: "ከፍተኛ",
        advancedDescription: "እውቀትህን በእውነተኛ የዲጂታል ሁኔታዎች ላይ ተግብር።",
        question: "ጥያቄ",
        of: "ከ",
        hint: "💡 ፍንጭ",
        next: "ቀጣይ ጥያቄ →",
        continue: "ቀጥል →",
        progress: "እድገትህ",
        badges: "የአሸናፊነት ምልክቶች",
        score: "ውጤትህ",
        correctAnswers: "ትክክለኛ መልሶች",
        badgeNote: "የደረጃ ምልክት ለማግኘት ከ5 ቢያንስ 4 አግኝ።",
        back: "← ወደ ደረጃዎች ተመለስ",
        resultTitle: "ደረጃው ተጠናቋል!",
        resultDescription: "ይህንን ደረጃ ጨርሰሃል።",
        passed: "እንኳን ደስ አለህ! የዚህን ደረጃ ምልክት አግኝተሃል።",
        failed: "ጥሩ ሙከራ! ምልክቱን ለማግኘት እንደገና ሞክር።",
        retry: "እንደገና ሞክር",
        choose: "ሌላ ደረጃ ምረጥ",
        correct: "ትክክለኛ መልስ!",
        incorrect: "ትክክለኛ አይደለም። ትክክለኛው መልስ ይህ ነው።",
        selectAnswer: "እባክህ መጀመሪያ መልስ ምረጥ።",
        earned: "ምልክት አግኝተሃል!",
        notEarned: "ምልክት አላገኘህም",
        questionCount: "5 ጥያቄዎች"
    }
};

const questions = {

    beginner: [
        {
            q: {
                en: "What is the best way to choose a password?",
                om: "Karaa gaarii jecha icciitii itti filattu kami?",
                am: "የይለፍ ቃል ለመምረጥ በጣም ጥሩው መንገድ የትኛው ነው?"
            },
            options: [
                {
                    en: "Use your name",
                    om: "Maqaa kee fayyadami",
                    am: "ስምህን ተጠቀም"
                },
                {
                    en: "Use a mix of letters, numbers and symbols",
                    om: "Qubee, lakkoofsa fi mallattoolee walitti maki",
                    am: "ፊደሎችን፣ ቁጥሮችን እና ምልክቶችን ቀላቅለህ ተጠቀም"
                },
                {
                    en: "Use 123456",
                    om: "123456 fayyadami",
                    am: "123456 ተጠቀም"
                }
            ],
            correct: 1,
            hint: {
                en: "A strong password should be difficult for others to guess.",
                om: "Jecha icciitii cimaa namoonni biroo tilmaamuun rakkisaa ta'uu qaba.",
                am: "ጠንካራ የይለፍ ቃል ሌሎች ሰዎች ለመገመት አስቸጋሪ መሆን አለበት።"
            },
            explanation: {
                en: "A combination of letters, numbers and symbols makes a password stronger.",
                om: "Qubee, lakkoofsa fi mallattoolee walitti makuun jecha icciitii cimaa taasisa.",
                am: "ፊደሎችን፣ ቁጥሮችን እና ምልክቶችን መቀላቀል የይለፍ ቃልን የበለጠ ጠንካራ ያደርገዋል።"
            }
        },

        {
            q: {
                en: "What is phishing?",
                om: "Phishing jechuun maal jechuudha?",
                am: "ፊሺንግ (Phishing) ምን ማለት ነው?"
            },
            options: [
                {
                    en: "A way to protect your computer",
                    om: "Karaa kompiitara kee itti eegdu",
                    am: "ኮምፒውተርህን የምትጠብቅበት መንገድ"
                },
                {
                    en: "A trick used to steal personal information",
                    om: "Odeeffannoo dhuunfaa hatuuf mala gowwoomsaa",
                    am: "የግል መረጃን ለመስረቅ የሚደረግ ማታለያ"
                },
                {
                    en: "A type of computer",
                    om: "Gosa kompiitaraa",
                    am: "የኮምፒውተር አይነት"
                }
            ],
            correct: 1,
            hint: {
                en: "It often comes through fake messages or emails.",
                om: "Yeroo baay'ee ergaa sobaa ykn imeelii sobaa dhufa.",
                am: "ብዙ ጊዜ በሐሰተኛ መልዕክቶች ወይም ኢሜይሎች ይመጣል።"
            },
            explanation: {
                en: "Phishing is a trick used to make people reveal private information.",
                om: "Phishing jechuun namoota odeeffannoo dhuunfaa akka kennan gochuuf gowwoomsuudha.",
                am: "ፊሺንግ ሰዎች የግል መረጃቸውን እንዲሰጡ ለማታለል የሚደረግ ዘዴ ነው።"
            }
        },

        {
            q: {
                en: "Where should you download mobile applications?",
                om: "Appilikeeshinii bilbila harkaa eessaa buufachuu qabda?",
                am: "የሞባይል መተግበሪያዎችን ከየት ማውረድ አለብህ?"
            },
            options: [
                {
                    en: "From unknown websites",
                    om: "Weebsaayitii hin beekamne irraa",
                    am: "ከማይታወቁ ድረ-ገጾች"
                },
                {
                    en: "From official app stores",
                    om: "Iddoo appii ofiisaa irraa",
                    am: "ከኦፊሴላዊ የመተግበሪያ መደብሮች"
                },
                {
                    en: "From random links",
                    om: "Linkii tasaa irraa",
                    am: "ከዘፈቀደ ሊንኮች"
                }
            ],
            correct: 1,
            hint: {
                en: "Choose a trusted source that checks applications.",
                om: "Madda amanamaa appii qoratu filadhu.",
                am: "መተግበሪያዎችን የሚመረምር የታመነ ምንጭ ምረጥ።"
            },
            explanation: {
                en: "Official app stores provide a safer way to download applications.",
                om: "Iddoowwan appii ofiisaa appii buufachuuf karaa nageenya qabu kennu.",
                am: "ኦፊሴላዊ የመተግበሪያ መደብሮች መተግበሪያዎችን በደህና ለማውረድ ይረዳሉ።"
            }
        },

        {
            q: {
                en: "Which information should you avoid sharing publicly?",
                om: "Odeeffannoo kam uummataaf qooduu irraa of qusachuu qabda?",
                am: "የትኛውን መረጃ በይፋ ማጋራት መቆጠብ አለብህ?"
            },
            options: [
                {
                    en: "Your favorite color",
                    om: "Halluu jaallattu",
                    am: "የምትወደው ቀለም"
                },
                {
                    en: "Your password and private details",
                    om: "Jecha icciitii fi odeeffannoo dhuunfaa kee",
                    am: "የይለፍ ቃልህን እና የግል መረጃህን"
                },
                {
                    en: "Your favorite sport",
                    om: "Ispoortii jaallattu",
                    am: "የምትወደው ስፖርት"
                }
            ],
            correct: 1,
            hint: {
                en: "Think about information that could give someone access to your accounts.",
                om: "Odeeffannoo namni biraa akkaawuntii kee seenuuf gargaaru yaadi.",
                am: "ሌላ ሰው ወደ መለያህ እንዲገባ ሊረዳው ስለሚችል መረጃ አስብ።"
            },
            explanation: {
                en: "Passwords and private details should never be shared publicly.",
                om: "Jecha icciitii fi odeeffannoo dhuunfaa uummataaf qooduun hin qabu.",
                am: "የይለፍ ቃሎችን እና የግል መረጃዎችን በይፋ ማጋራት የለብህም።"
            }
        },

        {
            q: {
                en: "What should you do if an application asks for unnecessary permissions?",
                om: "Yoo appiin hayyama hin barbaachifne gaafate maal gochuu qabda?",
                am: "አንድ መተግበሪያ አላስፈላጊ ፈቃድ ከጠየቀ ምን ማድረግ አለብህ?"
            },
            options: [
                {
                    en: "Allow everything",
                    om: "Hundaaf hayyami",
                    am: "ሁሉንም ፍቀድ"
                },
                {
                    en: "Deny unnecessary permissions",
                    om: "Hayyama hin barbaachifne dhoowi",
                    am: "አላስፈላጊ ፈቃዶችን ከልክል"
                },
                {
                    en: "Share your password",
                    om: "Jecha icciitii kee qoodi",
                    am: "የይለፍ ቃልህን አጋራ"
                }
            ],
            correct: 1,
            hint: {
                en: "An application should only access what it needs to work.",
                om: "Appiin hojii isaa raawwachuuf waan barbaachisu qofa argachuu qaba.",
                am: "መተግበሪያው ለመስራት የሚያስፈልገውን ብቻ መድረስ አለበት።"
            },
            explanation: {
                en: "Check permissions carefully and deny access that is not needed.",
                om: "Hayyama sirriitti ilaali; kan hin barbaachifne dhoowi.",
                am: "ፈቃዶችን በጥንቃቄ መርምር እና የማያስፈልጉትን ከልክል።"
            }
        }
    ],

    intermediate: [
        {
            q: {
                en: "How can you recognize a suspicious website?",
                om: "Weebsaayitii shakkisiisaa akkamitti adda baasuu dandeessa?",
                am: "አጠራጣሪ ድረ-ገጽን እንዴት መለየት ትችላለህ?"
            },
            options: [
                {
                    en: "It has a strange address or spelling mistakes",
                    om: "Teessoo adda ta'e ykn dogoggora qubee qaba",
                    am: "የተለየ አድራሻ ወይም የፊደል ስህተት አለው"
                },
                {
                    en: "It has clear information",
                    om: "Odeeffannoo ifa ta'e qaba",
                    am: "ግልጽ መረጃ አለው"
                },
                {
                    en: "It belongs to a trusted organization",
                    om: "Dhaabbata amanamaa ta'eef kan jiru",
                    am: "የታመነ ድርጅት ነው"
                }
            ],
            correct: 0,
            hint: {
                en: "Look carefully at the website address.",
                om: "Teessoo weebsaayitii sirriitti ilaali.",
                am: "የድረ-ገጹን አድራሻ በጥንቃቄ ተመልከት።"
            },
            explanation: {
                en: "Unusual addresses and spelling mistakes can be warning signs.",
                om: "Teessoon adda ta'e fi dogoggorri qubee mallattoo akeekkachiisaa ta'uu danda'u.",
                am: "ያልተለመዱ አድራሻዎችና የፊደል ስህተቶች የማስጠንቀቂያ ምልክቶች ሊሆኑ ይችላሉ።"
            }
        },

        {
            q: {
                en: "Someone calls and asks for your OTP. What should you do?",
                om: "Namni tokko bilbiluun OTP kee yoo gaafate maal gochuu qabda?",
                am: "አንድ ሰው ደውሎ የOTP ኮድህን ከጠየቀ ምን ማድረግ አለብህ?"
            },
            options: [
                {
                    en: "Give the code to the caller",
                    om: "Koodii sana nama bilbileef kenni",
                    am: "ኮዱን ለደዋዩ ስጥ"
                },
                {
                    en: "Refuse to share it",
                    om: "Kennuu didi",
                    am: "መስጠትን እምቢ በል"
                },
                {
                    en: "Post it online",
                    om: "Intarneetii irratti maxxansi",
                    am: "በኢንተርኔት ላይ አጋራው"
                }
            ],
            correct: 1,
            hint: {
                en: "An OTP is a private security code.",
                om: "OTP koodii nageenyaa dhuunfaa ti.",
                am: "OTP የግል የደህንነት ኮድ ነው።"
            },
            explanation: {
                en: "Never share an OTP with another person, even if they claim to be from a company.",
                om: "OTP nama biraatiif hin kennin, yoo hojjetaa dhaabbata ta'uu himellee.",
                am: "ሌላ ሰው ከድርጅት ነኝ ቢልም OTP ኮድህን ፈጽሞ አትስጥ።"
            }
        },

        {
            q: {
                en: "Which action helps protect your social media privacy?",
                om: "Gocha kamtu iccitii miidiyaa hawaasaa kee eeguuf gargaara?",
                am: "የማህበራዊ ሚዲያ ግላዊነትህን ለመጠበቅ የትኛው እርምጃ ይረዳል?"
            },
            options: [
                {
                    en: "Accept every friend request",
                    om: "Gaaffii hiriyummaa hunda fudhadhu",
                    am: "ሁሉንም የጓደኝነት ጥያቄዎች ተቀበል"
                },
                {
                    en: "Make your account public",
                    om: "Akkaawuntii kee uummataaf banaa godhi",
                    am: "መለያህን ለሁሉም ክፍት አድርግ"
                },
                {
                    en: "Review your privacy settings",
                    om: "Qindaa'ina iccitii kee sakatta'i",
                    am: "የግላዊነት ቅንብሮችህን መርምር"
                }
            ],
            correct: 2,
            hint: {
                en: "Check who can see your posts and personal details.",
                om: "Eenyutu maxxansa fi odeeffannoo dhuunfaa kee arguu akka danda'u ilaali.",
                am: "ማን ልጥፎችህንና የግል መረጃህን ማየት እንደሚችል ተመልከት።"
            },
            explanation: {
                en: "Privacy settings help control who can see your information.",
                om: "Qindaa'inni iccitii eenyutu odeeffannoo kee akka argu to'ata.",
                am: "የግላዊነት ቅንብሮች መረጃህን ማን ማየት እንደሚችል ይቆጣጠራሉ።"
            }
        },

        {
            q: {
                en: "A friend sends you an urgent message asking for money. What should you do?",
                om: "Hiriyyaan kee ergaa ariifachiisaa maallaqa gaafatu yoo siif erge maal goota?",
                am: "ጓደኛህ በአስቸኳይ ገንዘብ የሚጠይቅ መልዕክት ከላከልህ ምን ታደርጋለህ?"
            },
            options: [
                {
                    en: "Send the money immediately",
                    om: "Battalumatti maallaqa ergi",
                    am: "ወዲያውኑ ገንዘብ ላክ"
                },
                {
                    en: "Verify by calling their usual number",
                    om: "Lakkoofsa bilbilaa isaa duraanii irratti bilbilii mirkaneessi",
                    am: "በተለመደው ስልክ ቁጥሩ ደውለህ አረጋግጥ"
                },
                {
                    en: "Share your banking password",
                    om: "Jecha icciitii baankii kee qoodi",
                    am: "የባንክ የይለፍ ቃልህን አጋራ"
                }
            ],
            correct: 1,
            hint: {
                en: "Someone may be pretending to be your friend.",
                om: "Namni tokko hiriyyaa kee fakkaachuu danda'a.",
                am: "አንድ ሰው ጓደኛህን መስሎ ሊታይ ይችላል።"
            },
            explanation: {
                en: "Always confirm unusual money requests using a trusted contact method.",
                om: "Gaaffii maallaqaa hin baratamne karaa amanamaa ta'een mirkaneessi.",
                am: "ያልተለመዱ የገንዘብ ጥያቄዎችን በታመነ መንገድ ሁልጊዜ አረጋግጥ።"
            }
        },

        {
            q: {
                en: "What is the safest choice when using public Wi-Fi?",
                om: "Wi-Fi uummataa yeroo fayyadamtu filannoon nageenya qabu kami?",
                am: "የህዝብ Wi-Fi ስትጠቀም ደህንነቱ የተጠበቀው ምርጫ የትኛው ነው?"
            },
            options: [
                {
                    en: "Access your sensitive accounts without checking",
                    om: "Akkaawuntii iccitii kee osoo hin qoratin seeni",
                    am: "የግል መለያዎችህን ሳታረጋግጥ ተጠቀም"
                },
                {
                    en: "Avoid sensitive activities on untrusted networks",
                    om: "Network amanamaa hin taane irratti hojii iccitii ta'e irraa fagaadhu",
                    am: "በማይታመን ኔትወርክ ላይ ሚስጥራዊ ስራዎችን አስወግድ"
                },
                {
                    en: "Share your password with others",
                    om: "Jecha icciitii kee namoota biroo waliin qoodi",
                    am: "የይለፍ ቃልህን ለሌሎች አጋራ"
                }
            ],
            correct: 1,
            hint: {
                en: "Public networks may not be secure.",
                om: "Network uummataa nageenya guutuu qabaachuu dhiisuu danda'a.",
                am: "የህዝብ ኔትወርኮች ሙሉ በሙሉ ደህንነታቸው የተጠበቀ ላይሆን ይችላል።"
            },
            explanation: {
                en: "Avoid accessing sensitive accounts or making important transactions on untrusted public Wi-Fi.",
                om: "Wi-Fi uummataa amanamaa hin taane irratti akkaawuntii iccitii seenuu ykn hojii maallaqaa raawwachuu irraa fagaadhu.",
                am: "በማይታመን የህዝብ Wi-Fi ላይ ሚስጥራዊ መለያዎችን ከመጠቀም ወይም አስፈላጊ ግብይቶችን ከማድረግ ተቆጠብ።"
            }
        }
    ],

    advanced: [
        {
            q: {
                en: "What is the main purpose of two-factor authentication (2FA)?",
                om: "Kaayyoon guddaan mirkaneessa tarkaanfii lamaa (2FA) maali?",
                am: "የሁለት-ደረጃ ማረጋገጫ (2FA) ዋና ዓላማ ምንድነው?"
            },
            options: [
                {
                    en: "To make your internet faster",
                    om: "Intarneetii kee saffisaa gochuuf",
                    am: "ኢንተርኔትህን ለማፋጠን"
                },
                {
                    en: "To add another layer of account security",
                    om: "Eegumsa dabalataa akkaawuntii irratti dabaluuf",
                    am: "ለመለያህ ተጨማሪ የደህንነት ንብርብር ለመጨመር"
                },
                {
                    en: "To remove your password",
                    om: "Jecha icciitii kee balleessuuf",
                    am: "የይለፍ ቃልህን ለማስወገድ"
                }
            ],
            correct: 1,
            hint: {
                en: "It uses more than one way to verify your identity.",
                om: "Eenymmaa kee mirkaneessuuf karaa tokkoo ol fayyadama.",
                am: "ማንነትህን ለማረጋገጥ ከአንድ በላይ ዘዴ ይጠቀማል።"
            },
            explanation: {
                en: "2FA adds an extra verification step, making account access more secure.",
                om: "2FA tarkaanfii mirkaneessaa dabalataa dabaluun akkaawuntii kee caalaatti eega.",
                am: "2FA ተጨማሪ የማረጋገጫ ደረጃ በመጨመር መለያህን የበለጠ ይጠብቃል።"
            }
        },

        {
            q: {
                en: "You receive an unexpected email attachment. What is the safest action?",
                om: "Faayila imeelii hin eegamne yoo argatte gochi nageenya qabu kami?",
                am: "ያልጠበቅከው የኢሜይል አባሪ ከደረሰህ ደህንነቱ የተጠበቀው እርምጃ ምንድነው?"
            },
            options: [
                {
                    en: "Open it immediately",
                    om: "Battalumatti bani",
                    am: "ወዲያውኑ ክፈተው"
                },
                {
                    en: "Check the sender and verify the attachment",
                    om: "Ergaa erge sakatta'iitii faayila mirkaneessi",
                    am: "ላኪውን እና አባሪውን አረጋግጥ"
                },
                {
                    en: "Forward it to everyone",
                    om: "Nama hundaaf dabarsi",
                    am: "ለሁሉም አስተላልፈው"
                }
            ],
            correct: 1,
            hint: {
                en: "Unexpected files may contain harmful software.",
                om: "Faayiloonni hin eegamne sooftiweerii miidhaa geessisu qabaachuu danda'u.",
                am: "ያልተጠበቁ ፋይሎች ጎጂ ሶፍትዌር ሊይዙ ይችላሉ።"
            },
            explanation: {
                en: "Verify unexpected attachments before opening them. If unsure, ask the sender through a separate trusted method.",
                om: "Faayila hin eegamne banuu dura mirkaneessi. Yoo shakkite karaa amanamaa biraatiin nama erge gaafadhu.",
                am: "ያልተጠበቁ አባሪዎችን ከመክፈትህ በፊት አረጋግጥ። ከተጠራጠርክ ላኪውን በተለየ የታመነ መንገድ ጠይቅ።"
            }
        },

        {
            q: {
                en: "What does data privacy mean?",
                om: "Iccitiin odeeffannoo jechuun maal jechuudha?",
                am: "የዳታ ግላዊነት ምን ማለት ነው?"
            },
            options: [
                {
                    en: "Controlling how personal information is collected and used",
                    om: "Odeeffannoon dhuunfaa akkamitti akka walitti qabamu fi itti fayyadamu to'achuu",
                    am: "የግል መረጃ እንዴት እንደሚሰበሰብና እንደሚጠቀም መቆጣጠር"
                },
                {
                    en: "Sharing all information publicly",
                    om: "Odeeffannoo hunda uummataaf qooduu",
                    am: "ሁሉንም መረጃ በይፋ ማጋራት"
                },
                {
                    en: "Deleting every application",
                    om: "Appilikeeshinii hunda haquu",
                    am: "ሁሉንም መተግበሪያዎች ማጥፋት"
                }
            ],
            correct: 0,
            hint: {
                en: "Think about who can access your personal information.",
                om: "Eenyutu odeeffannoo dhuunfaa kee argachuu akka danda'u yaadi.",
                am: "የግል መረጃህን ማን ማግኘት እንደሚችል አስብ።"
            },
            explanation: {
                en: "Data privacy is about protecting personal information and controlling its use.",
                om: "Iccitiin odeeffannoo odeeffannoo dhuunfaa eeguufi itti fayyadama isaa to'achuu dha.",
                am: "የዳታ ግላዊነት የግል መረጃን መጠበቅና አጠቃቀሙን መቆጣጠር ነው።"
            }
        },

        {
            q: {
                en: "What is identity theft?",
                om: "Hatamuu eenyummaa jechuun maal jechuudha?",
                am: "የማንነት ስርቆት ምን ማለት ነው?"
            },
            options: [
                {
                    en: "Someone using your personal information without permission",
                    om: "Namni tokko odeeffannoo dhuunfaa kee hayyama malee fayyadamuu",
                    am: "አንድ ሰው ያለፈቃድህ የግል መረጃህን መጠቀም"
                },
                {
                    en: "Changing your profile picture",
                    om: "Suuraa piroofaayilii kee jijjiiruu",
                    am: "የመገለጫ ፎቶህን መቀየር"
                },
                {
                    en: "Updating your application",
                    om: "Appilikeeshinii kee haaromsuu",
                    am: "መተግበሪያህን ማዘመን"
                }
            ],
            correct: 0,
            hint: {
                en: "It involves someone pretending to be you.",
                om: "Namni biraa akka si ta'e fakkeessuu of keessaa qaba.",
                am: "ሌላ ሰው አንተን መምሰልን ያካትታል።"
            },
            explanation: {
                en: "Identity theft happens when someone uses another person's personal information without permission.",
                om: "Hatamuun eenyummaa kan ta'u namni tokko odeeffannoo dhuunfaa nama biraa hayyama malee yeroo fayyadamu dha.",
                am: "የማንነት ስርቆት አንድ ሰው የሌላ ሰውን የግል መረጃ ያለፈቃድ ሲጠቀም ይከሰታል።"
            }
        },

        {
            q: {
                en: "What should you do if you think your online account has been compromised?",
                om: "Yoo akkaawuntiin kee miidhame jette shakkite maal gochuu qabda?",
                am: "የኦንላይን መለያህ ተጠቅቷል ብለህ ከጠረጠርክ ምን ማድረግ አለብህ?"
            },
            options: [
                {
                    en: "Ignore the problem",
                    om: "Rakkoo sana dhiisi",
                    am: "ችግሩን ተወው"
                },
                {
                    en: "Change your password and report the issue",
                    om: "Jecha icciitii kee jijjiiriitii rakkoo gabaasi",
                    am: "የይለፍ ቃልህን ቀይር እና ችግሩን ሪፖርት አድርግ"
                },
                {
                    en: "Share your account details publicly",
                    om: "Odeeffannoo akkaawuntii kee uummataaf qoodi",
                    am: "የመለያህን መረጃ በይፋ አጋራ"
                }
            ],
            correct: 1,
            hint: {
                en: "Act quickly to protect your account.",
                om: "Akkaawuntii kee eeguuf saffisaan tarkaanfii fudhadhu.",
                am: "መለያህን ለመጠበቅ በፍጥነት እርምጃ ውሰድ።"
            },
            explanation: {
                en: "Secure the account, change the password from a trusted device, and contact the service provider if needed.",
                om: "Akkaawuntii kee eegi, meeshaa amanamaa irraa jecha icciitii jijjiiri, yoo barbaachise tajaajila kennu qunnami.",
                am: "መለያህን ጠብቅ፣ ከታመነ መሣሪያ የይለፍ ቃልህን ቀይር እና ካስፈለገ አገልግሎት ሰጪውን አነጋግር።"
            }
        }
    ]
};

function updateLanguage() {

    const t = translations[language];

    document.getElementById("mainTitle").textContent = t.mainTitle;
    document.getElementById("mainDescription").textContent = t.mainDescription;

    document.getElementById("beginnerTitle").textContent = t.beginnerTitle;
    document.getElementById("beginnerDescription").textContent = t.beginnerDescription;

    document.getElementById("intermediateTitle").textContent = t.intermediateTitle;
    document.getElementById("intermediateDescription").textContent = t.intermediateDescription;

    document.getElementById("advancedTitle").textContent = t.advancedTitle;
    document.getElementById("advancedDescription").textContent = t.advancedDescription;

    document.getElementById("progressTitle").textContent = t.progress;
    document.getElementById("badgeTitle").textContent = t.badges;
    document.getElementById("scoreTitle").textContent = t.score;
    document.getElementById("correctAnswers").textContent = t.correctAnswers;
    document.getElementById("badgeNote").textContent = t.badgeNote;

    document.getElementById("badgeBeginner").textContent = t.beginnerTitle;
    document.getElementById("badgeIntermediate").textContent = t.intermediateTitle;
    document.getElementById("badgeAdvanced").textContent = t.advancedTitle;

    document.getElementById("backButton").textContent = t.back;
    document.getElementById("hintButton").textContent = t.hint;
    document.getElementById("retryButton").textContent = t.retry;
    document.getElementById("levelsButton").textContent = t.choose;

    document.querySelectorAll(".question-total").forEach(function(item) {
        item.textContent = t.questionCount;
    });

    document.getElementById("resultTitle").textContent = t.resultTitle;
    document.getElementById("resultDescription").textContent = t.resultDescription;

    if (currentLevel !== "" && !document.getElementById("quizScreen").hidden) {
        showQuestion();
    }

    if (!document.getElementById("resultScreen").hidden) {
        showResult();
    }
}
function startQuiz(level) {

    currentLevel = level;
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    answered = false;

    document.getElementById("levelScreen").hidden = true;
    document.getElementById("resultScreen").hidden = true;
    document.getElementById("quizScreen").hidden = false;

    showQuestion();
}

function showQuestion() {

    const t = translations[language];
    const question = questions[currentLevel][currentQuestion];

    selectedAnswer = null;
    answered = false;

    let number = currentQuestion + 1;
    let percentage = (number / 5) * 100;

    document.getElementById("questionNumber").textContent =
        t.question + " " + number + " " + t.of + " 5";

    document.getElementById("questionPercent").textContent =
        percentage + "%";

    document.getElementById("progressFill").style.width =
        percentage + "%";

    document.getElementById("sideQuestionNumber").textContent =
        t.question + " " + number + " / 5";

    document.getElementById("sideProgressFill").style.width =
        percentage + "%";

    document.getElementById("questionText").textContent =
        question.q[language];

    document.getElementById("currentScore").textContent = score;

    document.getElementById("feedbackText").hidden = true;
    document.getElementById("hintText").hidden = true;

    document.getElementById("nextButton").textContent = t.next;

    const answerList = document.getElementById("answerList");

    answerList.innerHTML = "";

    question.options.forEach(function(option, index) {

        const button = document.createElement("button");

        button.className = "answer-option";
        button.textContent = option[language];

        button.addEventListener("click", function() {
            selectAnswer(index);
        });

        answerList.appendChild(button);
    });
}

function selectAnswer(index) {

    if (answered) {
        return;
    }

    selectedAnswer = index;

    const buttons = document.querySelectorAll(".answer-option");

    buttons.forEach(function(button, buttonIndex) {

        button.classList.remove("selected");

        if (buttonIndex === index) {
            button.classList.add("selected");
        }
    });
}
document.getElementById("hintButton").addEventListener("click", function() {

    const question = questions[currentLevel][currentQuestion];

    const hintText = document.getElementById("hintText");

    hintText.textContent = question.hint[language];

    hintText.hidden = !hintText.hidden;
});
document.getElementById("nextButton").addEventListener("click", function() {

    const t = translations[language];
    if (selectedAnswer === null && !answered) {

        const feedback = document.getElementById("feedbackText");

        feedback.textContent = t.selectAnswer;
        feedback.hidden = false;

        return;
    }
    if (!answered) {

        const question = questions[currentLevel][currentQuestion];

        const buttons = document.querySelectorAll(".answer-option");

        answered = true;

        if (selectedAnswer === question.correct) {

            score++;

            document.getElementById("feedbackText").textContent =
                t.correct + " " + question.explanation[language];

        } else {

            document.getElementById("feedbackText").textContent =
                t.incorrect + " " +
                question.options[question.correct][language] +
                ". " + question.explanation[language];
        }

        buttons.forEach(function(button, index) {

            button.disabled = true;

            if (index === question.correct) {
                button.classList.add("correct");
            }

            if (index === selectedAnswer && selectedAnswer !== question.correct) {
                button.classList.add("incorrect");
            }
        });

        document.getElementById("feedbackText").hidden = false;
        document.getElementById("currentScore").textContent = score;

        this.textContent = t.continue;

    } else {
        currentQuestion++;

        if (currentQuestion < 5) {

            showQuestion();

        } else {

            document.getElementById("quizScreen").hidden = true;
            document.getElementById("resultScreen").hidden = false;

            showResult();
        }
    }
});

function showResult() {

    const t = translations[language];

    document.getElementById("finalScore").textContent = score + " / 5";

    if (score >= 4) {

        document.getElementById("resultIcon").textContent = "🏆";

        document.getElementById("resultMessage").textContent =
            t.earned + " " + t.passed;

    } else {

        document.getElementById("resultIcon").textContent = "📚";

        document.getElementById("resultMessage").textContent =
            t.notEarned + " " + t.failed;
    }
}
document.getElementById("retryButton").addEventListener("click", function() {

    startQuiz(currentLevel);

});

document.getElementById("levelsButton").addEventListener("click", function() {

    currentLevel = "";

    document.getElementById("resultScreen").hidden = true;
    document.getElementById("levelScreen").hidden = false;

});
document.getElementById("backButton").addEventListener("click", function() {

    const shouldLeave = confirm(
        "Are you sure you want to leave this quiz? Your current progress will be lost."
    );

    if (shouldLeave) {

        currentLevel = "";

        document.getElementById("quizScreen").hidden = true;
        document.getElementById("levelScreen").hidden = false;
    }
});

document.getElementById("languageSelect").addEventListener("change", function() {

    language = this.value;

    document.documentElement.lang = language === "om" ? "om" : language;

    updateLanguage();

});
updateLanguage();
