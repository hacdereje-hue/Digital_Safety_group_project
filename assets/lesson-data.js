const LESSON_DATA = {
    "password-security": [
    {
        category: "Introduction",
        title: "What is Password Security?",
        content: `
            <p>Password security is the practice of protecting your passwords
            from being stolen, guessed, or misused by unauthorized people.</p>

            <p>Passwords are one of the most common ways to protect online
            accounts, including email, social media, banking, and educational
            platforms.</p>

            <p>A strong password helps prevent unauthorized access to your
            personal information and digital accounts.</p>
        `
    },

    {
        category: "Lesson 1",
        title: "Characteristics of a Strong Password",
        content: `
            <p>A strong password should have the following characteristics:</p>

            <ul>
                <li><strong>Length:</strong> Use at least 12 characters.</li>
                <li><strong>Uniqueness:</strong> Use a different password
                for each important account.</li>
                <li><strong>Unpredictability:</strong> Avoid personal
                information such as your name or birthday.</li>
                <li><strong>Passphrases:</strong> Consider using a long,
                memorable combination of unrelated words.</li>
            </ul>
        `
    },

    {
        category: "Lesson 2",
        title: "Common Password Security Mistakes",
        content: `
            <p>Many people make mistakes that put their accounts at risk.</p>

            <ul>
                <li>Using simple passwords such as 123456.</li>
                <li>Using the same password for multiple accounts.</li>
                <li>Sharing passwords with other people.</li>
                <li>Writing passwords where unauthorized people can see them.</li>
                <li>Clicking suspicious links that request login information.</li>
            </ul>

            <p>Avoiding these mistakes helps keep your accounts safer.</p>
        `
    },

    {
        category: "Lesson 3",
        title: "Tips for Protecting Your Passwords",
        content: `
            <p>Follow these practices to improve your password security:</p>

            <ul>
                <li>Use a reputable password manager.</li>
                <li>Enable two-factor authentication (2FA).</li>
                <li>Never share your passwords.</li>
                <li>Change a password immediately if you believe it has
                been exposed.</li>
                <li>Always check that you are using the correct website
                before entering login details.</li>
            </ul>
        `
    },

    {
        category: "Lesson 4",
        title: "Weak vs Strong Passwords",
        content: `
            <p>Compare these examples to understand the difference:</p>

            <div class="password-example weak-password">
                <h3>Weak Password</h3>
                <p>123456</p>
                <span>Easy to guess and commonly used.</span>
            </div>

            <div class="password-example strong-password">
                <h3>Stronger Password Example</h3>
                <p>River!Cloud7-Mango#Tree</p>
                <span>Longer and less predictable.</span>
            </div>

            <p>These are illustrative examples. Do not use example passwords
            as your actual account passwords.</p>
        `
    },

    {
        category: "Lesson 5",
        title: "What You Should Remember",
        content: `
            <p>Remember these important password security principles:</p>

            <ul>
                <li>Create long and unique passwords.</li>
                <li>Never reuse passwords across important accounts.</li>
                <li>Keep your passwords private.</li>
                <li>Use a password manager when appropriate.</li>
                <li>Enable two-factor authentication whenever available.</li>
            </ul>

            <p>Your password is an important layer of protection for
            your digital identity.</p>
        `
    },

    {
        category: "Completion",
        title: "Congratulations!",
        content: `
            <p>You have reached the final page of the Password Security lesson.</p>

            <p>You have learned how to create strong passwords, avoid common
            mistakes, and protect your online accounts.</p>

            <p>Continue applying these practices whenever you use the internet.</p>
        `
    }

    ],

    "phishing-awareness": [
        {
    category: "Introduction",
    title: "What is Phishing?",
    content: `
        <p>Phishing is a type of cyberattack in which attackers
        pretend to be trustworthy individuals or organizations
        to trick people into revealing sensitive information.</p>

        <p>Attackers may try to steal passwords, banking details,
        verification codes, or personal information through
        fraudulent emails, messages, websites, and phone calls.</p>
    `
},

{
    category: "Lesson 1",
    title: "Common Types of Phishing",
    content: `
        <p>Phishing attacks can happen through different communication channels:</p>

        <ul>
            <li><strong>Email Phishing:</strong>
            Fake emails pretending to come from trusted organizations.</li>

            <li><strong>SMS Phishing (Smishing):</strong>
            Fraudulent text messages containing suspicious links or requests.</li>

            <li><strong>Voice Phishing (Vishing):</strong>
            Phone calls in which attackers pretend to be legitimate representatives.</li>

            <li><strong>Spear Phishing:</strong>
            Targeted attacks designed for a particular person or organization.</li>

            <li><strong>Social Media Phishing:</strong>
            Fake accounts or messages used to trick social media users.</li>
        </ul>
    `
}
,
{
    category: "Lesson 2",
    title: "Warning Signs of Phishing",
    content: `
        <p>Be careful when you notice these warning signs:</p>

        <ul>
            <li>Unexpected messages asking for passwords or personal information.</li>
            <li>Messages creating urgency or threatening account suspension.</li>
            <li>Suspicious links or unfamiliar website addresses.</li>
            <li>Unexpected attachments from unknown senders.</li>
            <li>Unusual sender email addresses or phone numbers.</li>
            <li>Messages promising unexpected prizes or rewards.</li>
            <li>Requests to share verification codes.</li>
        </ul>
    `
},

{
    category: "Lesson 3",
    title: "Example of a Phishing Message",
    content: `
        <p>Imagine receiving a message claiming that your account
        will be suspended unless you verify your information.</p>

        <div class="weak-password">
            <h3>Suspicious Message Example</h3>
            <p>
                Your account will be suspended today!
                Click this suspicious link to verify your password
                immediately.
            </p>
            <span>Warning: This message uses urgency and requests sensitive information.</span>
        </div>

        <p>This is suspicious because legitimate services should
        not ask you to reveal your password through an unexpected
        message or an unverified link.</p>
    `
},

{
    category: "Lesson 4",
    title: "How to Protect Yourself from Phishing",
    content: `
        <p>Follow these practices to protect yourself:</p>

        <ul>
            <li>Do not click suspicious links in unexpected messages.</li>
            <li>Verify the sender through an official communication channel.</li>
            <li>Never share passwords or verification codes.</li>
            <li>Check website addresses carefully before entering information.</li>
            <li>Avoid opening unexpected attachments.</li>
            <li>Enable multi-factor authentication on your accounts.</li>
            <li>Report suspicious messages to the relevant service provider.</li>
        </ul>
    `
},

{
    category: "Lesson 5",
    title: "What to Do If You Receive a Phishing Message",
    content: `
        <p>If you receive a suspicious message, take these steps:</p>

        <ul>
            <li>Do not reply to the suspicious message.</li>
            <li>Do not click its links or download attachments.</li>
            <li>Report and block the sender when appropriate.</li>
            <li>Delete the message after reporting it.</li>
            <li>If you shared your password, change it immediately using the official website.</li>
            <li>If financial information was exposed, contact your bank or payment provider.</li>
        </ul>
    `
},

{
    category: "Completion",
    title: "What You Should Remember",
    content: `
        <p>Remember these important phishing safety principles:</p>

        <ul>
            <li>Phishing is a technique used to steal sensitive information.</li>
            <li>Be suspicious of unexpected messages and urgent requests.</li>
            <li>Always verify links and senders before trusting them.</li>
            <li>Never share passwords or verification codes.</li>
            <li>Report suspicious messages instead of interacting with them.</li>
        </ul>

        <p>Staying alert can help protect your personal information
        and online accounts.</p>
    `
},

{
    category: "Completion",
    title: "Congratulations!",
    content: `
        <p>You have reached the final page of the Phishing Awareness lesson.</p>

        <p>You have learned how phishing attacks work, how to
        recognize suspicious messages, and how to protect yourself.</p>

        <p>Continue applying these practices whenever you communicate
        online.</p>
    `
}

    ],

    "social-media-safety": [
    {
        category: "Introduction",
        title: "What is Social Media Safety?",
        content: `
            <p>Social media safety refers to the practices and precautions
            people use to protect their privacy, accounts, personal
            information, and well-being while using social networking
            platforms.</p>

            <p>Platforms such as Facebook, Instagram, TikTok, and X allow
            people to communicate and share information. However,
            careless use can expose users to privacy violations,
            scams, harassment, and identity theft.</p>
        `
    },

    {
        category: "Lesson 1",
        title: "Common Social Media Risks",
        content: `
            <p>Social media users may face several online risks:</p>

            <ul>
                <li><strong>Identity Theft:</strong> Attackers may use
                stolen personal information to impersonate someone.</li>

                <li><strong>Fake Accounts:</strong> Criminals may create
                fake profiles to deceive users.</li>

                <li><strong>Cyberbullying:</strong> People may use online
                platforms to threaten, embarrass, or harass others.</li>

                <li><strong>Online Scams:</strong> Fraudsters may offer
                fake prizes, jobs, or investment opportunities.</li>

                <li><strong>Privacy Exposure:</strong> Oversharing personal
                information may put users at risk.</li>
            </ul>
        `
    },

    {
        category: "Lesson 2",
        title: "Protect Your Personal Information",
        content: `
            <p>Information shared online can sometimes be accessed,
            copied, or misused by other people.</p>

            <ul>
                <li>Avoid publicly sharing your home address or phone number.</li>
                <li>Do not share passwords or verification codes.</li>
                <li>Think carefully before posting personal photographs.</li>
                <li>Avoid publishing your daily location or travel plans publicly.</li>
                <li>Be careful about sharing private information about family and friends.</li>
                <li>Review the personal information visible on your profile.</li>
            </ul>
        `
    },

    {
        category: "Lesson 3",
        title: "Use Privacy and Security Settings",
        content: `
            <p>Most social media platforms provide privacy and security
            settings that help users control their accounts.</p>

            <ul>
                <li>Set your account to private when appropriate.</li>
                <li>Control who can see your posts and personal information.</li>
                <li>Review who can send you messages or friend requests.</li>
                <li>Enable multi-factor authentication.</li>
                <li>Review active login sessions and remove unfamiliar devices.</li>
                <li>Block and report suspicious or abusive accounts.</li>
            </ul>
        `
    },

    {
        category: "Lesson 4",
        title: "Recognize Fake Accounts and Online Scams",
        content: `
            <p>Not every social media profile represents a genuine person
            or organization. Some accounts are created to deceive users.</p>

            <ul>
                <li>Be suspicious of strangers requesting money or personal information.</li>
                <li>Verify an account through official sources when necessary.</li>
                <li>Be careful with unexpected links and attachments.</li>
                <li>Do not trust offers that promise unrealistic rewards.</li>
                <li>Never send money because of pressure from an online stranger.</li>
            </ul>

            <div class="weak-password">
                <h3>Suspicious Social Media Message</h3>
                <p>
                    Congratulations! You have won a free smartphone.
                    Send your password and verification code to claim
                    your prize immediately.
                </p>
                <span>
                    Warning: Legitimate services should never ask you
                    to reveal your password or verification codes.
                </span>
            </div>
        `
    },

    {
        category: "Lesson 5",
        title: "Prevent and Respond to Cyberbullying",
        content: `
            <p>Cyberbullying involves using digital platforms to
            repeatedly intimidate, threaten, embarrass, or harm others.</p>

            <ul>
                <li>Think before posting comments or sharing other people's content.</li>
                <li>Do not participate in online harassment.</li>
                <li>Block accounts that repeatedly harass or threaten you.</li>
                <li>Save relevant evidence of serious abuse.</li>
                <li>Report harmful behavior to the platform.</li>
                <li>Seek help from a trusted person when necessary.</li>
            </ul>
        `
    },

    {
        category: "Lesson 6",
        title: "Best Practices for Safe Social Media Use",
        content: `
            <ul>
                <li>Use strong and unique passwords for your accounts.</li>
                <li>Keep applications and devices updated.</li>
                <li>Review privacy settings regularly.</li>
                <li>Accept friend requests only from people you trust.</li>
                <li>Think critically before believing or sharing information.</li>
                <li>Log out when using shared or public devices.</li>
                <li>Respect other people's privacy and digital rights.</li>
            </ul>
        `
    },

    {
        category: "Lesson 7",
        title: "What You Should Remember",
        content: `
            <ul>
                <li>Protect your personal information when using social media.</li>
                <li>Use privacy settings to control who can access your content.</li>
                <li>Be careful when interacting with unknown accounts.</li>
                <li>Never share passwords or verification codes.</li>
                <li>Report scams, fake accounts, and cyberbullying.</li>
                <li>Use social media responsibly and respectfully.</li>
            </ul>
        `
    },

    {
        category: "Completion",
        title: "Congratulations!",
        content: `
            <p>You have reached the final page of the Social Media Safety lesson.</p>

            <p>You have learned how to protect personal information,
            recognize scams, manage privacy settings, and respond
            to cyberbullying.</p>

            <p>Continue using social media responsibly and safely.</p>
        `
    }
],


    "online-privacy": [
       {
        title: "1. What is Online Privacy?",
        content: `
            <p>
                Online privacy refers to the ability to control how your
                personal information is collected, used, stored, and shared
                when you use the internet.
            </p>

            <p>
                Websites, applications, and online services may collect
                information about your activities. Understanding online
                privacy helps you make informed decisions about what
                information you share.
            </p>
        `
    },

    {
        title: "2. Types of Personal Information",
        content: `
            <p>Different types of information can identify or describe you:</p>

            <ul>
                <li><strong>Personal Identifiers:</strong>
                Your full name, phone number, email address, and home address.</li>

                <li><strong>Financial Information:</strong>
                Banking details, payment information, and transaction records.</li>

                <li><strong>Location Information:</strong>
                Your current location, travel history, and location records.</li>

                <li><strong>Online Activity:</strong>
                Browsing history, searches, website visits, and interactions.</li>

                <li><strong>Account Information:</strong>
                Usernames, passwords, and account recovery information.</li>
            </ul>
        `
    },

    {
        title: "3. Understanding Your Digital Footprint",
        content: `
            <p>
                A digital footprint is the trail of information you leave
                behind when using digital devices and online services.
            </p>

            <p>There are two main types:</p>

            <ul>
                <li><strong>Active Digital Footprint:</strong>
                Information you intentionally share, such as social media
                posts, comments, photographs, and online reviews.</li>

                <li><strong>Passive Digital Footprint:</strong>
                Information collected about your online activities,
                sometimes without you actively submitting it.</li>
            </ul>

            <p>
                Your digital footprint can influence your privacy and
                online reputation. Think carefully before sharing
                information publicly.
            </p>
        `
    },

    {
        title: "4. Common Online Privacy Risks",
        content: `
            <p>When personal information is not properly protected, several risks can occur:</p>

            <ul>
                <li><strong>Identity Theft:</strong>
                Someone may use your personal information to impersonate you.</li>

                <li><strong>Data Breaches:</strong>
                Unauthorized people may access personal information
                stored by an organization.</li>

                <li><strong>Unauthorized Tracking:</strong>
                Websites and applications may track your online activities.</li>

                <li><strong>Information Misuse:</strong>
                Personal data may be shared or used without your permission.</li>

                <li><strong>Location Exposure:</strong>
                Publicly sharing location information may create
                personal safety risks.</li>
            </ul>
        `
    },

    {
        title: "5. Cookies and Online Tracking",
        content: `
            <p>
                Cookies are small pieces of data that websites store
                in your browser to remember information about your visit.
            </p>

            <p>Cookies can serve different purposes:</p>

            <ul>
                <li><strong>Essential Cookies:</strong>
                Help websites provide basic functions such as
                maintaining a login session.</li>

                <li><strong>Preference Cookies:</strong>
                Remember settings such as language and display preferences.</li>

                <li><strong>Analytics Cookies:</strong>
                Help website owners understand how visitors use their websites.</li>

                <li><strong>Advertising Cookies:</strong>
                May be used to understand browsing interests and
                deliver targeted advertisements.</li>
            </ul>

            <p>
                Review cookie choices when visiting websites. Where
                available, reject optional tracking cookies if you
                do not want to allow them.
            </p>
        `
    },

    {
        title: "6. How to Protect Your Online Privacy",
        content: `
            <ul>
                <li>Share only the personal information necessary for a service.</li>
                <li>Review privacy settings on websites and applications.</li>
                <li>Use strong, unique passwords for your online accounts.</li>
                <li>Enable multi-factor authentication whenever possible.</li>
                <li>Keep your browser, operating system, and applications updated.</li>
                <li>Be careful when granting applications access to your camera, microphone, and location.</li>
                <li>Review cookie and tracking preferences.</li>
                <li>Avoid entering personal information on suspicious websites.</li>
                <li>Use secure connections when submitting sensitive information.</li>
            </ul>
        `
    },

    {
        title: "7. Your Rights and Responsibilities Online",
        content: `
            <p>
                Online privacy is not only about protecting yourself.
                It also involves respecting the privacy of other people.
            </p>

            <ul>
                <li>Read privacy policies before using unfamiliar services.</li>
                <li>Understand what information a service collects and why.</li>
                <li>Use available privacy controls to manage your information.</li>
                <li>Do not share other people's private information without permission.</li>
                <li>Respect people's photographs, conversations, and personal data.</li>
                <li>Report suspected misuse of personal information through appropriate channels.</li>
            </ul>
        `
    },

    {
        title: "8. What You Should Remember",
        content: `
            <ul>
                <li>Online privacy means controlling how personal information is collected and used.</li>
                <li>Your digital footprint can remain accessible long after you share information.</li>
                <li>Websites and applications may collect information about your activities.</li>
                <li>Review privacy settings and cookie preferences regularly.</li>
                <li>Protect your personal information and respect the privacy of others.</li>
            </ul>
        `
    },

    {
        title: "Congratulations!",
        content: `
            <h3>You have completed Online Privacy!</h3>
            <p>
                You now understand digital footprints, personal information,
                online privacy risks, cookies, and ways to protect your
                information online.
            </p>
            <p>Continue practicing safe and responsible online habits!</p>
        `
    }
    ],

    
"safe-browsing": [

    {
        title: "1. What is Safe Browsing?",
        content: `
            <p>
                Safe browsing refers to the practices used to access and
                explore websites while reducing the risk of cyber threats,
                scams, malware, and unauthorized access to personal information.
            </p>

            <p>
                Since people use the internet for communication, education,
                shopping, banking, and entertainment, understanding safe
                browsing is essential for protecting personal information
                and digital devices.
            </p>
        `
    },

    {
        title: "2. Common Web Browsing Threats",
        content: `
            <p>Internet users may encounter several types of online threats:</p>

            <ul>
                <li><strong>Malicious Websites:</strong>
                Websites designed to distribute malware, steal
                information, or deceive visitors.</li>

                <li><strong>Phishing Websites:</strong>
                Fake websites that imitate legitimate services
                to steal login credentials or financial information.</li>

                <li><strong>Malware Downloads:</strong>
                Files that contain harmful software capable of
                damaging devices or stealing information.</li>

                <li><strong>Malvertising:</strong>
                Malicious advertisements used to expose users
                to harmful content or fraudulent websites.</li>

                <li><strong>Drive-by Downloads:</strong>
                Unwanted or malicious downloads that may occur
                when visiting compromised websites.</li>
            </ul>
        `
    },

    {
        title: "3. How to Identify Secure and Suspicious Websites",
        content: `
            <p>
                Before entering personal information or downloading
                anything, examine the website carefully.
            </p>

            <ul>
                <li>Check the website address for spelling mistakes or unusual domains.</li>
                <li>Look for unexpected redirects or suspicious pop-ups.</li>
                <li>Be cautious of websites offering unrealistic rewards or prizes.</li>
                <li>Verify that the website belongs to the organization you intend to visit.</li>
                <li>Avoid entering sensitive information on unfamiliar websites.</li>
            </ul>

            <p>
                Remember that a professional-looking website does not
                automatically mean it is trustworthy.
            </p>
        `
    },

    {
        title: "4. Understanding HTTPS and Website Security",
        content: `
            <p>
                HTTPS stands for Hypertext Transfer Protocol Secure.
                It uses encryption to protect information exchanged
                between your browser and a website.
            </p>

            <ul>
                <li><strong>HTTP:</strong>
                Does not provide the same transport encryption
                as HTTPS.</li>

                <li><strong>HTTPS:</strong>
                Uses TLS encryption to protect data transmitted
                between the browser and website.</li>
            </ul>

            <p>
                HTTPS helps protect information while it travels
                across the network. However, it does not prove that
                a website is legitimate or free from scams.
            </p>
        `
    },

    {
        title: "5. Safe Downloading Practices",
        content: `
            <p>
                Downloading files from untrusted sources can expose
                your device to malware and other security threats.
            </p>

            <ul>
                <li>Download software from official websites or trusted application stores.</li>
                <li>Avoid downloading files from suspicious links.</li>
                <li>Do not open unexpected email attachments.</li>
                <li>Check file names and extensions before opening downloads.</li>
                <li>Keep your antivirus and security software updated.</li>
                <li>Install software updates from legitimate sources.</li>
            </ul>
        `
    },

    {
        title: "6. Staying Safe on Public Wi-Fi",
        content: `
            <p>
                Public Wi-Fi networks are often available in airports,
                hotels, libraries, cafes, and other public places.
                However, some networks may be insecure or fraudulent.
            </p>

            <ul>
                <li>Connect only to networks you can verify are legitimate.</li>
                <li>Avoid sensitive activities on networks you do not trust.</li>
                <li>Use HTTPS websites whenever possible.</li>
                <li>Disable automatic connection to unknown Wi-Fi networks.</li>
                <li>Keep file sharing turned off when using public networks.</li>
                <li>Use a trusted VPN when appropriate, especially on untrusted networks.</li>
            </ul>
        `
    },

    {
        title: "7. Best Practices for Safe Internet Browsing",
        content: `
            <ul>
                <li>Keep your browser and operating system updated.</li>
                <li>Use strong and unique passwords for online accounts.</li>
                <li>Enable multi-factor authentication whenever available.</li>
                <li>Do not click suspicious links or advertisements.</li>
                <li>Review website permissions for location, camera, and microphone access.</li>
                <li>Log out of accounts when using shared computers.</li>
                <li>Back up important information regularly.</li>
                <li>Think carefully before sharing personal information online.</li>
            </ul>
        `
    },

    {
        title: "8. What You Should Remember",
        content: `
            <ul>
                <li>Browse websites carefully and verify unfamiliar sources.</li>
                <li>HTTPS encrypts connections but does not guarantee trustworthiness.</li>
                <li>Download files only from trusted sources.</li>
                <li>Be cautious when using public Wi-Fi.</li>
                <li>Keep your browser, operating system, and security software updated.</li>
                <li>Protect your personal information while browsing online.</li>
            </ul>
        `
    },

    {
        title: "Congratulations!",
        content: `
            <h3>You have completed Safe Browsing!</h3>

            <p>
                You now understand common web threats, HTTPS,
                safe downloading, public Wi-Fi risks, and
                practical ways to browse the internet safely.
            </p>

            <p>Continue practicing safe browsing habits!</p>
        `
    }

],


    
"mobile-money-safety": [

    {
        title: "1. What is Mobile Money?",
        content: `
            <p>
                Mobile money is a digital financial service that allows
                people to send, receive, store, and manage money using
                mobile phones.
            </p>

            <p>
                It enables users to perform financial transactions without
                always needing to visit a traditional bank.
            </p>

            <p>Examples of mobile money and digital payment services include:</p>

            <ul>
                <li>Telebirr</li>
                <li>M-Pesa</li>
                <li>Mobile banking applications</li>
                <li>Other authorized digital payment services</li>
            </ul>
        `
    },

    {
        title: "2. How Mobile Money Transactions Work",
        content: `
            <p>
                Mobile money services allow users to perform financial
                activities through an application, mobile menu, or
                authorized service channel.
            </p>

            <p>Common mobile money activities include:</p>

            <ul>
                <li>Sending money to another person.</li>
                <li>Receiving money from other users.</li>
                <li>Paying bills and purchasing services.</li>
                <li>Buying airtime and mobile data.</li>
                <li>Checking account balances and transaction history.</li>
            </ul>
        `
    },

    {
        title: "3. Common Mobile Money Scams",
        content: `
            <p>
                Criminals use different techniques to trick mobile money
                users into losing money or revealing sensitive information.
            </p>

            <ul>
                <li>
                    <strong>Fake Payment Messages:</strong>
                    Fraudsters send false transaction notifications
                    claiming that money has been transferred.
                </li>

                <li>
                    <strong>Impersonation Scams:</strong>
                    Attackers pretend to be customer support agents
                    or service providers.
                </li>

                <li>
                    <strong>Fake Reversal Requests:</strong>
                    Someone falsely claims to have sent money by mistake
                    and pressures you to return it.
                </li>

                <li>
                    <strong>Phishing Messages:</strong>
                    Fraudulent messages attempt to steal account
                    information through suspicious links.
                </li>

                <li>
                    <strong>Fake Offers and Rewards:</strong>
                    Scammers promise prizes or bonuses to obtain
                    money or confidential information.
                </li>
            </ul>
        `
    },

    {
        title: "4. Protect Your PIN and Verification Codes",
        content: `
            <p>
                Your mobile money PIN and verification codes help protect
                access to your financial account.
            </p>

            <ul>
                <li>Never share your PIN with anyone.</li>
                <li>Never reveal one-time passwords or verification codes.</li>
                <li>Avoid using easily guessed PINs such as birthdays or repeated digits.</li>
                <li>Do not write your PIN where other people can find it.</li>
                <li>Change your PIN if you suspect someone knows it.</li>
                <li>Be cautious of anyone asking you to disclose confidential account information.</li>
            </ul>
        `
    },

    {
        title: "5. Verify Transactions Before Sending Money",
        content: `
            <p>
                Always check transaction information carefully before
                confirming a payment or money transfer.
            </p>

            <ul>
                <li>Verify the recipient's name and phone number.</li>
                <li>Confirm the amount before approving a transaction.</li>
                <li>Check transaction fees where applicable.</li>
                <li>Do not rely only on screenshots or SMS notifications as proof of payment.</li>
                <li>Check your official account balance and transaction history.</li>
                <li>Keep transaction references when necessary.</li>
            </ul>
        `
    },

    {
        title: "6. Safe Mobile Money Practices",
        content: `
            <ul>
                <li>Use only official mobile money applications and service channels.</li>
                <li>Keep your phone and payment applications updated.</li>
                <li>Use a screen lock to protect your mobile device.</li>
                <li>Avoid performing transactions using unfamiliar or suspicious links.</li>
                <li>Do not allow strangers to operate your mobile money account.</li>
                <li>Log out or secure your account when using a shared device.</li>
                <li>Enable available account security notifications.</li>
                <li>Keep your SIM card and mobile device secure.</li>
            </ul>
        `
    },

    {
        title: "7. What to Do If Your Account Is Compromised",
        content: `
            <p>
                If you suspect that someone has accessed your mobile
                money account or stolen money, act quickly.
            </p>

            <ul>
                <li>Contact your mobile money provider through its official support channel.</li>
                <li>Request that your account or affected transactions be secured or investigated.</li>
                <li>Change your PIN if you can safely access your account.</li>
                <li>Contact your mobile network provider if your SIM card is lost or compromised.</li>
                <li>Keep transaction messages and other relevant evidence.</li>
                <li>Report suspected fraud to the appropriate authorities.</li>
                <li>Do not share additional verification codes with anyone claiming to help.</li>
            </ul>
        `
    },

    {
        title: "8. What You Should Remember",
        content: `
            <ul>
                <li>Protect your mobile money PIN and verification codes.</li>
                <li>Never trust unexpected payment screenshots without checking your account.</li>
                <li>Verify recipient details before confirming transactions.</li>
                <li>Use official mobile money services and applications.</li>
                <li>Be alert to impersonation, phishing, and fake payment messages.</li>
                <li>Report suspicious transactions immediately through official channels.</li>
            </ul>
        `
    },

    {
        title: "Congratulations!",
        content: `
            <h3>You have completed Mobile Money Safety!</h3>

            <p>
                You now understand how mobile money works, common
                financial scams, PIN protection, transaction verification,
                and how to respond to suspicious account activity.
            </p>

            <p>Stay alert and protect your digital financial transactions!</p>
        `
    }

]




};