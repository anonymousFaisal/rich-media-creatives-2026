      const $ = (s) => document.querySelector(s);
      const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
      const API_URL = "https://chat.openai.reachableads.com/receive_message";
      const ALLOWED_HOSTS = [
        "grameenphone.com",
        "www.grameenphone.com",
        "mygp.grameenphone.com",
        "wa.me",
      ];
      const S = {
        lang: "en",
        step: "what",
        cat: null,
        sub: null,
        budget: 0,
        weeks: null,
        deal: null,
        calc: null,
        pending: null,
        planEl: null,
        timer: null,
        chatHistory: [],
        busy: false,
        current: null,
      };
      const MY_PLANS = [];
      const GRADS = [
        "linear-gradient(135deg,#01ABFA,#00C2FF)",
        "linear-gradient(135deg,#0090D9,#01ABFA)",
        "linear-gradient(135deg,#0077B8,#00B4F0)",
      ];
      const SOFT = ["#E5F7FE", "#D6F0FC", "#C8E9FA"];
      const BUDGET = {
        lifestyles: { min: 500, max: 100000, def: 3000, step: 500 },
        traveling: { min: 2000, max: 200000, def: 15000, step: 1000 },
        food: { min: 500, max: 50000, def: 2500, step: 500 },
      };

      /* Plans and their deals — GPStar Special Offers */
      const PLANS = [
        {
          id: "lifestyles",
          en: "Lifestyles",
          bn: "লাইফস্টাইল",
          sub: "Grocery & gadgets",
          icon: "bag",
          emoji: "🛍️",
          askSub: true,
          desc: "Chaldal, Shwapno ও Sumash Tech-এ GPStar অফার!",
          categories: ["Grocery", "Online shop", "Devices"],
          deals: [
            ["Chaldal", "5% off (min ৳1,200)"],
            ["Shwapno", "7% off (max ৳200)"],
            ["Sumash Tech", "Up to 20GB free + accessory deals"],
          ],
          subs: [
            {
              id: "grocery",
              en: "Grocery",
              bn: "গ্রোসারি",
              emoji: "🛒",
              deals: [
                ["Chaldal", "5% off (min ৳1,200)"],
                ["Shwapno", "7% off (max ৳200)"],
                ["Shwapno Online", "7% discount · max ৳200"],
              ],
            },
            {
              id: "devices",
              en: "Devices & gadgets",
              bn: "ডিভাইস ও গ্যাজেট",
              emoji: "📱",
              deals: [
                ["Sumash Tech", "Up to 20GB free + accessory deals"],
                ["Sumash Tech Exchange", "Extra price benefits on exchange"],
                ["Sumash Tech Repair", "Doorstep device repair service"],
              ],
            },
          ],
          suggestions: [
            "Chaldal GPStar discount",
            "Shwapno online offer",
            "Sumash Tech smartphone deals",
          ],
          details: `GPStar Lifestyles offers:
- Chaldal: 5% discount on all products (app & web) on minimum purchase of BDT 1,200.
- Shwapno: 7% discount (max BDT 200 per transaction) on www.shwapno.com.
- Sumash Tech: Up to 20 GB free Internet on smartphone purchase, up to 80% discount on accessories, doorstep device repair, and extra exchange benefits.`,
        },
        {
          id: "traveling",
          en: "Traveling",
          bn: "ট্রাভেলিং",
          sub: "Hotels, flights & rides",
          icon: "plane",
          emoji: "✈️",
          askSub: true,
          desc: "Hotel, flight ও intercity-তে GPStar সেভিংস!",
          categories: ["Hotels & Resorts", "Airlines", "Intercity"],
          deals: [
            ["Hotel Star Pacific", "50% Discount"],
            ["Air Astra", "10–15% base fare + extra baggage"],
            ["Garibook", "Up to ৳500 intercity discount"],
          ],
          subs: [
            {
              id: "hotels",
              en: "Hotels & Resorts",
              bn: "হোটেল ও রিসোর্ট",
              emoji: "🏨",
              deals: [
                ["Hotel Star Pacific", "50% Discount"],
                ["Hotel Beach Way", "50% discount"],
                ["Windy Terrace", "50% discount"],
              ],
            },
            {
              id: "airlines",
              en: "Airlines",
              bn: "এয়ারলাইনস",
              emoji: "✈️",
              deals: [
                ["Air Astra", "10–15% base fare + extra baggage"],
                ["US-Bangla", "10% discount on domestic base fare"],
                ["NovoAir", "10% discount on base fare"],
              ],
            },
            {
              id: "rides",
              en: "Intercity & rides",
              bn: "ইন্টারসিটি ও রাইড",
              emoji: "🚌",
              deals: [
                ["Garibook", "Up to ৳500 intercity discount"],
                ["Garibook Airport", "Signature: ৳200 airport pick & drop"],
                ["Garibook Intercity", "Up to ৳500 off booking"],
              ],
            },
          ],
          suggestions: [
            "Hotel & resort discounts",
            "Air Astra STAR benefits",
            "Garibook intercity offer",
          ],
          details: `GPStar Traveling offers (Hotels & Resorts + Travel):
Hotels & Resorts: Hotel Star Pacific, Beach Way, Windy Terrace — up to 50% off.
Airlines: Air Astra, US-Bangla, NovoAir — fare & baggage benefits.
Rides: Garibook intercity and airport transfer discounts.`,
        },
        {
          id: "food",
          en: "Food & Restaurants",
          bn: "ফুড ও রেস্টুরেন্ট",
          sub: "Dining deals",
          icon: "food",
          emoji: "🍽️",
          askSub: true,
          desc: "Restaurant ও café-তে GPStar ডিসকাউন্ট!",
          categories: ["Café", "Restaurant", "Buffet"],
          deals: [
            ["Wing Stop BD", "10% off food + Signature cold drink"],
            ["Sunflower Restaurant", "10% off all food items"],
            ["Beyond Buffet", "10% off buffet lunch & dinner"],
          ],
          subs: [
            {
              id: "cafe",
              en: "Café & casual",
              bn: "ক্যাফে ও ক্যাজুয়াল",
              emoji: "☕",
              deals: [
                ["Wing Stop BD", "10% off food + Signature cold drink"],
                ["NABEEZ Restaurant & Café", "10% discount"],
                ["Wing Stop BD Drink", "Signature: complimentary cold drink"],
              ],
            },
            {
              id: "restaurant",
              en: "Restaurants",
              bn: "রেস্টুরেন্ট",
              emoji: "🍽️",
              deals: [
                ["Sunflower Restaurant", "10% off all food items"],
                ["Taj Kitchen", "10–12% off food (by STAR tier)"],
                ["NABEEZ Restaurant & Café", "10% discount"],
              ],
            },
            {
              id: "buffet",
              en: "Buffet",
              bn: "বাফে",
              emoji: "🥗",
              deals: [
                ["Beyond Buffet", "10% off buffet lunch & dinner"],
                ["Beyond Buffet Gulshan", "10% · max 5 persons"],
                ["Beyond Buffet Mirpur", "10% · max 5 persons"],
              ],
            },
          ],
          suggestions: [
            "Wing Stop GPStar offer",
            "Sunflower Restaurant discount",
            "Beyond Buffet STAR deal",
          ],
          details: `GPStar Food & Restaurants offers:
- Wing Stop BD, Sunflower, NABEEZ, Taj Kitchen, Beyond Buffet.`,
        },
      ];

      const T = {
        en: {
          brand: "GPStar",
          online: "Online · plans in seconds",
          myPlans: "My plans",
          today: "Today",
          foot: "Plans with <b>GPStar</b> Special Offers",
          ph: "Ask about STAR offers or type a budget…",
          cvTitle: "Your plans",
          cvLive: "Updates live as you chat",
          emptyT: "Your plans build here",
          emptyS:
            "Pick a category, set a budget, choose a deal — your plan appears here. Add plans across Lifestyles, Traveling and Food & Restaurants, then Generate Plan PDF.",
          featured: "Featured offers",
          categories: "Categories",
          greetA: "Hi 👋 I'm your <b>GPStar Special Offers</b> planner.",
          greetB:
            "Ask me about STAR offers, tap a suggestion, or pick a category below. We'll finish with budget → timing → deal, then Generate Plan PDF with a full guide.",
          planPicked: "Nice! Planning for <b>{n}</b>. What's your budget?",
          askSub: "Got it — <b>{n}</b>. Which option do you need?",
          subPicked: "Great — focusing on <b>{n}</b>. What's your budget?",
          seeAll: "Show all offers",
          budgetHint: "Drag to set. I'll match GPStar offers around this spend.",
          setBudget: "Set budget",
          askWhen: "Got it. When do you need this?",
          w0: "This week",
          w4: "In 1 month",
          w12: "In 3 months",
          w26: "In 6 months",
          showDeals: "Here are GPStar offers for <b>{n}</b> around <b>{b}</b>:",
          take: "Choose this plan",
          tags: ["Best save", "Popular", "Top pick"],
          userTake: "I'll take {n}",
          planSaved:
            "Saved ✅ <b>{n}</b> is on your plan. Cost <b>{c}</b> · est. deal save <b>{s}</b> · needed by <b>{d}</b>.",
          cNew: "➕ Plan another category",
          cView: "📊 View my plans",
          cPdf: "Generate Plan PDF",
          pdfBusy: "Preparing your PDF…",
          pdfReady: "PDF downloaded ✅",
          pdfFail: "Could not create PDF. Try again.",
          newAsk: "Sure! Which category next?",
          fallback:
            "I can plan Lifestyles, Traveling and Food & Restaurants. Tap one below 👇",
          cancelled: "No problem. Pick any option above when you're ready.",
          budget: "Budget",
          needBy: "Needed by",
          price: "Cost",
          planned: "Planned",
          of: "of {a}",
          daysLeft: "Ready by {d}",
          order: "Saved",
          otherPlans: "Saved plans",
          sCat: "Category",
          sSub: "Preference",
          sBudget: "Budget",
          sWhen: "Timeline",
          sPick: "STAR Deal",
          stepWaiting: "Waiting",
          stepCatHint: "Select a category in chat…",
          stepSubHint: "Choose your preference in chat…",
          stepBudgetHint: "Set budget in chat…",
          stepWhenHint: "Choose timeline in chat…",
          stepDealHint: "Choose your offer in chat…",
          stepSelected: "Selected",
          stepConfirmed: "Confirmed",
          livePlanner: "Live Offer Planner",
          draftPreview: "Current Plan Draft",
          privilegesTitle: "GPStar Special Privileges",
          p1Title: "Instant Verification",
          p1Desc: "Show MyGP App or SMS at counters to redeem",
          p2Title: "Up to 40% Savings",
          p2Desc: "Exclusive discounts at 500+ verified partner outlets",
          p3Title: "Personalized PDF Plan",
          p3Desc: "Download complete booking guide & voucher steps",
          partnersTitle: "Featured Partner Brands",
          newPlanBtn: "Plan Another Category",
          matchingDeals: "Matching Partner Deals",
          netCost: "Est. Net Pay",
          verifiedDeal: "Verified GPStar Deal",
          howToClaim: "How to Claim Your Offer",
          claimStep1Title: "Show STAR Status",
          claimStep1: "Show your MyGP app or STAR SMS at the billing counter",
          claimStep2Title: "Instant Savings",
          claimStep2: "Direct discount applied to your final bill",
          stepLive: "In progress",
          stepDone: "Completed",
          stepNext: "Up next",
          lookingFor: "Planning",
          around: "Budget around {b}",
          chooseOption: "Choose an option",
          pickHint: "Pick a deal in the chat",
          dealSave: "Est. deal save",
          totalCost: "Total cost",
          totalSave: "Total est. save",
          pdfTitle: "GPStar Special Offers Full Plan",
          pdfSub: "Your saved GPStar plans",
          pdfEmpty: "Choose at least one plan first.",
          switchPlan: "Plan another",
          timeline: "Timeline",
          dealPlan: "Deal / Plan",
          flowNudge: "Continue your plan — next: <b>{n}</b>",
          flowCat: "Pick a category",
          flowSub: "Pick a type",
          flowBudget: "Set your budget",
          flowWhen: "Choose when you need it",
          flowDeal: "Choose a deal",
          flowPdf: "Your plans are ready — generate a detailed PDF guide",
          pdfGuideTitle: "Your detailed GPStar action guide",
          pdfGuideBusy: "Writing your personal plan guide…",
          pdfGuideFail: "Guide unavailable — PDF still includes your saved plans.",
          planWithChat: "You can ask anything, tap a suggestion, or use the steps below to finish your plan.",
        },
        bn: {
          brand: "GPStar",
          online: "অনলাইন · সেকেন্ডেই প্ল্যান",
          myPlans: "আমার প্ল্যান",
          today: "আজ",
          foot: "<b>GPStar</b> স্পেশাল অফার প্ল্যানার",
          ph: "স্টার অফার জিজ্ঞাসা করুন বা বাজেট লিখুন…",
          cvTitle: "আপনার প্ল্যান",
          cvLive: "চ্যাটের সাথে সাথে আপডেট হয়",
          emptyT: "আপনার প্ল্যান এখানে তৈরি হবে",
          emptyS:
            "ক্যাটাগরি বেছে নিন, বাজেট দিন, ডিল বাছুন — প্ল্যান এখানে সেভ হবে। লাইফস্টাইল, ট্রাভেলিং ও ফুড ও রেস্টুরেন্টে আরও প্ল্যান যোগ করে PDF জেনারেট করুন।",
          featured: "ফিচার্ড অফার",
          categories: "ক্যাটাগরি",
          greetA: "হাই 👋 আমি আপনার <b>GPStar স্পেশাল অফার</b> প্ল্যানার।",
          greetB:
            "স্টার অফার জিজ্ঞাসা করুন, সাজেশন ট্যাপ করুন, বা ক্যাটাগরি বেছে নিন। বাজেট → সময় → ডিল শেষে PDF-এ পূর্ণ গাইড পাবেন।",
          planPicked: "দারুণ! <b>{n}</b> প্ল্যান করছি। বাজেট কত?",
          askSub: "বুঝেছি — <b>{n}</b>। কোন অপশন লাগবে?",
          subPicked: "দারুণ — <b>{n}</b> ফোকাস করছি। বাজেট কত?",
          seeAll: "সব অফার দেখুন",
          budgetHint: "টেনে ঠিক করুন। এই খরচের আশেপাশে GPStar অফার মিলিয়ে দেব।",
          setBudget: "বাজেট ঠিক করুন",
          askWhen: "বুঝেছি। কবের মধ্যে লাগবে?",
          w0: "এই সপ্তাহে",
          w4: "১ মাসে",
          w12: "৩ মাসে",
          w26: "৬ মাসে",
          showDeals: "<b>{n}</b> এর GPStar অফার, বাজেট <b>{b}</b>:",
          take: "এই প্ল্যান বেছে নিন",
          tags: ["বেশি সেভ", "জনপ্রিয়", "সেরা পছন্দ"],
          userTake: "{n} নেব",
          planSaved:
            "সেভ হয়েছে ✅ <b>{n}</b> আপনার প্ল্যানে আছে। খরচ <b>{c}</b> · আনুমানিক ডিল সেভ <b>{s}</b> · দরকার <b>{d}</b>।",
          cNew: "➕ অন্য ক্যাটাগরি প্ল্যান",
          cView: "📊 আমার প্ল্যান দেখুন",
          cPdf: "প্ল্যান PDF জেনারেট",
          pdfBusy: "PDF তৈরি হচ্ছে…",
          pdfReady: "PDF ডাউনলোড হয়েছে ✅",
          pdfFail: "PDF তৈরি হয়নি। আবার চেষ্টা করুন।",
          newAsk: "অবশ্যই! এরপর কোন ক্যাটাগরি?",
          fallback:
            "Lifestyles, Traveling আর Food & Restaurants প্ল্যান করতে পারি। নিচে একটা বেছে নিন 👇",
          cancelled: "সমস্যা নেই। তৈরি হলে উপরের যেকোনো অপশন বেছে নিন।",
          budget: "বাজেট",
          needBy: "কবের মধ্যে",
          price: "খরচ",
          planned: "পরিকল্পিত",
          of: "{a} এর মধ্যে",
          daysLeft: "{d} এর মধ্যে",
          order: "সেভড",
          otherPlans: "সেভড প্ল্যান",
          sCat: "ক্যাটাগরি",
          sSub: "পছন্দ",
          sBudget: "বাজেট",
          sWhen: "সময়সীমা",
          sPick: "স্টার ডিল",
          stepWaiting: "অপেক্ষমান",
          stepCatHint: "চ্যাটে ক্যাটাগরি বেছে নিন…",
          stepSubHint: "চ্যাটে আপনার পছন্দ বাছুন…",
          stepBudgetHint: "চ্যাটে বাজেট নির্ধারণ করুন…",
          stepWhenHint: "চ্যাটে সময়সীমা বেছে নিন…",
          stepDealHint: "চ্যাটে একটি ডিল বেছে নিন…",
          stepSelected: "নির্বাচিত",
          stepConfirmed: "নিশ্চিত",
          livePlanner: "লাইভ অফার প্ল্যানার",
          draftPreview: "বর্তমান প্ল্যান ড্রাফট",
          privilegesTitle: "GPStar বিশেষ সুবিধা",
          p1Title: "তাৎক্ষণিক ভেরিফিকেশন",
          p1Desc: "কাউন্টারে MyGP অ্যাপ বা SMS দেখিয়ে সরাসরি ডিসকাউন্ট",
          p2Title: "৪০% পর্যন্ত সাশ্রয়",
          p2Desc: "৫০০+ ভেরিফায়েড পার্টনার ব্র্যান্ডে বিশেষ ছাড়",
          p3Title: "ব্যক্তিগত প্ল্যান PDF",
          p3Desc: "ভাউচার ও ডিসকাউন্ট ডিটেইলসহ পূর্ণাঙ্গ গাইড",
          partnersTitle: "ফিচার্ড পার্টনার ব্র্যান্ড",
          newPlanBtn: "অন্য ক্যাটাগরি প্ল্যান",
          matchingDeals: "সম্ভাব্য পার্টনার ডিল",
          netCost: "ডিসকাউন্ট বাদে খরচ",
          verifiedDeal: "ভেরিফায়েড GPStar ডিল",
          howToClaim: "অফারটি যেভাবে পাবেন",
          claimStep1Title: "STAR স্ট্যাটাস দেখান",
          claimStep1: "বিলিং কাউন্টারে MyGP অ্যাপ বা SMS-এ STAR স্ট্যাটাস দেখান",
          claimStep2Title: "তাৎক্ষণিক সাশ্রয়",
          claimStep2: "মোট বিলে সরাসরি ক্যাশ ডিসকাউন্ট প্রযোজ্য হবে",
          ph: "স্টার অফার জিজ্ঞাসা করুন বা বাজেট লিখুন…",
          cvTitle: "আপনার প্ল্যান",
          cvLive: "চ্যাটের সাথে সাথে আপডেট হয়",
          emptyT: "আপনার প্ল্যান এখানে তৈরি হবে",
          emptyS:
            "ক্যাটাগরি বেছে নিন, বাজেট দিন, ডিল বাছুন — প্ল্যান এখানে সেভ হবে। লাইফস্টাইল, ট্রাভেলিং ও ফুড ও রেস্টুরেন্টে আরও প্ল্যান যোগ করে PDF জেনারেট করুন।",
          featured: "ফিচার্ড অফার",
          categories: "ক্যাটাগরি",
          greetA: "হাই 👋 আমি আপনার <b>GPStar স্পেশাল অফার</b> প্ল্যানার।",
          greetB:
            "স্টার অফার জিজ্ঞাসা করুন, সাজেশন ট্যাপ করুন, বা ক্যাটাগরি বেছে নিন। বাজেট → সময় → ডিল শেষে PDF-এ পূর্ণ গাইড পাবেন।",
          planPicked: "দারুণ! <b>{n}</b> প্ল্যান করছি। বাজেট কত?",
          askSub: "বুঝেছি — <b>{n}</b>। কোন অপশন লাগবে?",
          subPicked: "দারুণ — <b>{n}</b> ফোকাস করছি। বাজেট কত?",
          seeAll: "সব অফার দেখুন",
          budgetHint: "টেনে ঠিক করুন। এই খরচের আশেপাশে GPStar অফার মিলিয়ে দেব।",
          setBudget: "বাজেট ঠিক করুন",
          askWhen: "বুঝেছি। কবের মধ্যে লাগবে?",
          w0: "এই সপ্তাহে",
          w4: "১ মাসে",
          w12: "৩ মাসে",
          w26: "৬ মাসে",
          showDeals: "<b>{n}</b> এর GPStar অফার, বাজেট <b>{b}</b>:",
          take: "এই প্ল্যান বেছে নিন",
          tags: ["বেশি সেভ", "জনপ্রিয়", "সেরা পছন্দ"],
          userTake: "{n} নেব",
          planSaved:
            "সেভ হয়েছে ✅ <b>{n}</b> আপনার প্ল্যানে আছে। খরচ <b>{c}</b> · আনুমানিক ডিল সেভ <b>{s}</b> · দরকার <b>{d}</b>।",
          cNew: "➕ অন্য ক্যাটাগরি প্ল্যান",
          cView: "📊 আমার প্ল্যান দেখুন",
          cPdf: "প্ল্যান PDF জেনারেট",
          pdfBusy: "PDF তৈরি হচ্ছে…",
          pdfReady: "PDF ডাউনলোড হয়েছে ✅",
          pdfFail: "PDF তৈরি হয়নি। আবার চেষ্টা করুন।",
          newAsk: "অবশ্যই! এরপর কোন ক্যাটাগরি?",
          fallback:
            "Lifestyles, Traveling আর Food & Restaurants প্ল্যান করতে পারি। নিচে একটা বেছে নিন 👇",
          cancelled: "সমস্যা নেই। তৈরি হলে উপরের যেকোনো অপশন বেছে নিন।",
          budget: "বাজেট",
          needBy: "কবের মধ্যে",
          price: "খরচ",
          planned: "পরিকল্পিত",
          of: "{a} এর মধ্যে",
          daysLeft: "{d} এর মধ্যে",
          order: "সেভড",
          otherPlans: "সেভড প্ল্যান",
          sSub: "ধরন",
          sBudget: "বাজেট",
          sWhen: "সময়",
          sPick: "ডিল",
          stepLive: "চলছে",
          stepDone: "সম্পন্ন",
          stepNext: "পরবর্তী",
          lookingFor: "প্ল্যান করছেন",
          around: "বাজেট প্রায় {b}",
          chooseOption: "একটি অপশন বেছে নিন",
          pickHint: "চ্যাটে একটি ডিল বেছে নিন",
          dealSave: "আনুমানিক ডিল সেভ",
          totalCost: "মোট খরচ",
          totalSave: "মোট আনুমানিক সেভ",
          pdfTitle: "GPStar স্পেশাল অফার সম্পূর্ণ প্ল্যান",
          pdfSub: "আপনার সেভড GPStar প্ল্যান",
          pdfEmpty: "আগে অন্তত একটি প্ল্যান বেছে নিন।",
          switchPlan: "আরেকটা প্ল্যান",
          timeline: "টাইমলাইন",
          dealPlan: "ডিল / প্ল্যান",
          flowNudge: "প্ল্যান চালিয়ে যান — পরের ধাপ: <b>{n}</b>",
          flowCat: "ক্যাটাগরি বেছে নিন",
          flowSub: "ধরন বেছে নিন",
          flowBudget: "বাজেট ঠিক করুন",
          flowWhen: "কবের মধ্যে লাগবে বেছে নিন",
          flowDeal: "একটি ডিল বেছে নিন",
          flowPdf: "প্ল্যান তৈরি হয়েছে — বিস্তারিত PDF গাইড জেনারেট করুন",
          pdfGuideTitle: "আপনার বিস্তারিত GPStar অ্যাকশন গাইড",
          pdfGuideBusy: "আপনার ব্যক্তিগত প্ল্যান গাইড লেখা হচ্ছে…",
          pdfGuideFail: "গাইড পাওয়া যায়নি — PDF-এ আপনার সেভড প্ল্যান থাকবে।",
          planWithChat: "প্রশ্ন করতে পারেন, সাজেশন ট্যাপ করতে পারেন, অথবা নিচের ধাপ দিয়ে প্ল্যান শেষ করুন।",
        },
      };

      function t(k, v = {}) {
        let s = T[S.lang][k] ?? T.en[k] ?? k;
        if (typeof s !== "string") return s;
        for (const x in v) s = s.split("{" + x + "}").join(v[x]);
        return s;
      }
      const loc = () => (S.lang === "bn" ? "bn-BD" : "en-IN");
      const num = (n) => new Intl.NumberFormat(loc()).format(n);
      const money = (n) => "৳" + num(Math.round(n || 0));
      const dt = (d) =>
        d.toLocaleDateString(S.lang === "bn" ? "bn-BD" : "en-GB", {
          day: "numeric",
          month: "short",
        });
      const addDays = (d, n) => {
        const x = new Date(d);
        x.setDate(x.getDate() + n);
        return x;
      };
      const esc = (s) =>
        String(s).replace(
          /[&<>"']/g,
          (c) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[c],
        );
      const AV =
        '<img src="star.png" alt="" />';
      const planById = (id) => PLANS.find((p) => p.id === id);
      const planLabel = (p) => (S.lang === "bn" ? p.bn : p.en);
      const budgetOf = (p) => BUDGET[p.id] || BUDGET.lifestyles;
      const subLabel = (s) => (S.lang === "bn" ? s.bn : s.en);
      const needsSub = (p) =>
        !!(p && p.askSub && Array.isArray(p.subs) && p.subs.length > 1);
      const activeDeals = () =>
        (S.sub && S.sub.deals) || (S.cat && S.cat.deals) || [];
      const focusLabel = () =>
        S.sub ? subLabel(S.sub) : S.cat ? planLabel(S.cat) : "";

      function estimateSave(offer, cost) {
        const text = String(offer || "");
        const pct = text.match(/(\d+)\s*%/);
        if (pct) {
          const p = +pct[1];
          const maxMoney =
            text.match(/max\s*(?:৳|tk|bdt)\s*([\d,]+)/i) ||
            text.match(/max\s*([\d,]+)\s*(?:৳|tk|bdt|taka|\/-)/i);
          let save = Math.round((cost * p) / 100);
          if (maxMoney) save = Math.min(save, +maxMoney[1].replace(/,/g, ""));
          return Math.max(0, save);
        }
        const flat = text.match(/৳\s*([\d,]+)/);
        if (flat) return Math.min(cost, +flat[1].replace(/,/g, ""));
        if (/off|cashback|discount|ছাড়|ক্যাশব্যাক|priority|free/i.test(text))
          return Math.round(cost * 0.08);
        return Math.round(cost * 0.05);
      }

      let Q = Promise.resolve();
      const msgsIn = $("#msgsIn"),
        msgs = $("#msgs");
      function scrollDown() {
        requestAnimationFrame(() => (msgs.scrollTop = msgs.scrollHeight));
      }
      function append(el) {
        msgsIn.appendChild(el);
        scrollDown();
        return el;
      }
      function me(html) {
        const r = document.createElement("div");
        r.className = "row user";
        r.innerHTML = `<div class="bubble">${html}</div>`;
        append(r);
      }
      function say(html, o = {}) {
        Q = Q.then(
          () =>
            new Promise((res) => {
              const tip = document.createElement("div");
              tip.className = "row";
              tip.innerHTML = `<div class="av">${AV}</div><div class="bubble typing"><span></span><span></span><span></span></div>`;
              append(tip);
              setTimeout(
                () => {
                  tip.remove();
                  const r = document.createElement("div");
                  r.className = "row" + (o.card ? " card-row" : "");
                  r.innerHTML = o.card
                    ? `<div class="av ghost"></div><div class="content">${html}</div>`
                    : `<div class="av">${AV}</div><div class="bubble">${html}</div>`;
                  append(r);
                  if (o.after) o.after(r);
                  res();
                },
                o.delay ?? (o.card ? 450 : 700),
              );
            }),
        );
        return Q;
      }
      function lock(el) {
        const g = el.closest(".interactive");
        if (!g || g.classList.contains("used")) return false;
        g.classList.add("used");
        el.classList.add("sel");
        return true;
      }
      function lockAll(sel) {
        document
          .querySelectorAll(sel + ":not(.used)")
          .forEach((g) => g.classList.add("used"));
      }

      function catChips() {
        return `<div class="chips interactive cats">${PLANS.map(
          (p) =>
            `<button class="chip" onclick="pickCat('${p.id}',this)">${p.emoji} ${planLabel(p)}</button>`,
        ).join("")}</div>`;
      }
      function showNow(html, o = {}) {
        const r = document.createElement("div");
        r.className = "row" + (o.card ? " card-row" : "");
        r.innerHTML = o.card
          ? `<div class="av ghost"></div><div class="content">${html}</div>`
          : `<div class="av">${AV}</div><div class="bubble">${html}</div>`;
        append(r);
        return r;
      }
      function ensureWelcomeVisible() {
        if (!$("#msgsIn [data-welcome='1']")) return;
      }
      function start() {
        render();
        updateGenBtn();
        renderPlanProgress();
        // Seed hybrid suggestions under welcome
        setTimeout(() => {
          if (S.step === "what" && !S.busy) {
            showSuggestChips([
              "Best hotel discounts for GPStar",
              "Food & Restaurants offers",
              "Lifestyles grocery deals",
            ]);
          }
        }, 400);
      }

      function subChips(p) {
        const items = (p.subs || [])
          .map(
            (s, i) =>
              `<button class="chip" onclick="pickSub(${i},this)">${s.emoji || p.emoji} ${esc(subLabel(s))}</button>`,
          )
          .join("");
        return `<div class="chips interactive subs">${items}<button class="chip" onclick="pickSub(-1,this)">✨ ${t("seeAll")}</button></div>`;
      }
      function askBudget(msgKey, label) {
        const b = budgetOf(S.cat);
        S.budget = b.def;
        S.step = "budget";
        say(t(msgKey, { n: label }));
        say(
          `<div class="card budget interactive bud"><div class="b-top"><span class="lbl">${t("budget")}</span><span class="b-val">${money(S.budget)}</span></div>
    <input type="range" min="${b.min}" max="${b.max}" step="${b.step}" value="${S.budget}" oninput="onBudget(this)" style="--p:${((S.budget - b.min) / (b.max - b.min)) * 100}%">
    <div class="b-scale"><span>${money(b.min)}</span><span>${money(b.max)}</span></div>
    <p class="hint">${t("budgetHint")}</p>
    <button class="btn primary full" onclick="setBudget(this)">${t("setBudget")}</button></div>`,
          { card: true },
        );
        if (S.cat) {
          const qs = S.sub
            ? [
                `${subLabel(S.sub)} offer details`,
                `How to claim ${subLabel(S.sub)}`,
                ...((S.cat.suggestions || []).slice(0, 1)),
              ]
            : S.cat.suggestions || [];
          showSuggestChips(qs);
        }
        render();
      }
      function pickCat(id, el) {
        if (el && !lock(el)) return;
        const p = planById(id);
        if (!p) return;
        lockAll(".cats");
        S.cat = p;
        S.sub = null;
        me(`${p.emoji} ${planLabel(p)}`);
        if (needsSub(p)) {
          S.step = "sub";
          say(t("askSub", { n: planLabel(p) }));
          say(subChips(p), { card: true });
          showSuggestChips(p.suggestions || []);
          render();
          return;
        }
        askBudget("planPicked", planLabel(p));
      }
      function pickSub(i, el) {
        if (el && !lock(el)) return;
        lockAll(".subs");
        if (S.step !== "sub" || !S.cat) return;
        if (i < 0) {
          S.sub = null;
          me(t("seeAll"));
          askBudget("planPicked", planLabel(S.cat));
          return;
        }
        const s = S.cat.subs[i];
        if (!s) return;
        S.sub = s;
        me(`${s.emoji || S.cat.emoji} ${subLabel(s)}`);
        askBudget("subPicked", subLabel(s));
      }
      function onBudget(r) {
        const b = budgetOf(S.cat);
        S.budget = +r.value;
        r.style.setProperty(
          "--p",
          ((S.budget - b.min) / (b.max - b.min)) * 100 + "%",
        );
        r.closest(".card").querySelector(".b-val").textContent = money(
          S.budget,
        );
        render();
      }
      function setBudget(el) {
        if (el) {
          if (!lock(el)) return;
        } else lockAll(".bud");
        if (S.step !== "budget") return;
        S.step = "when";
        me(money(S.budget));
        say(t("askWhen"));
        say(
          `<div class="chips interactive whens">${[0, 4, 12, 26]
            .map(
              (w) =>
                `<button class="chip" onclick="pickWhen(${w},this)">🗓 ${t("w" + w)}</button>`,
            )
            .join("")}</div>`,
          { card: true },
        );
        render();
      }
      function pickWhen(w, el) {
        if (el && !lock(el)) return;
        lockAll(".whens");
        S.weeks = w;
        S.step = "pick";
        me(t("w" + w));
        const p = S.cat;
        const deals = activeDeals();
        const focus = focusLabel();
        say(t("showDeals", { n: focus, b: money(S.budget) }));
        say(
          `<div class="prods interactive">${deals
            .map(([name, offer], i) => {
              const cost = S.budget;
              const save = estimateSave(offer, cost);
              const tag = (S.sub && subLabel(S.sub)) || (p.categories && p.categories[i]) || p.categories[0] || "";
              return `<div class="prod"><div class="tile" style="background:${GRADS[i % GRADS.length]}"><span class="tag">${t("tags")[i] || t("tags")[0]}</span>${(S.sub && S.sub.emoji) || p.emoji}</div>
   <div class="pb"><h4>${esc(name)}</h4><div class="price">${money(cost)}</div><div class="low">✓ ${t("dealSave")} ${money(save)}</div>
   <ul><li>${esc(offer)}</li><li>GPStar Special Offers</li><li>${esc(tag)}</li></ul>
   <button class="btn primary" onclick="pickDeal(${i},this)">${t("take")}</button></div></div>`;
            })
            .join("")}</div>`,
          { card: true },
        );
        render();
      }
      function pickDeal(i, el) {
        if (el) {
          const card = el.closest(".prod");
          const g = el.closest(".interactive");
          if (g && g.classList.contains("used")) return;
          if (g) g.classList.add("used");
          if (card) card.classList.add("sel");
        } else {
          lockAll(".prods");
        }
        const [name, offer] = activeDeals()[i];
        const cost = S.budget;
        const save = estimateSave(offer, cost);
        const weeks = Math.max(0, S.weeks == null ? 4 : S.weeks);
        const today = new Date();
        const end = addDays(today, Math.max(7, weeks * 7 || 7));
        S.deal = {
          i,
          name,
          offer,
          cost,
          save,
          icon: (S.sub && S.sub.emoji) || S.cat.emoji,
        };
        me(t("userTake", { n: name }));
        const item = {
          id: Date.now(),
          categoryId: S.cat.id,
          category: S.sub
            ? `${planLabel(S.cat)} · ${subLabel(S.sub)}`
            : planLabel(S.cat),
          emoji: (S.sub && S.sub.emoji) || S.cat.emoji,
          dealName: name,
          dealOffer: offer,
          cost,
          saveAmount: save,
          weeks,
          needBy: t("w" + weeks),
          start: today,
          end,
          saved: cost,
          confirmed: true,
        };
        MY_PLANS.unshift(item);
        S.current = item;
        S.step = "done";
        updateGenBtn();
        render();
        say(
          t("planSaved", {
            n: name,
            c: money(cost),
            s: money(save),
            d: t("w" + weeks),
          }),
        );
        say(
          `<div class="chips interactive after"><button class="chip" onclick="doView()">${t("cView")}</button><button class="chip" onclick="generatePlanPdf()">📄 ${t("cPdf")}</button><button class="chip" onclick="doNew(this)">${t("cNew")}</button></div>`,
          {
            card: true,
            after: () => {
              if (isMobile()) setTimeout(() => toggleCanvas(true), 700);
              else flashCanvas();
            },
          },
        );
      }
      function doView() {
        isMobile() ? toggleCanvas(true) : flashCanvas();
      }
      function doNew(el) {
        if (el) el.disabled = true;
        if (isMobile()) toggleCanvas(false);
        me(t("cNew"));
        resetDraft();
        ensureWelcomeVisible();
        showNow(t("newAsk"));
        showNow(catChips(), { card: true });
      }
      function headerNew() {
        if (S.step === "what" && !S.cat) return;
        lockAll(".interactive");
        me(t("switchPlan"));
        resetDraft();
        ensureWelcomeVisible();
        showNow(t("newAsk"));
        showNow(catChips(), { card: true });
      }
      function resetDraft() {
        Object.assign(S, {
          step: "what",
          cat: null,
          sub: null,
          budget: 0,
          weeks: null,
          deal: null,
          calc: null,
          pending: null,
          planEl: null,
          current: null,
        });
        render();
      }

      function dealLines(p) {
        const deals = (p && p.deals) || [];
        return deals.map(([name, offer]) => `${name}: ${offer}`).join("; ");
      }
      function contextPlan() {
        return S.cat || null;
      }
      function buildSystemPrompt() {
        const p = contextPlan();
        const allSummary = PLANS.map(
          (pl) =>
            `- ${pl.en} (${pl.bn}) ${pl.emoji}: ${dealLines(pl)}${
              pl.subs && pl.subs.length
                ? " | types: " + pl.subs.map((s) => s.en).join(", ")
                : ""
            }`,
        ).join("\n");
        const focus = p
          ? `Selected category:
- Plan: ${p.en} (${p.bn}) ${p.emoji}
- Categories: ${(p.categories || []).join(", ")}
- Focus: ${p.desc}
- Featured deals: ${dealLines(p)}
${
  S.sub
    ? `- Sub-type: ${subLabel(S.sub)} (${S.sub.id})
- Sub deals: ${dealLines(S.sub)}`
    : ""
}

Official offer details for this plan (use only these facts; do not invent amounts or codes):
${p.details || dealLines(p)}`
          : `No single category selected yet. Available GPStar categories and deals:
${allSummary}

If the user asks generally about STAR offers, summarize across categories and invite them to pick one to plan.`;

        const langHint =
          S.lang === "bn"
            ? "Prefer Bangla; short English brand/deal names are fine."
            : "Prefer clear English; Bangla brand names are fine when relevant.";

        return `You are the GPStar Special Offers planner assistant for Grameenphone STAR loyalty program in Bangladesh.

Identity:
- Speak as a friendly GPStar / Grameenphone STAR offers helper.
- Never say you are AI, OpenAI, ChatGPT, a language model, or anything similar.
- Stay on GPStar special offers, partner discounts, and planning spend around those offers.

${focus}

All categories overview:
${allSummary}

Response rules:
- Reply in compact HTML only: p, br, ul, li, strong, em, a, b. No markdown.
- ${langHint}
- Keep answers short and useful (about 2–5 short lines or a tight list).
- Match the user's question to the right category / sub-type / merchant.
- Quote real partners, discounts, and claim steps from the offer details above.
- Mention checking STAR status via MyGP or dialling *7# when relevant.
- Every <a> must use target="_blank" rel="noopener noreferrer".
- Allowed links only: https://www.grameenphone.com/ pages (especially /star-program/).
- If the question is unrelated to GPStar offers, politely redirect to STAR special offers and suggest a category.
- This app uses a hybrid model: answer the user's question, then they still need to complete planning steps: category → (type) → budget → timing → choose a deal → Generate Plan PDF.
- Do NOT invent saved plans. Only discuss offers/facts. The UI will show the next planner step under your reply.
- When helpful, briefly tell them the next planning step in one short line.`;
      }
      function stripTags(html) {
        const div = document.createElement("div");
        div.innerHTML = html;
        return div.textContent || "";
      }
      function isSafeLink(href) {
        try {
          const url = new URL(href, "https://www.grameenphone.com");
          if (url.protocol !== "https:") return false;
          return ALLOWED_HOSTS.includes(url.hostname);
        } catch (error) {
          return false;
        }
      }
      function sanitizeHtml(raw) {
        const template = document.createElement("template");
        template.innerHTML = String(raw || "");
        const allowed = new Set([
          "A",
          "B",
          "STRONG",
          "EM",
          "I",
          "BR",
          "P",
          "UL",
          "OL",
          "LI",
          "SPAN",
          "H3",
          "H2",
          "DIV",
        ]);
        template.content.querySelectorAll("*").forEach((node) => {
          if (!allowed.has(node.tagName)) {
            node.replaceWith(...node.childNodes);
            return;
          }
          [...node.attributes].forEach((attr) => {
            if (
              node.tagName === "A" &&
              (attr.name === "href" ||
                attr.name === "target" ||
                attr.name === "rel")
            )
              return;
            node.removeAttribute(attr.name);
          });
          if (node.tagName === "A") {
            const href = node.getAttribute("href") || "";
            if (!isSafeLink(href)) {
              node.replaceWith(document.createTextNode(node.textContent));
              return;
            }
            node.setAttribute("target", "_blank");
            node.setAttribute("rel", "noopener noreferrer");
          }
        });
        return (
          template.innerHTML ||
          (S.lang === "bn"
            ? "GPStar স্পেশাল অফার নিয়ে জিজ্ঞাসা করুন!"
            : "Ask me about GPStar Special Offers!")
        );
      }
      function fallbackReply(message) {
        const text = String(message || "").toLowerCase();
        const p = contextPlan();
        const dealsSrc = (S.sub && S.sub.deals) || (p && p.deals) || [];
        const pool = p
          ? dealsSrc
          : PLANS.flatMap((pl) =>
              (pl.deals || []).map(([n, o]) => [n, o, pl.en]),
            );
        const matched = (p ? dealsSrc : pool).filter((row) => {
          const name = String(row[0] || "").toLowerCase();
          const offer = String(row[1] || "").toLowerCase();
          return text.includes(name) || text.includes(offer.slice(0, 12));
        });
        const list = (matched.length ? matched : p ? dealsSrc : pool.slice(0, 6))
          .map((row) => {
            const extra = row[2] ? ` <em>(${row[2]})</em>` : "";
            return `<li><strong>${row[0]}</strong> — ${row[1]}${extra}</li>`;
          })
          .join("");
        const tip = `<p>Check STAR status in MyGP or dial <strong>*7#</strong>. More offers: <a href="https://www.grameenphone.com/star-program/special-offers" target="_blank" rel="noopener noreferrer">GPStar Special Offers</a>.</p>`;
        if (/hello|hi\b|salam|হ্যালো|হাই|আসসালাম/.test(text)) {
          return S.lang === "bn"
            ? `<p>হাই! আমি GPStar স্পেশাল অফার প্ল্যানার। কোন ক্যাটাগরি দেখবেন?</p><ul>${list}</ul>`
            : `<p>Hi! I'm your GPStar Special Offers planner. What would you like to explore?</p><ul>${list}</ul>`;
        }
        if (p) {
          return `<p><strong>${p.en}</strong> offers:</p><ul>${list}</ul>${tip}`;
        }
        return `<p>Popular GPStar offers:</p><ul>${list}</ul>${tip}`;
      }
      function suggestFromChat(userText, botHtml) {
        const p = contextPlan();
        const ctx = `${userText || ""} ${stripTags(botHtml || "")}`.toLowerCase();
        const next = [];
        if (p) {
          (p.suggestions || []).forEach((q) => next.push(q));
          if (S.sub) {
            next.unshift(`${subLabel(S.sub)} offer details`);
            next.unshift(`How to claim ${subLabel(S.sub)} deal`);
          }
          (p.subs || []).forEach((s) => {
            if (!ctx.includes(s.en.toLowerCase()))
              next.push(`${s.en} GPStar deals`);
          });
          (p.deals || []).forEach(([name]) => {
            if (!ctx.includes(name.toLowerCase())) next.push(`${name} details`);
          });
        } else {
          PLANS.forEach((pl) => {
            next.push(`${pl.en} offers`);
            (pl.suggestions || []).slice(0, 1).forEach((q) => next.push(q));
          });
          next.push("How to check STAR status");
          next.push("Best hotel discounts for GPStar");
        }
        if (/offer|deal|discount|ছাড়|অফার|star|স্টার/.test(ctx)) {
          next.push("How to avail GPStar partner offers");
          next.push("Best Food & Restaurants offers");
        }
        const used = new Set(
          S.chatHistory
            .filter((m) => m.role === "user")
            .map((m) => m.content.trim().toLowerCase()),
        );
        const unique = [];
        next.forEach((q) => {
          const tq = String(q || "").trim();
          if (tq && !used.has(tq.toLowerCase()) && !unique.includes(tq))
            unique.push(tq);
        });
        return unique.slice(0, 3);
      }
      function showSuggestChips(list) {
        const items = (list || []).slice(0, 3);
        if (!items.length) return;
        const html = `<div class="chips interactive suggests">${items
          .map(
            (q) =>
              `<button class="chip" type="button" onclick="askFromChip(this)">${esc(q)}</button>`,
          )
          .join("")}</div>`;
        say(html, { card: true, delay: 200 });
      }

      function budgetCardHtml() {
        const b = budgetOf(S.cat);
        const val = S.budget || b.def;
        const pct = ((val - b.min) / (b.max - b.min)) * 100;
        return `<div class="card budget interactive bud"><div class="b-top"><span class="lbl">${t("budget")}</span><span class="b-val">${money(val)}</span></div>
    <input type="range" min="${b.min}" max="${b.max}" step="${b.step}" value="${val}" oninput="onBudget(this)" style="--p:${pct}%">
    <div class="b-scale"><span>${money(b.min)}</span><span>${money(b.max)}</span></div>
    <p class="hint">${t("budgetHint")}</p>
    <button class="btn primary full" onclick="setBudget(this)">${t("setBudget")}</button></div>`;
      }
      function whenChipsHtml() {
        return `<div class="chips interactive whens">${[0, 4, 12, 26]
          .map(
            (w) =>
              `<button class="chip" onclick="pickWhen(${w},this)">🗓 ${t("w" + w)}</button>`,
          )
          .join("")}</div>`;
      }
      function dealCardsHtml() {
        const p = S.cat;
        if (!p) return "";
        const deals = activeDeals();
        return `<div class="prods interactive">${deals
          .map(([name, offer], i) => {
            const cost = S.budget || budgetOf(p).def;
            const save = estimateSave(offer, cost);
            const tag =
              (S.sub && subLabel(S.sub)) ||
              (p.categories && p.categories[i]) ||
              p.categories[0] ||
              "";
            return `<div class="prod"><div class="tile" style="background:${GRADS[i % GRADS.length]}"><span class="tag">${t("tags")[i] || t("tags")[0]}</span>${(S.sub && S.sub.emoji) || p.emoji}</div>
   <div class="pb"><h4>${esc(name)}</h4><div class="price">${money(cost)}</div><div class="low">✓ ${t("dealSave")} ${money(save)}</div>
   <ul><li>${esc(offer)}</li><li>GPStar Special Offers</li><li>${esc(tag)}</li></ul>
   <button class="btn primary" onclick="pickDeal(${i},this)">${t("take")}</button></div></div>`;
          })
          .join("")}</div>`;
      }
      function nextFlowStep() {
        if (!S.cat || S.step === "what") {
          return { key: "cat", label: t("flowCat"), html: catChips() };
        }
        if (S.step === "sub") {
          return {
            key: "sub",
            label: t("flowSub"),
            html: subChips(S.cat),
          };
        }
        if (S.step === "budget") {
          return {
            key: "budget",
            label: t("flowBudget"),
            html: budgetCardHtml(),
          };
        }
        if (S.step === "when") {
          return { key: "when", label: t("flowWhen"), html: whenChipsHtml() };
        }
        if (S.step === "pick") {
          return { key: "pick", label: t("flowDeal"), html: dealCardsHtml() };
        }
        if (S.step === "done" && MY_PLANS.length) {
          return {
            key: "pdf",
            label: t("flowPdf"),
            html: `<div class="chips interactive after"><button class="chip" onclick="generatePlanPdf()">📄 ${t("cPdf")}</button><button class="chip" onclick="doNew(this)">${t("cNew")}</button></div>`,
          };
        }
        if (S.step === "done") {
          return { key: "cat", label: t("flowCat"), html: catChips() };
        }
        return null;
      }

      function planProgressState() {
        const steps = [
          { id: "cat", label: t("flowCat") },
          { id: "budget", label: t("flowBudget") },
          { id: "when", label: t("flowWhen") },
          { id: "deal", label: t("flowDeal") },
          { id: "pdf", label: t("cPdf") },
        ];
        let cur = 0;
        if (!S.cat || S.step === "what") cur = 0;
        else if (S.step === "sub" || S.step === "budget") cur = 1;
        else if (S.step === "when") cur = 2;
        else if (S.step === "pick") cur = 3;
        else if (S.step === "done") cur = MY_PLANS.length ? 4 : 0;
        return { steps, cur };
      }
      function renderPlanProgress() {
        const el = document.getElementById("planProgress");
        if (el) {
          el.hidden = true;
          el.innerHTML = "";
        }
      }

      function showPlanFlowNudge(force) {
        const step = nextFlowStep();
        if (!step) return;
        const cls =
          step.key === "cat"
            ? "cats"
            : step.key === "sub"
              ? "subs"
              : step.key === "budget"
                ? "bud"
                : step.key === "when"
                  ? "whens"
                  : step.key === "pick"
                    ? "prods"
                    : "after";
        // Retire older unused same-step blocks so the latest nudge is actionable
        document
          .querySelectorAll(`.interactive.${cls}:not(.used)`)
          .forEach((g) => g.classList.add("used"));
        if (!force) {
          // still skip if we literally just rendered the same step as last child
        }
        say(`<p>${t("flowNudge", { n: step.label })}</p><p style="margin-top:6px;color:var(--muted);font-size:13px">${t("planWithChat")}</p>`);
        say(step.html, { card: true, delay: 180 });
        renderPlanProgress();
      }
      function savedPlansSummary() {
        return MY_PLANS.map((p, i) => {
          return `${i + 1}. ${p.emoji || ""} ${p.category} → ${p.dealName} (${p.dealOffer}); budget/cost ${money(p.cost)}; est. save ${money(p.saveAmount)}; needed by ${p.needBy || ""}.`;
        }).join("\n");
      }
      function buildPdfGuidePrompt() {
        const langHint =
          S.lang === "bn"
            ? "Write mainly in Bangla; keep partner names in English."
            : "Write in clear English; Bangla partner names are fine.";
        const facts = MY_PLANS.map((p) => {
          const plan = planById(p.categoryId);
          return `- Chosen: ${p.category} / ${p.dealName} / ${p.dealOffer}
  Official details: ${(plan && plan.details) || p.dealOffer}`;
        }).join("\n");
        return `You are the GPStar Special Offers planning guide for Grameenphone STAR customers in Bangladesh.

Identity:
- Never say you are AI/OpenAI/ChatGPT.
- Create a practical action guide ONLY for the user's saved plans below. Do not add unrelated offers.

Saved plans (ONLY these — stay strictly related):
${savedPlansSummary()}

Official partner facts to use:
${facts}

Response rules:
- Reply in compact HTML only: p, br, ul, li, strong, em, a, b, h3. No markdown.
- ${langHint}
- Structure with short sections per saved plan.
- For each plan include: what to do, how to avail/claim, what to prepare (STAR status via MyGP or *7#), timing tips for their needed-by date, and how to get there / where to go when relevant (hotel, restaurant, store, booking channel).
- Keep it actionable checklist-style.
- Every <a> must use target="_blank" rel="noopener noreferrer" and only https://www.grameenphone.com/ links.
- End with a short overall checklist combining all chosen plans.`;
      }
      async function fetchPlanGuide() {
        const content =
          S.lang === "bn"
            ? "আমার সেভ করা GPStar প্ল্যানগুলোর জন্য বিস্তারিত অ্যাকশন গাইড/ফুল গাইডলাইন দাও — কী করতে হবে, কীভাবে অফার নেব, কোথায় যাব।"
            : "Create a detailed action guide / full guideline for my saved GPStar plans — what to do, how to claim each offer, and how/where to go.";
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            content,
            systemPrompt: buildPdfGuidePrompt(),
            messages: [],
          }),
        });
        if (!response.ok) throw new Error("guide HTTP " + response.status);
        const data = await response.json();
        const raw =
          data.result || data.message || data.response || "";
        return sanitizeHtml(raw);
      }
      function localPlanGuideFallback() {
        const items = MY_PLANS.map((p) => {
          const plan = planById(p.categoryId);
          const how = (plan && plan.details) || p.dealOffer;
          return `<h3>${esc(p.emoji)} ${esc(p.dealName)}</h3>
<p><strong>${esc(p.category)}</strong> · ${esc(p.dealOffer)} · ${t("budget")} ${money(p.cost)} · ${t("needBy")} ${esc(p.needBy || "")}</p>
<ul>
<li>Confirm STAR status in MyGP or dial *7#.</li>
<li>Use this offer only: <strong>${esc(p.dealName)}</strong> — ${esc(p.dealOffer)}.</li>
<li>${esc(String(how).split("\n").filter(Boolean)[0] || "Follow partner claim steps on the GPStar offers page.")}</li>
<li>Aim to complete by <strong>${esc(p.needBy || "")}</strong>.</li>
</ul>`;
        }).join("");
        return `<p><strong>${t("pdfGuideTitle")}</strong></p>${items}<p>More: <a href="https://www.grameenphone.com/star-program/special-offers" target="_blank" rel="noopener noreferrer">GPStar Special Offers</a></p>`;
      }

      function setChatBusy(isBusy) {
        S.busy = !!isBusy;
        const btn = $("#sendBtn");
        const inp = $("#inp");
        if (btn) btn.disabled = !!isBusy;
        if (inp) inp.disabled = !!isBusy;
      }
      async function sendToOpenAI(message) {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            content: message,
            systemPrompt: buildSystemPrompt(),
            messages: S.chatHistory.slice(0, -1),
          }),
        });
        if (!response.ok) throw new Error("HTTP error! status: " + response.status);
        const data = await response.json();
        return (
          data.result ||
          data.message ||
          data.response ||
          fallbackReply(message)
        );
      }
      async function askChat(text) {
        const msg = String(text || "").trim();
        if (!msg || S.busy) return;
        me(esc(msg));
        S.chatHistory.push({ role: "user", content: msg });
        if (S.chatHistory.length > 16)
          S.chatHistory.splice(0, S.chatHistory.length - 16);
        setChatBusy(true);
        lockAll(".suggests");
        // Soft-infer category from chat so hybrid planning can continue
        if ((!S.cat || S.step === "what" || S.step === "done") && !S.busyPdf) {
          const inferred = matchCategory(msg);
          if (inferred && (S.step === "what" || !S.cat)) {
            // keep chat free; only nudge — do not auto-lock category
          }
        }
        try {
          const reply = await sendToOpenAI(msg);
          const safe = sanitizeHtml(reply);
          await say(safe);
          S.chatHistory.push({ role: "assistant", content: stripTags(safe) });
          const chips = suggestFromChat(msg, safe);
          const inferred = matchCategory(msg);
          if (inferred && (!S.cat || S.step === "what" || S.step === "done")) {
            chips.unshift(`Plan ${inferred.en}`);
            chips.unshift(`${inferred.en} deals`);
          }
          showSuggestChips(chips);
          showPlanFlowNudge(true);
        } catch (err) {
          console.error(err);
          const reply = sanitizeHtml(fallbackReply(msg));
          await say(reply);
          S.chatHistory.push({ role: "assistant", content: stripTags(reply) });
          showSuggestChips(suggestFromChat(msg, reply));
          showPlanFlowNudge(true);
        } finally {
          setChatBusy(false);
          const inp = $("#inp");
          if (inp) inp.focus();
        }
      }
      function askFromChip(el) {
        if (!el || S.busy) return;
        const q = el.textContent.trim();
        if (!q) return;
        lockAll(".suggests");
        el.classList.add("sel");
        const planHit = PLANS.find(
          (p) =>
            q === `Plan ${p.en}` ||
            q.toLowerCase() === `plan ${p.en.toLowerCase()}` ||
            q === p.en ||
            q === `${p.en} deals`,
        );
        if (planHit && (S.step === "what" || S.step === "done" || !S.cat)) {
          if (S.step === "done") resetDraft();
          me(esc(q));
          lockAll(".cats");
          pickCat(planHit.id);
          return;
        }
        askChat(q);
      }
      function matchCategory(v) {
        const low = v.toLowerCase();
        const aliases = {
          lifestyles: [
            "lifestyle",
            "lifestyles",
            "grocery",
            "chaldal",
            "shwapno",
            "sumash",
            "লাইফস্টাইল",
            "শপিং",
            "গ্রোসারি",
          ],
          traveling: [
            "traveling",
            "travelling",
            "hotel",
            "resort",
            "flight",
            "airline",
            "garibook",
            "ট্রাভেল",
            "ট্রাভেলিং",
            "হোটেল",
            "রিসোর্ট",
            "ফ্লাইট",
          ],
          food: [
            "food",
            "restaurant",
            "dining",
            "cafe",
            "buffet",
            "wing stop",
            "ফুড",
            "রেস্টুরেন্ট",
            "ক্যাফে",
            "বাফে",
          ]
        };
        return PLANS.find((p) => {
          if (low === p.id || low === p.en.toLowerCase() || v === p.bn)
            return true;
          if (low.includes(p.en.toLowerCase()) || v.includes(p.bn)) return true;
          return (aliases[p.id] || []).some(
            (a) => low.includes(a.toLowerCase()) || v.includes(a),
          );
        });
      }
      function matchSub(v) {
        if (!S.cat || !S.cat.subs) return null;
        const low = v.toLowerCase();
        const idx = S.cat.subs.findIndex((s) => {
          const en = s.en.toLowerCase();
          return (
            low === s.id ||
            low === en ||
            low.includes(en) ||
            v.includes(s.bn) ||
            low.includes(s.id)
          );
        });
        return idx >= 0 ? idx : null;
      }
      async function send(e) {
        e.preventDefault();
        if (S.busy) return;
        const inp = $("#inp");
        const v = inp.value.trim();
        if (!v) return;
        inp.value = "";
        const low = v.toLowerCase();
        const latin = v.replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d));
        const m = latin.match(/(\d[\d,]*)\s*(k|হাজার)?/i);

        // Structured: pick category from short intent
        if (S.step === "what" || S.step === "done") {
          const hit = matchCategory(v);
          const isShortCat =
            hit &&
            (low === hit.id ||
              low === hit.en.toLowerCase() ||
              v === hit.bn ||
              low.length <= hit.en.length + 8);
          if (hit && isShortCat) {
            if (S.step === "done") resetDraft();
            me(esc(v));
            lockAll(".cats");
            pickCat(hit.id);
            return;
          }
        }

        // Structured: pick sub-type
        if (S.step === "sub" && S.cat) {
          const si = matchSub(v);
          if (si != null) {
            me(esc(v));
            lockAll(".subs");
            pickSub(si);
            return;
          }
        }

        // Structured: budget amount
        if (S.step === "budget" && m && S.cat) {
          let nAmt = +m[1].replace(/,/g, "");
          if (m[2] || nAmt < 1000) nAmt *= 1000;
          const b = budgetOf(S.cat);
          S.budget = Math.min(b.max, Math.max(b.min, nAmt));
          document.querySelectorAll(".bud:not(.used)").forEach((card) => {
            const r = card.querySelector("input");
            r.value = S.budget;
            onBudget(r);
          });
          lockAll(".bud");
          S.step = "when";
          me(esc(v));
          say(t("askWhen"));
          say(
            `<div class="chips interactive whens">${[0, 4, 12, 26]
              .map(
                (w) =>
                  `<button class="chip" onclick="pickWhen(${w},this)">🗓 ${t("w" + w)}</button>`,
              )
              .join("")}</div>`,
            { card: true },
          );
          render();
          return;
        }

        // Free-text Q&A via API (aligned with current category + suggestions)
        await askChat(v);
      }

      function updateGenBtn() {
        const show = MY_PLANS.length > 0;
        const el = document.getElementById("genPlanBtn");
        if (!el) return;
        el.hidden = !show;
        el.classList.toggle("show", show);
      }
      function loadHtml2Pdf() {
        if (window.html2pdf) return Promise.resolve(window.html2pdf);
        if (window.__html2pdfLoading) return window.__html2pdfLoading;
        window.__html2pdfLoading = new Promise((resolve, reject) => {
          const s = document.createElement("script");
          s.src =
            "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
          s.async = true;
          s.onload = () => resolve(window.html2pdf);
          s.onerror = () => reject(new Error("html2pdf load failed"));
          document.head.appendChild(s);
        });
        return window.__html2pdfLoading;
      }
      function buildPlanPdfMarkup(guideHtml) {
        const totalCost = MY_PLANS.reduce((n, p) => n + p.cost, 0);
        const totalSave = MY_PLANS.reduce((n, p) => n + p.saveAmount, 0);
        const rows = MY_PLANS.map(
          (p, i) => `
          <tr>
            <td>${i + 1}</td>
            <td>${esc(p.emoji)} ${esc(p.category)}</td>
            <td><b>${esc(p.dealName)}</b><br><span style="color:#5a738a;font-size:12px">${esc(p.dealOffer)}</span></td>
            <td>${money(p.cost)}</td>
            <td>${money(p.saveAmount)}</td>
            <td>${esc(p.needBy || t("w" + (p.weeks || 0)))}</td>
          </tr>`,
        ).join("");
        const guide = guideHtml
          ? `<div style="margin-top:22px;padding-top:14px;border-top:1px solid #d7eef9">
              <h2 style="color:#01abfa;font-size:16px;margin:0 0 10px">${t("pdfGuideTitle")}</h2>
              <div style="font-size:13px;line-height:1.5;color:#0a2540">${guideHtml}</div>
            </div>`
          : "";
        return `
          <div style="font-family:'Telenor','Segoe UI',Arial,sans-serif;color:#0a2540;width:720px;padding:8px">
            <h1 style="color:#01abfa;margin:0 0 4px;font-size:22px">${t("pdfTitle")}</h1>
            <p style="color:#5a738a;margin:0 0 18px;font-size:13px">${t("pdfSub")} · ${new Date().toLocaleString(loc())}</p>
            <div style="display:flex;gap:12px;margin:0 0 18px">
              <div style="flex:1;border:1px solid #d7eef9;border-radius:12px;padding:12px 14px"><span style="display:block;font-size:12px;color:#5a738a">${t("totalCost")}</span><b style="display:block;font-size:20px;color:#01abfa">${money(totalCost)}</b></div>
              <div style="flex:1;border:1px solid #d7eef9;border-radius:12px;padding:12px 14px"><span style="display:block;font-size:12px;color:#5a738a">${t("totalSave")}</span><b style="display:block;font-size:20px;color:#01abfa">${money(totalSave)}</b></div>
              <div style="flex:1;border:1px solid #d7eef9;border-radius:12px;padding:12px 14px"><span style="display:block;font-size:12px;color:#5a738a">${t("otherPlans")}</span><b style="display:block;font-size:20px;color:#01abfa">${num(MY_PLANS.length)}</b></div>
            </div>
            <table style="width:100%;border-collapse:collapse;font-size:13px">
              <thead>
                <tr>
                  <th style="border:1px solid #c8e9fa;padding:10px;text-align:left;background:#e5f7fe">#</th>
                  <th style="border:1px solid #c8e9fa;padding:10px;text-align:left;background:#e5f7fe">${t("categories")}</th>
                  <th style="border:1px solid #c8e9fa;padding:10px;text-align:left;background:#e5f7fe">${t("dealPlan")}</th>
                  <th style="border:1px solid #c8e9fa;padding:10px;text-align:left;background:#e5f7fe">${t("price")}</th>
                  <th style="border:1px solid #c8e9fa;padding:10px;text-align:left;background:#e5f7fe">${t("dealSave")}</th>
                  <th style="border:1px solid #c8e9fa;padding:10px;text-align:left;background:#e5f7fe">${t("timeline")}</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
            ${guide}
            <p style="margin-top:18px;font-size:12px;color:#5a738a">GPStar Special Offers planner · Grameenphone</p>
          </div>`;
      }
      function downloadPlanPdfFallback(markup) {
        const html = `<!doctype html><html lang="${S.lang}"><head><meta charset="utf-8"/><title>${t("pdfTitle")}</title>
<style>body{margin:24px;background:#fff} @media print{.noprint{display:none}}</style></head><body>
<button class="noprint" onclick="window.print()" style="padding:10px 16px;border:0;border-radius:10px;background:#01abfa;color:#fff;font-weight:700;cursor:pointer;margin-bottom:16px">Save as PDF</button>
${markup}
</body></html>`;
        const blob = new Blob([html], { type: "text/html;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const w = window.open(url, "_blank");
        if (!w) {
          const a = document.createElement("a");
          a.href = url;
          a.download = `gpstar-offers-plan-${new Date().toISOString().slice(0, 10)}.html`;
          a.click();
          say(t("pdfFail"));
        } else {
          setTimeout(() => {
            try {
              w.focus();
              w.print();
            } catch (err) {}
            setTimeout(() => URL.revokeObjectURL(url), 30000);
          }, 500);
          say(t("pdfReady") + " — choose Save as PDF in the print dialog.");
        }
      }
      async function generatePlanPdf() {
        if (!MY_PLANS.length) {
          say(t("pdfEmpty"));
          showPlanFlowNudge(true);
          return;
        }
        if (S.busyPdf || S.busy) return;
        S.busyPdf = true;
        setChatBusy(true);
        const filename = `gpstar-offers-plan-${new Date().toISOString().slice(0, 10)}.pdf`;
        showNow(t("pdfBusy"));
        say(t("pdfGuideBusy"));
        let guideHtml = "";
        try {
          guideHtml = await fetchPlanGuide();
          if (!guideHtml || guideHtml.length < 40) {
            guideHtml = localPlanGuideFallback();
          }
        } catch (err) {
          console.error(err);
          guideHtml = localPlanGuideFallback();
          say(t("pdfGuideFail"));
        }
        // Also show the guide in chat so user sees plan-specific steps
        await say(
          `<div class="card"><div class="lbl">${t("pdfGuideTitle")}</div>${guideHtml}</div>`,
          { card: true },
        );
        const markup = buildPlanPdfMarkup(guideHtml);
        const wrap = document.createElement("div");
        wrap.id = "pdfExportMount";
        wrap.style.cssText =
          "position:fixed;left:0;top:0;width:760px;background:#fff;opacity:0;pointer-events:none;z-index:-1";
        wrap.innerHTML = markup;
        document.body.appendChild(wrap);
        try {
          const html2pdf = await loadHtml2Pdf();
          const target = wrap.firstElementChild || wrap;
          await html2pdf()
            .set({
              margin: [10, 10, 10, 10],
              filename,
              image: { type: "jpeg", quality: 0.98 },
              html2canvas: {
                scale: 2,
                useCORS: true,
                logging: false,
                backgroundColor: "#ffffff",
              },
              jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
              pagebreak: { mode: ["css", "legacy"] },
            })
            .from(target)
            .save();
          say(t("pdfReady"));
        } catch (err) {
          console.error(err);
          downloadPlanPdfFallback(markup);
        } finally {
          wrap.remove();
          S.busyPdf = false;
          setChatBusy(false);
        }
      }

      function renderFinalResult(b) {
        const P = S.current;
        const p = S.cat || planById(P.categoryId) || PLANS[0];
        const whenLbl = P.needBy || t("w" + (P.weeks || 0));
        const netCost = Math.max(0, P.cost - P.saveAmount);

        let h = `<div class="plan-summary">`;
        h += `<div class="hero" style="background:linear-gradient(135deg, #01abfa 0%, #0199e0 48%, #00c2ff 100%)">
          <span class="ic">${P.emoji || (p && p.emoji) || "⭐"}</span>
          <div>
            <small>${esc((P.category || (p && planLabel(p)) || "").toUpperCase())}</small>
            <h3>${esc(P.dealName)}</h3>
            <div class="hp">${money(P.cost)}</div>
          </div>
        </div>`;

        // Single, clear 3-metric financial summary (zero duplicates!)
        h += `<div class="stats">
          <div class="stat">
            <small>${t("budget")}</small>
            <b>${money(P.cost)}</b>
          </div>
          <div class="stat">
            <small>${t("dealSave")}</small>
            <b style="color:#059669;">${money(P.saveAmount)}</b>
          </div>
          <div class="stat">
            <small>${t("netCost")}</small>
            <b style="color:var(--brand);">${money(netCost)}</b>
          </div>
        </div>`;

        // Verified GPStar Voucher Ticket
        h += `<div class="bk">
          <span class="bl"><img src="star.png" alt="GPStar" /></span>
          <div class="bx">
            <b>✓ ${t("verifiedDeal")}</b>
            <span>${esc(P.dealOffer)} · ${t("daysLeft", { d: whenLbl })}</span>
          </div>
        </div>`;

        // How to Redeem Guide (practical instructions instead of duplicate cards)
        h += `<div class="claim-guide-card">
          <div class="claim-guide-title">⭐ ${t("howToClaim")}</div>
          <div class="claim-guide-step">
            <span class="claim-step-num">1</span>
            <div><b>${t("claimStep1Title")}:</b> <span>${t("claimStep1")}</span></div>
          </div>
          <div class="claim-guide-step">
            <span class="claim-step-num">2</span>
            <div><b>${t("claimStep2Title")}:</b> <span>${t("claimStep2")}</span></div>
          </div>
        </div>`;

        // Actions
        h += `<div style="display:flex; flex-direction:column; gap:8px; margin-top:4px;">
          <button class="btn primary full" onclick="generatePlanPdf()">📄 ${t("cPdf")}</button>
          <button class="btn full" style="border:1px solid var(--line); background:#fff; color:var(--ink); font-weight:700;" onclick="doNew()">➕ ${t("newPlanBtn")}</button>
        </div>`;

        const others = MY_PLANS.filter((item) => item.id !== P.id);
        if (others.length > 0) {
          h += `<div class="sec-t" style="margin-top:14px;">${t("otherPlans")} (${others.length})</div><div>`;
          h += others.map((o) =>
            `<div class="op"><span class="oi">${o.emoji}</span><div class="ox"><b>${esc(o.category)} · ${esc(o.dealName)}</b><div class="ob"><i style="width:100%"></i></div><small style="color:var(--muted)">${money(o.cost)} · ${t("dealSave")} ${money(o.saveAmount)} · ${esc(o.needBy || "")}</small></div><span class="opc">✓</span></div>`
          ).join("");
          h += `</div>`;
        }
        h += `</div>`;
        b.innerHTML = h;
      }

      function renderStepperDeck(b) {
        let deck = b.querySelector("#cvStepperDeck");
        const isCatDone = !!S.cat;
        const isSubDone = isCatDone && S.step !== "sub" && S.step !== "what";
        const isBudDone = S.step === "when" || S.step === "pick";
        const isWhenDone = S.weeks != null && S.step === "pick";

        const isCatCur = !S.cat || S.step === "what";
        const isSubCur = S.step === "sub";
        const isBudCur = S.step === "budget";
        const isWhenCur = S.step === "when";
        const isPickCur = S.step === "pick";

        const completedCount = [isCatDone, isSubDone, isBudDone, isWhenDone].filter(Boolean).length;
        const currentStepNum = Math.min(5, completedCount + 1);
        const progressPercent = Math.min(95, Math.max(15, (completedCount * 20) + (isBudCur ? 10 : 0) + (isWhenCur ? 10 : 0) + (isPickCur ? 15 : 0)));

        const stepsData = [
          {
            num: 1,
            title: t("sCat"),
            done: isCatDone,
            cur: isCatCur,
            val: isCatDone ? `${S.cat.emoji} ${planLabel(S.cat)}` : "",
            status: isCatDone ? t("stepDone") : t("stepCatHint"),
          },
          {
            num: 2,
            title: t("sSub"),
            done: isSubDone,
            cur: isSubCur,
            val: isSubDone ? (S.sub ? `${S.sub.emoji || S.cat.emoji} ${subLabel(S.sub)}` : t("seeAll")) : "",
            status: isSubDone ? t("stepDone") : (isSubCur ? t("stepSubHint") : t("stepWaiting")),
          },
          {
            num: 3,
            title: t("sBudget"),
            done: isBudDone,
            cur: isBudCur,
            val: (isBudDone || isBudCur) && S.budget > 0 ? money(S.budget) : "",
            status: isBudDone ? t("stepDone") : (isBudCur ? `${t("stepBudgetHint")} (${money(S.budget)})` : t("stepWaiting")),
          },
          {
            num: 4,
            title: t("sWhen"),
            done: isWhenDone,
            cur: isWhenCur,
            val: isWhenDone ? t("w" + S.weeks) : "",
            status: isWhenDone ? t("stepDone") : (isWhenCur ? t("stepWhenHint") : t("stepWaiting")),
          },
          {
            num: 5,
            title: t("sPick"),
            done: false,
            cur: isPickCur,
            val: "",
            status: isPickCur ? t("stepDealHint") : t("stepWaiting"),
          },
        ];

        if (!deck) {
          b.innerHTML = `
            <div id="cvStepperDeck" style="display:flex; flex-direction:column; gap:12px;">
              <div class="planner-top-card">
                <div class="planner-top-row">
                  <div class="planner-top-title"><span class="live"></span> ${t("livePlanner")}</div>
                  <span class="pill mint" id="cvStepBadge" style="font-size:11px; padding:3px 8px; font-weight:800;">Step ${currentStepNum} / 5</span>
                </div>
                <div class="planner-prog-track">
                  <div class="planner-prog-fill" id="cvStepProgress" style="width:${progressPercent}%"></div>
                </div>
              </div>

              <div class="steps" id="cvStepsList">
                ${stepsData.map((st, i) => {
                  const stateCls = st.done ? "done" : (st.cur ? "cur" : "pending");
                  return `<div class="st ${stateCls}" id="cvSt_${i+1}">
                    <span class="mark">${st.done ? "" : (st.cur ? "" : `<i>${st.num}</i>`)}</span>
                    <div class="st-lab">
                      <b>${st.title}${st.val ? `<span class="st-val">${esc(st.val)}</span>` : ""}</b>
                      <small>${esc(st.status)}</small>
                    </div>
                  </div>`;
                }).join("")}
              </div>

              <div id="cvInteractiveDeck"></div>
              <div id="cvSavedPlansDeck"></div>
            </div>
          `;
          deck = b.querySelector("#cvStepperDeck");
        } else {
          // In-place updates to avoid any FOUC / DOM recreation!
          const badge = b.querySelector("#cvStepBadge");
          if (badge) badge.textContent = `Step ${currentStepNum} / 5`;
          const prog = b.querySelector("#cvStepProgress");
          if (prog) prog.style.width = `${progressPercent}%`;

          stepsData.forEach((st, i) => {
            const el = b.querySelector(`#cvSt_${i+1}`);
            if (el) {
              const stateCls = st.done ? "done" : (st.cur ? "cur" : "pending");
              if (!el.classList.contains(stateCls)) {
                el.className = `st ${stateCls}`;
              }
              const mark = el.querySelector(".mark");
              if (mark) {
                mark.innerHTML = st.done ? "" : (st.cur ? "" : `<i>${st.num}</i>`);
              }
              const labB = el.querySelector(".st-lab b");
              if (labB) {
                labB.innerHTML = `${st.title}${st.val ? `<span class="st-val">${esc(st.val)}</span>` : ""}`;
              }
              const labS = el.querySelector(".st-lab small");
              if (labS) {
                labS.textContent = st.status;
              }
            }
          });
        }

        // Update #cvInteractiveDeck based on active step
        const interDeck = b.querySelector("#cvInteractiveDeck");
        if (interDeck) {
          let interHtml = "";
          if (!S.cat) {
            // Step 1: Category Picker in the right panel!
            interHtml += `<div class="sec-t" style="margin-top:2px;">${t("categories")}</div><div class="plans">`;
            interHtml += PLANS.map((p, i) =>
              `<button class="popt" onclick="pickCat('${p.id}')">
                <span class="pi" style="background:${SOFT[i % SOFT.length]}">${p.emoji}</span>
                <span class="pt"><b>${planLabel(p)}</b><small>${esc(p.sub || p.desc)}</small></span>
                <span class="arr">›</span>
              </button>`
            ).join("");
            interHtml += `</div>`;
          } else if (S.step === "sub" && S.cat && S.cat.subs) {
            // Step 2: Subcategory Picker in the right panel!
            interHtml += `<div class="sec-t" style="margin-top:2px;">${t("chooseOption")}</div><div class="plans">`;
            interHtml += S.cat.subs.map((s, i) =>
              `<button class="popt" onclick="pickSub(${i})">
                <span class="pi" style="background:${SOFT[i % SOFT.length]}">${s.emoji || S.cat.emoji}</span>
                <span class="pt"><b>${subLabel(s)}</b><small>${t("flowSub")}</small></span>
                <span class="arr">›</span>
              </button>`
            ).join("");
            interHtml += `<button class="popt" onclick="pickSub(-1)">
              <span class="pi" style="background:#eef8ff">✨</span>
              <span class="pt"><b>${t("seeAll")}</b><small>${t("categories")}</small></span>
              <span class="arr">›</span>
            </button>`;
            interHtml += `</div>`;
          } else if (S.step === "budget") {
            // Step 3: Matching Partner Deals Preview & Confirm Budget action (No duplicate chips!)
            interHtml += `<div class="sec-t" style="margin-top:2px;">${t("matchingDeals")}</div><div class="plans">`;
            interHtml += activeDeals().map(([name, offer], i) => {
              const save = estimateSave(offer, S.budget);
              return `<div class="popt" style="cursor:default;">
                <span class="pi" style="background:${SOFT[i % SOFT.length]}">${(S.sub && S.sub.emoji) || S.cat.emoji}</span>
                <span class="pt">
                  <b>${esc(name)}</b>
                  <small style="color:#059669; font-weight:700;">✓ Save ${money(save)} · ${esc(offer)}</small>
                </span>
              </div>`;
            }).join("");
            interHtml += `</div>`;
            interHtml += `<div style="margin-top:8px;">
              <button class="btn primary full" onclick="setBudget()">${t("setBudget")} (${money(S.budget)})</button>
            </div>`;
          } else if (S.step === "when") {
            // Step 4: Interactive Timeline options
            interHtml += `<div class="sec-t" style="margin-top:2px;">${t("flowWhen")}</div><div class="plans">`;
            interHtml += [0, 4, 12, 26].map((w) =>
              `<button class="popt" onclick="pickWhen(${w})">
                <span class="pi" style="background:#eef8ff">🗓️</span>
                <span class="pt">
                  <b>${t("w" + w)}</b>
                  <small>${w === 0 ? "Immediate / This week" : `Within ${t("w" + w)}`}</small>
                </span>
                <span class="arr">›</span>
              </button>`
            ).join("");
            interHtml += `</div>`;
          } else if (S.step === "pick") {
            // Step 5: Interactive Deal options
            interHtml += `<div class="sec-t" style="margin-top:2px;">${t("flowDeal")}</div><div class="plans">`;
            interHtml += activeDeals().map(([name, offer], i) => {
              const save = estimateSave(offer, S.budget);
              return `<button class="popt" onclick="pickDeal(${i})">
                <span class="pi" style="background:${SOFT[i % SOFT.length]}">${(S.sub && S.sub.emoji) || S.cat.emoji}</span>
                <span class="pt">
                  <b>${esc(name)}</b>
                  <small style="color:#059669; font-weight:700;">✓ Save ${money(save)} · ${esc(offer)}</small>
                </span>
                <span class="arr">›</span>
              </button>`;
            }).join("");
            interHtml += `</div>`;
          }
          interDeck.innerHTML = interHtml;
        }

        // Update #cvSavedPlansDeck
        const savedDeck = b.querySelector("#cvSavedPlansDeck");
        if (savedDeck) {
          let savedHtml = "";
          if (MY_PLANS.length) {
            savedHtml += `<div class="sec-t" style="margin-top:6px;">${t("otherPlans")} (${MY_PLANS.length})<button class="chip" style="margin-left:auto" onclick="generatePlanPdf()">📄 ${t("cPdf")}</button></div><div>`;
            savedHtml += MY_PLANS.map((o) =>
              `<div class="op"><span class="oi">${o.emoji}</span><div class="ox"><b>${esc(o.category)} · ${esc(o.dealName)}</b><div class="ob"><i style="width:100%"></i></div><small style="color:var(--muted)">${money(o.cost)} · ${t("dealSave")} ${money(o.saveAmount)} · ${esc(o.needBy || "")}</small></div><span class="opc">✓</span></div>`
            ).join("");
            savedHtml += `</div>`;
          }
          savedDeck.innerHTML = savedHtml;
        }
      }

      function render() {
        const b = $("#cvBody");
        if (!b) return;

        if (S.current && S.step === "done") {
          renderFinalResult(b);
        } else {
          renderStepperDeck(b);
        }

        renderMini();
        updateGenBtn();
        renderPlanProgress();
      }
      function renderMini() {
        const m = $("#mini");
        $("#pc").textContent = num(MY_PLANS.length);
        const p = S.current || MY_PLANS[0];
        if (!p) {
          m.hidden = true;
          return;
        }
        m.hidden = false;
        m.innerHTML = `<span class="mi" style="background:${SOFT[0]}">${p.emoji}</span><div class="mx"><b>${esc(p.dealName)}</b>${money(p.cost)} · save ${money(p.saveAmount)}<div class="mb"><i style="width:100%"></i></div></div><span class="mp">✓</span>`;
      }

      function isMobile() {
        const app = $("#app");
        const w = app && app.getBoundingClientRect
          ? app.getBoundingClientRect().width
          : (window.innerWidth || 1200);
        return w <= 820 || (window.matchMedia && window.matchMedia("(max-width: 820px)").matches);
      }
      function toggleCanvas(o) {
        const c = $("#canvas");
        if (!c) return;
        c.classList.toggle("open", !!o);
        document.body.style.overflow = o && isMobile() ? "hidden" : "";
      }
      window.addEventListener("resize", () => {
        if (!isMobile()) {
          const c = $("#canvas");
          if (c) c.classList.remove("open");
          document.body.style.overflow = "";
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && isMobile()) toggleCanvas(false);
      });
      function flashCanvas() {
        const c = $("#canvas");
        c.classList.remove("flash");
        void c.offsetWidth;
        c.classList.add("flash");
      }
      function setLang(l) {
        S.lang = l;
        document.documentElement.lang = l;
        document.body.classList.toggle("lang-bn", l === "bn");
        $("#lEn").classList.toggle("on", l === "en");
        $("#lBn").classList.toggle("on", l === "bn");
        document
          .querySelectorAll("[data-i]")
          .forEach((e) => (e.innerHTML = t(e.dataset.i)));
        $("#inp").placeholder = t("ph");
        updateGenBtn();
        render();
      }
      try {
        start();
      } catch (err) {
        console.error(err);
        ensureWelcomeVisible();
      }
      window.addEventListener("DOMContentLoaded", () => {
        if (!$("#msgsIn [data-welcome='1']")) {
          try {
            start();
          } catch (err) {
            console.error(err);
          }
        }
      });


      Object.assign(window, {
        pickCat, pickSub, onBudget, setBudget, pickWhen, pickDeal, doView, doNew,
        headerNew, send, askChat, askFromChip, showPlanFlowNudge,
        renderPlanProgress, setLang, toggleCanvas, flashCanvas, generatePlanPdf,
      });
