import React, { useState, useEffect } from "react";
import { 
  Briefcase, 
  DollarSign, 
  Users, 
  Target, 
  BookOpen, 
  TrendingUp, 
  Sparkles, 
  Copy, 
  Check, 
  RotateCcw, 
  HelpCircle, 
  Send, 
  ChevronRight, 
  ArrowRight, 
  Search, 
  Building, 
  Layers, 
  Globe, 
  MapPin, 
  Bookmark, 
  ChevronDown, 
  CheckCircle2, 
  Calculator, 
  AlertCircle,
  ExternalLink,
  Smartphone,
  CreditCard,
  ShieldCheck,
  Flame,
  Award,
  Settings,
  Lock,
  Unlock,
  Key,
  Plus,
  Trash2,
  Mic,
  MicOff,
  Volume2,
  FolderDown,
  FileCheck,
  FileText,
  Menu,
  X,
  MessageSquare
} from "lucide-react";
import { jsPDF } from "jspdf";
import { SkillBlueprint, IncomeOpportunity, TargetClient, PricingTier, PortfolioTemplate, MarketingPlan } from "./types";
import { ResourceLibrary } from "./components/ResourceLibrary";

// Popular predefined skills to kickstart the search
const PRESET_SKILLS = [
  {
    name: "Video Editing",
    icon: "🎥",
    tagline: "Cut high-converting TikToks, Reels, and YouTube videos for global brands.",
    popularIn: "USD & Naira"
  },
  {
    name: "AI Prompt Engineering",
    icon: "⚡",
    tagline: "Build custom workflows and GPTs for businesses looking to automate tasks.",
    popularIn: "USD Focus"
  },
  {
    name: "Graphic Design & Branding",
    icon: "🎨",
    tagline: "Design brand systems, modern packaging, and pitch decks for startups.",
    popularIn: "Hybrid Income"
  },
  {
    name: "Programming & Web Dev",
    icon: "💻",
    tagline: "Write custom web apps, shop portals, and APIs using React or Node.",
    popularIn: "High USD Ticket"
  },
  {
    name: "Copywriting & Writing",
    icon: "✍️",
    tagline: "Draft high-converting sales letters, technical documentations, and email series.",
    popularIn: "USD Retainers"
  },
  {
    name: "Social Media Strategy",
    icon: "📈",
    tagline: "Grow organic audiences and handle distribution channels for businesses.",
    popularIn: "Local & Foreign"
  },
  {
    name: "UI/UX Product Design",
    icon: "📱",
    tagline: "Design intuitive layouts, user flows, and interactive mockups.",
    popularIn: "Global Remote"
  }
];

// Fun high-energy coach quotes shown during generation loading
const LOADING_PHRASES = [
  "Sharp-sharp! Coach Chiazor is drafting the masterplan...",
  "Oya, calculating realistic Naira and USD price benchmarks...",
  "Searching the market for clients with deep pockets...",
  "Packaging the exact scripts to make targets say 'Take my money!'...",
  "No dulling! Organizing portfolio briefs designed to impress international clients...",
  "Odg! Creating custom outreach plans for your specific hustle..."
];

const getPreloadedMockBlueprint = (): SkillBlueprint => {
  return {
    skill: "Programming & Web Dev",
    createdAt: new Date().toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric"
    }),
    coachPersona: "Listen, Nigerian businesses are bleeding money because of slow load-times and manual bookings. Instead of fighting for $5/hr on saturated foreign sites, solve ₦1,500,000 problems for domestic private schools, luxury realtors, and logistics companies in Lagos or Abuja. Earn Naira, buy USD, or contract to juniors. No dulling!",
    incomeOpportunities: [
      {
        title: "Interactive Client booking & ERP systems",
        description: "Build custom digital schedulers for high-end boutique hospitality, beauty salons, or private clinics in Lagos/Abuja.",
        earningPotential: "₦450,000 - ₦1,500,000 per project",
        marketDemand: "Extremely High",
        difficulty: "Intermediate",
        roeScore: "9.2/10",
        roeBreakdown: "Low sourcing effort on local premium subsegments, with extremely high template leverage."
      },
      {
        title: "Automated Tuition & Admission Portals",
        description: "Custom management portals for Elite Private Schools in Lekki/Maitama to cut manual parent admission paperwork.",
        earningPotential: "₦800,000 - ₦2,500,000 per install",
        marketDemand: "High",
        difficulty: "Advanced",
        roeScore: "8.5/10",
        roeBreakdown: "High security compliance required but commands massive high-ticket upfront fees."
      }
    ],
    clientsToTarget: [
      {
        category: "Luxury Abuja Real Estate Agencies",
        whyTarget: "Their property listings rely entirely on direct Instagram DMs, creating huge transaction drop-offs.",
        whereToFind: "Maitama, Wuse II, or Asokoro business registries, high-end property boards.",
        outreachAngle: "Pitch a lighting-fast property showcase dashboard with unified tour reservations so off-takers book directly."
      },
      {
        category: "High-End Spas & Aesthetics Clinics",
        whyTarget: "Instagram DM overloads leading to empty seats or double-booked calendars.",
        whereToFind: "Lekki Phase 1, Victoria Island business hubs, Instagram active ad listings.",
        outreachAngle: "Offer a VIP custom booking calendar with SMS confirmation reminders to reduce slot cancellations."
      }
    ],
    pricingSuggestions: [
      {
        tier: "Starter Landing Suite",
        localRate: "₦350,000 NGN",
        internationalRate: "$1,200 USD",
        deliverables: "High-speed 1-page marketing landing web app, contact form, local WhatsApp button encoder.",
        positioningTip: "Compare this flat fee against the yearly salary of a junior admin they would have to hire to answer messages manual."
      },
      {
        tier: "Enterprise Booking Hub",
        localRate: "₦1,200,000 NGN",
        internationalRate: "$3,500 USD",
        deliverables: "Custom multi-view portal, online booking calendars, automatic SMS invoices, client dashboards.",
        positioningTip: "Pitch this as a self-operating business machine that prints cash, not a website."
      }
    ],
    portfolioTemplates: [
      {
        title: "Apex Logistics Waybill Tracker Page",
        context: "Logistics player in Apapa losing 30% client trust to lost transit coordinates.",
        brief: "A lightweight web app where customers input waybill IDs and immediately see container transit timelines.",
        keyElements: ["Responsive transit timeline stepper", "Instantly copyable tracker share links", "Internal admin terminal to update statuses."]
      },
      {
        title: "Med-Direct Booking Calendar System",
        context: "High-turnover clinic in Lekki losing patient bookings to manual phone line congestion.",
        brief: "An online calendar grid with timezone-safe slot reservations and pre-consultation Intake form.",
        keyElements: ["Real-time visual booking slot grid", "Secure patient data entry fields", "Automatic WhatsApp and SMS reminder dispatch triggers."]
      }
    ],
    marketingPlans: [
      {
        channel: "Cold Audit Videos",
        strategy: "Record a 3-minute Loom of their current slow website, show exactly where the booking flow crashes, and present the fixed concept.",
        actionSteps: [
          "Find local spas or schools with broken contact buttons.",
          "Record screen outlining the speed benchmark using free tools.",
          "Dispatch via email/Instagram with a clean subject: 'We built a live fix for your client booking.'"
        ],
        outreachTemplate: "Hello Sir,\n\nI noticed high-value bookings on your platform fail because of slow mobile layouts. I coded a high-speed reservation prototype specifically for your clinic. You can preview it here: {link}\n\nCan we set up a 10-minute showcase call?"
      }
    ],
    roeAnalysis: {
      overallScore: "9.5",
      effortDrivers: ["High local receptivity", "Direct mobile access to Decision Makers over WhatsApp"],
      returnDrivers: ["Generous currency margins when subcontracting", "Naira business expenses paired with USD earnings"],
      automationPotential: "Highly templated layouts make delivery extremely quick.",
      scoreCard: {
        clientSourcingEffort: "High Leverage",
        onboardingComplexity: "Simple",
        deliveryLeverage: "Excellent Template Pool",
        revisionsOverhead: "Strict Milestone Scoping"
      }
    }
  };
};

export default function App() {
  // Input states
  const [inputSkill, setInputSkill] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("Intermediate");
  const [focusPriority, setFocusPriority] = useState<"Hybrid" | "Global" | "Local">("Hybrid");
  
  // App state
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingPhraseIndex, setLoadingPhraseIndex] = useState(0);
  const [blueprint, setBlueprint] = useState<SkillBlueprint | null>(() => {
    try {
      const stored = localStorage.getItem("skill_blueprints");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed[0];
        }
      }
    } catch {
      // ignore
    }
    return getPreloadedMockBlueprint();
  });
  const [errorMessage, setErrorMessage] = useState("");
  
  // Super Admin state - overrides all features lock and unlocks instantly
  const [isSuperAdmin, setIsSuperAdmin] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem("is_super_admin");
      return stored === null ? true : stored === "true";
    } catch {
      return true;
    }
  });

  const toggleSuperAdmin = () => {
    const nextVal = !isSuperAdmin;
    setIsSuperAdmin(nextVal);
    localStorage.setItem("is_super_admin", String(nextVal));
  };
  
  // UI Tabs & Interactive States
  const [activeTab, setActiveTab] = useState<"opportunities" | "clients" | "pricing" | "portfolio" | "outreach" | "premium" | "local_scaling" | "resources">("opportunities");
  const [showUSDGuide, setShowUSDGuide] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showResourceLibraryModal, setShowResourceLibraryModal] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Paystack & Monetization Live State Engine
  const [paystackPublicKey, setPaystackPublicKey] = useState(() => {
    return (import.meta as any).env?.VITE_PAYSTACK_PUBLIC_KEY || localStorage.getItem("paystack_public_key") || "";
  });
  const [paystackEmail, setPaystackEmail] = useState(() => {
    return localStorage.getItem("paystack_user_email") || "gstechcompany1111@gmail.com";
  });
  const [unlockedPackages, setUnlockedPackages] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem("unlocked_packages");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Client invoice builder state for Nigerian Freelancers
  const [invoiceClientName, setInvoiceClientName] = useState("Acme Global");
  const [invoiceServiceTitle, setInvoiceServiceTitle] = useState("NextJS Landing Page Development");
  const [invoiceAmountNGN, setInvoiceAmountNGN] = useState(350000); // ₦350,000 standard
  const [invoiceDescription, setInvoiceDescription] = useState("Includes responsive frontend, custom UI/UX branding guidelines, and Stripe/Paystack checkout integration.");
  const [isInvoiceCopied, setIsInvoiceCopied] = useState(false);

  // Sandbox Paystack Simulated Checkout States
  const [simulatedCheckoutPackage, setSimulatedCheckoutPackage] = useState<{ id: string; name: string; priceNGN: number; desc: string } | null>(null);
  const [paymentStep, setPaymentStep] = useState<"idle" | "method" | "card_input" | "bank_transfer" | "otp" | "processing" | "success" | "failed">("idle");
  const [chosenPayMethod, setChosenPayMethod] = useState<"card" | "bank">("card");
  const [simCardNumber, setSimCardNumber] = useState("5061 9912 3445 8810");
  const [simExpiry, setSimExpiry] = useState("09/29");
  const [simCvv, setSimCvv] = useState("011");
  const [simPin, setSimPin] = useState("4321");
  const [simOtp, setSimOtp] = useState("");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Pricing Calculator Interactive State
  const [targetNairaIncome, setTargetNairaIncome] = useState(500000); // ₦500,000/mo baseline
  
  // Custom Outreach Customizer Live States
  const [senderName, setSenderName] = useState("Ayo");
  const [customCompany, setCustomCompany] = useState("Afriland Ventures");
  const [customMetric, setCustomMetric] = useState("35% boost in user acquisition");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Portfolio tracking check-box state (local tracking)
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});

  // ==========================================
  // INTERACTIVE FREELANCE SUITE STATES
  // ==========================================
  
  // 1. Client Red-Flag Calculator States
  const [redFlagsSelected, setRedFlagsSelected] = useState<string[]>([]);
  const [redFlagResult, setRedFlagResult] = useState<{ score: number; level: string; color: string; feedback: string } | null>(null);

  // 2. Cold Lead Outreach Tracker States
  const [coldLeads, setColdLeads] = useState<any[]>(() => {
    try {
      const stored = localStorage.getItem("cold_leads");
      if (stored) return JSON.parse(stored);
    } catch {}
    return [
      {
        id: "lead-1",
        clientName: "Tunde (E-commerce brand)",
        company: "Zest Retail Nigeria",
        channel: "WhatsApp",
        status: "Client Replied",
        valueHook: "Found their mobile product checkout takes 9.5s to render on Glo connections.",
        notes: "Loves the audit, wants to discuss price next Saturday."
      },
      {
        id: "lead-2",
        clientName: "Marcus Thorne",
        company: "Apex Tech Venture Studio (US)",
        channel: "LinkedIn",
        status: "Dream 100",
        valueHook: "Spotted broken sign-up redirects in their active ad landing pages.",
        notes: "Need to shoot a short 45s Loom explaining the fix."
      },
      {
        id: "lead-3",
        clientName: "Sarah Benson",
        company: "Lagos Real Estate Hub",
        channel: "Email",
        status: "Pitch Sent",
        valueHook: "Drafted 3 high-converting social copy hooks because their last post was 4 months ago.",
        notes: "Sent on Thursday morning."
      }
    ];
  });
  const [newLeadName, setNewLeadName] = useState("");
  const [newLeadCompany, setNewLeadCompany] = useState("");
  const [newLeadChannel, setNewLeadChannel] = useState<string>("LinkedIn");
  const [newLeadHook, setNewLeadHook] = useState("");

  // 3. Value-Pricing Tier Calculator States
  const [estimatedHours, setEstimatedHours] = useState(25);
  const [hourlyRateEstimate, setHourlyRateEstimate] = useState(40);
  const [valueMetricsExpected, setValueMetricsExpected] = useState("saving 12 hours of manual entry per week or driving 15% more sign-ups");
  const [showValuePricingPitch, setShowValuePricingPitch] = useState(false);

  // 4. Dynamic Case Study Builder States
  const [csProjectTitle, setCsProjectTitle] = useState("");
  const [csClientNiche, setCsClientNiche] = useState("");
  const [csProblem, setCsProblem] = useState("");
  const [csApproach, setCsApproach] = useState("");
  const [csMetricsResult, setCsMetricsResult] = useState("");
  const [csFormattedText, setCsFormattedText] = useState("");
  const [csCopied, setCsCopied] = useState(false);

  // 5. Objection Handling Simulator States
  const [simObjectionIndex, setSimObjectionIndex] = useState(0);
  const [simObjectionFeedback, setSimObjectionFeedback] = useState<{ isCorrect: boolean; responseText: string } | null>(null);
  const [simObjectionScore, setSimObjectionScore] = useState(0);
  const [simObjectionCompleted, setSimObjectionCompleted] = useState(false);

  // History / Saved blue prints
  const [savedBlueprints, setSavedBlueprints] = useState<SkillBlueprint[]>(() => {
    try {
      const stored = localStorage.getItem("skill_blueprints");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {}
    return [getPreloadedMockBlueprint()];
  });

  // ==========================================
  // NIGERIA LOCAL SCALING SUITE STATES
  // ==========================================
  // 1. Active Local Leads Profiling
  const [localLeadsProfile, setLocalLeadsProfile] = useState<any[]>(() => {
    try {
      const stored = localStorage.getItem("local_leads_profile");
      if (stored) return JSON.parse(stored);
    } catch {}
    return [
      {
        id: "ll-1",
        companyName: "SureBet Logistics",
        location: "Ikeja, Lagos",
        niche: "Haulage & Logistics",
        representativeName: "Alhaji Kolawole",
        leakSpotted: "No real-time delivery status tracker page; dispatch tracking runs manually on WhatsApp, wasting 4 hours per order.",
        estVal: 650000,
        status: "Audit Sent",
        dateAdded: "2026-06-12"
      },
      {
        id: "ll-2",
        companyName: "Oakwood Heights Real Estate",
        location: "Maitama, Abuja",
        niche: "Luxury Real Estate",
        representativeName: "Barr. Chidi",
        leakSpotted: "Instagram ad campaigns lead to a broken generic carousal link rather than a high-speed video walkthrough collection page.",
        estVal: 1200000,
        status: "Cold Outreach",
        dateAdded: "2026-06-11"
      },
      {
        id: "ll-3",
        companyName: "The Lagos Wellness Spa & Lounge",
        location: "Lekki Phase 1, Lagos",
        niche: "High-end Spa/Salon",
        representativeName: "Mrs. Toyin",
        leakSpotted: "Booking appointments requires customers to call or wait hours for DM replies because there's no custom automated calendar scheduler.",
        estVal: 450000,
        status: "Deal Closed 🇳🇬💵",
        dateAdded: "2026-06-10"
      }
    ];
  });

  const [llCompanyName, setLlCompanyName] = useState("");
  const [llLocation, setLlLocation] = useState("Lekki, Lagos");
  const [llNiche, setLlNiche] = useState("Luxury Real Estate");
  const [llRepName, setLlRepName] = useState("");
  const [llLeak, setLlLeak] = useState("");
  const [llEstVal, setLlEstVal] = useState(350000);
  const [llStatus, setLlStatus] = useState("Cold Outreach");

  // 2. Naira Payment & WhatsApp Automation
  const [waClientName, setWaClientName] = useState("Mrs. Toyin");
  const [waClientPhone, setWaClientPhone] = useState("+234");
  const [waServiceName, setWaServiceName] = useState("Responsive Calendar Scheduler & Booking Page");
  const [waNairaPrice, setWaNairaPrice] = useState(450000);
  const [waPaymentPage, setWaPaymentPage] = useState("https://paystack.com/pay/wellness-scheduler");
  const [waMessageCopied, setWaMessageCopied] = useState(false);

  // 3. Agency Subcontracting Margins
  const [scClientUSD, setScClientUSD] = useState(1500);
  const [scExchangeRate, setScExchangeRate] = useState(1500); // ₦1,500/$1 baseline
  const [scContractorNaira, setScContractorNaira] = useState(450000);
  const [scRole, setScRole] = useState("Junior React Developer");
  const [scTemplate, setScTemplate] = useState("general_scope");

  // Chatbot states
  const [chatHistory, setChatHistory] = useState<{ role: "user" | "coach"; text: string }[]>([
    {
      role: "coach",
      text: "Sharp-sharp! Coach Chiazor is in the building. Input any professional skill above to generate your customized blueprint, then ask me anything you need right here. Let's build that international cashflow! 🇳🇬💵"
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isChatting, setIsChatting] = useState(false);
  const [chatError, setChatError] = useState("");

  // Speech Recognition / Voice Input States (Web Speech API)
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [speechStatus, setSpeechStatus] = useState<string>("");
  const [speechInterim, setSpeechInterim] = useState<string>("");
  const recognitionRef = React.useRef<any>(null);

  // Check if Web Speech API is supported & cleanup on unmount
  useEffect(() => {
    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognitionClass) {
      setSpeechSupported(false);
    }
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {}
      }
    };
  }, []);

  const toggleSpeechRecognition = () => {
    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognitionClass) {
      setSpeechSupported(false);
      setSpeechStatus("Web Speech API is not supported in this browser. Please use Google Chrome, Edge, or Safari.");
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (err) {
          console.warn("Stopping speech recognition error", err);
        }
      }
      setIsListening(false);
      setSpeechInterim("");
      setSpeechStatus("");
      return;
    }

    try {
      const recognition = new SpeechRecognitionClass();
      recognition.continuous = true;
      recognition.interimResults = true;
      // Nigerian English accent prioritization with fallback
      recognition.lang = "en-NG";

      recognition.onstart = () => {
        setIsListening(true);
        setSpeechStatus("Listening... Speak your coaching question clearly 🎙️");
        setSpeechInterim("");
      };

      recognition.onresult = (event: any) => {
        let currentInterim = "";
        let finalTranscript = "";

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + " ";
          } else {
            currentInterim += transcript;
          }
        }

        if (finalTranscript) {
          setChatInput((prev) => {
            const cleanPrev = prev.trim();
            return cleanPrev ? `${cleanPrev} ${finalTranscript.trim()}` : finalTranscript.trim();
          });
        }
        setSpeechInterim(currentInterim);
      };

      recognition.onerror = (event: any) => {
        console.warn("Speech recognition error:", event.error);
        if (event.error === "not-allowed" || event.error === "permission-denied") {
          setSpeechStatus("Microphone access denied. Please click the lock or camera/mic icon in your address bar to allow microphone access.");
        } else if (event.error === "no-speech") {
          setSpeechStatus("No speech detected. Please speak closer to your microphone.");
        } else if (event.error === "network") {
          setSpeechStatus("Voice network connection issue. You can still type your query.");
        } else {
          setSpeechStatus(`Voice notice: ${event.error}. You can still type directly.`);
        }
        setIsListening(false);
        setSpeechInterim("");
      };

      recognition.onend = () => {
        setIsListening(false);
        setSpeechInterim("");
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      console.error("Failed to start speech recognition:", err);
      setSpeechStatus("Could not access microphone. Please ensure microphone permissions are granted in browser settings.");
      setIsListening(false);
    }
  };

  const chatEndRef = React.useRef<HTMLDivElement>(null);

  // Auto scroll chat to bottom when messages update
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatHistory, isChatting]);

  // Load history from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("skill_blueprints");
      if (stored) {
        setSavedBlueprints(JSON.parse(stored));
      } else {
        localStorage.setItem("skill_blueprints", JSON.stringify([getPreloadedMockBlueprint()]));
      }
    } catch (e) {
      console.warn("Storage fetch failed", e);
    }
  }, []);

  // Set up loading quote interval
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isGenerating) {
      interval = setInterval(() => {
        setLoadingPhraseIndex((prev) => (prev + 1) % LOADING_PHRASES.length);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  // Handle generation action
  const generateBlueprint = async (skillToGenerate: string) => {
    const skillValue = skillToGenerate.trim();
    if (!skillValue) {
      setErrorMessage("Please enter or select a skill to begin.");
      return;
    }

    setErrorMessage("");
    setIsGenerating(true);
    setLoadingPhraseIndex(0);
    
    try {
      const response = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          skill: skillValue,
          experienceLevel,
          focusPriority
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to reach Coach Chiazor.");
      }

      const data = await response.json() as SkillBlueprint;
      data.createdAt = new Date().toLocaleDateString("en-NG", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
      
      setBlueprint(data);
      setChatHistory([
        {
          role: "coach",
          text: `Correct! I have crafted a massive blueprint for ${data.skill}. Ask me any questions on finding these clients, polishing your outreach pitch, or negotiating your high-value retainer deals. No dulling! 🇳🇬💎`
        }
      ]);
      setActiveTab("opportunities");
      
      // Save to saved list
      const updatedList = [data, ...savedBlueprints.filter(b => b.skill.toLowerCase() !== data.skill.toLowerCase())].slice(0, 10);
      setSavedBlueprints(updatedList);
      localStorage.setItem("skill_blueprints", JSON.stringify(updatedList));

    } catch (error: any) {
      setErrorMessage(error.message || "An unexpected network error occurred. Please cross-check your Server or API Keys.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Helper to trigger fully formatted PDF download using jspdf
  const downloadPDF = () => {
    if (!blueprint) return;
    try {
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });
      
      const pageHeight = doc.internal.pageSize.getHeight(); // ~297mm
      let y = 15;
      
      const checkAddPage = (neededHeight: number) => {
        if (y + neededHeight > pageHeight - 15) {
          doc.addPage();
          y = 15;
          
          doc.setFont("Helvetica", "italic");
          doc.setFontSize(8);
          doc.setTextColor(150, 150, 150);
          doc.text("GSTECH Skill-to-Income App - Coach Chiazor Playbook", 15, 8);
          doc.line(15, 9, 195, 9);
        }
      };

      const writeHeader = (title: string) => {
        checkAddPage(15);
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(12);
        doc.setTextColor(16, 185, 129); // emerald-500
        doc.text(title, 15, y);
        y += 6;
        doc.setLineWidth(0.3);
        doc.setDrawColor(16, 185, 129);
        doc.line(15, y, 195, y);
        y += 8;
      };

      const writeParagraph = (text: string, size = 10, isBold = false) => {
        doc.setFont("Helvetica", isBold ? "bold" : "normal");
        doc.setFontSize(size);
        doc.setTextColor(30, 41, 59); // dark text
        const splitText = doc.splitTextToSize(text, 180);
        const blockHeight = splitText.length * (size * 0.35 + 2);
        checkAddPage(blockHeight);
        for (const line of splitText) {
          doc.text(line, 15, y);
          y += (size * 0.35) + 2;
        }
        y += 2;
      };

      const writeBullet = (label: string, text: string) => {
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(9.5);
        doc.setTextColor(16, 185, 129);
        
        const bulletMarker = "• " + label + ": ";
        checkAddPage(6);
        doc.text(bulletMarker, 15, y);
        
        doc.setFont("Helvetica", "normal");
        doc.setFontSize(9.5);
        doc.setTextColor(30, 41, 59);
        
        const markerWidth = doc.getTextWidth(bulletMarker);
        const remainingText = text || "";
        
        if (markerWidth + doc.getTextWidth(remainingText) < 175) {
          doc.text(remainingText, 15 + markerWidth, y);
          y += 6;
        } else {
          y += 5;
          const splitText = doc.splitTextToSize(remainingText, 170);
          const blockHeight = splitText.length * 5;
          checkAddPage(blockHeight);
          for (const line of splitText) {
            doc.text(line, 20, y);
            y += 5;
          }
        }
        y += 1;
      };

      // Top title structure
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(16);
      doc.setTextColor(4, 120, 87); // Deep emerald green
      doc.text("GSTECH SKILL-TO-INCOME MONETIZATION BLUEPRINT", 15, y);
      y += 6;
      
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      doc.text(`Target Skill: ${blueprint.skill} (${experienceLevel} level)`, 15, y);
      doc.text(`Empowered by Coach Chiazor - ${blueprint.createdAt || "2026"}`, 128, y);
      y += 4;
      doc.setLineWidth(0.8);
      doc.setDrawColor(4, 120, 87);
      doc.line(15, y, 195, y);
      y += 10;
      
      // Portrait Persona Quote
      doc.setFont("Helvetica", "italic");
      doc.setFontSize(10);
      doc.setTextColor(71, 85, 105);
      const splitPersona = doc.splitTextToSize(`"${blueprint.coachPersona}"`, 175);
      checkAddPage(splitPersona.length * 5 + 6);
      doc.text(splitPersona, 15, y);
      y += (splitPersona.length * 5) + 8;

      // 1. Opportunities
      writeHeader("1. MONETIZATION PATHS (LOCAL NAIRA & GLOBAL USD)");
      for (const op of blueprint.incomeOpportunities) {
        writeParagraph(op.title, 10.5, true);
        writeParagraph(op.description, 9.5, false);
        writeBullet("Earning Potential", op.earningPotential);
        writeBullet("Market Demand", op.marketDemand);
        writeBullet("Hustle Difficulty", op.difficulty);
        if (op.roeScore) {
          writeBullet("Return on Effort Index", op.roeScore);
        }
        if (op.roeBreakdown) {
          writeBullet("ROE Micro Analysis", op.roeBreakdown);
        }
        y += 2;
      }

      // ROE Masterplan section in PDF
      if (blueprint.roeAnalysis) {
        writeHeader("SPECIAL INTERMEDIATE: RETURN ON EFFORT (ROE) SYSTEM");
        writeParagraph(`Strategic Overall ROE Score: ${blueprint.roeAnalysis.overallScore}`, 11, true);
        
        writeParagraph("Effort & Complexity Micro-Ratings:", 10, true);
        writeBullet("Client Sourcing Complexity", blueprint.roeAnalysis.scoreCard.clientSourcingEffort);
        writeBullet("Client Onboarding Complexity", blueprint.roeAnalysis.scoreCard.onboardingComplexity);
        writeBullet("Delivery Templatability / Leverage", blueprint.roeAnalysis.scoreCard.deliveryLeverage);
        writeBullet("Client Revision & Rework Overhead", blueprint.roeAnalysis.scoreCard.revisionsOverhead);
        
        writeParagraph("Core Energy Drainers (Effort Drivers):", 10, true);
        for (const driver of blueprint.roeAnalysis.effortDrivers) {
          writeParagraph(`• ${driver}`, 9.5, false);
        }
        
        writeParagraph("Revenue Boosters & Dollar Accelerators (Return Drivers):", 10, true);
        for (const booster of blueprint.roeAnalysis.returnDrivers) {
          writeParagraph(`• ${booster}`, 9.5, false);
        }
        
        writeParagraph("Coach Chiazor's AI & Automation Roadmap Plan:", 10, true);
        writeParagraph(blueprint.roeAnalysis.automationPotential, 9.5, false);
        y += 2;
      }

      // 2. Target Clients
      writeHeader("2. SPECIFIC IDEAL CLIENTS & TARGET DEPARTMENTS");
      for (const client of blueprint.clientsToTarget) {
        writeParagraph(client.category, 10.5, true);
        writeParagraph(`Pain point: ${client.whyTarget}`, 9.5, false);
        writeBullet("Where to find them", client.whereToFind);
        writeBullet("Outreach hook angle", client.outreachAngle);
        y += 2;
      }

      // 3. Pricing Matrix
      writeHeader("3. RATE BENCHMARKS & SERVICES PACKAGES");
      for (const p of blueprint.pricingSuggestions) {
        writeParagraph(p.tier, 10.5, true);
        writeBullet("Suggested Local Naira Rate", p.localRate);
        writeBullet("Suggested Global USD Rate", p.internationalRate);
        writeBullet("Deliverables Included", p.deliverables);
        writeBullet("Up-sell Strategy Tip", p.positioningTip);
        y += 2;
      }

      // 4. Portfolio Templates
      writeHeader("4. CONCRETE CASE STUDIES & PORTFOLIO TEMPLATES");
      for (const p of blueprint.portfolioTemplates) {
        writeParagraph(p.title, 10.5, true);
        writeParagraph(`Mock client scenario: ${p.context}`, 9.5, false);
        writeParagraph(`Instructions step-by-step: ${p.brief}`, 9.5, false);
        writeBullet("Required Tech Skills display", p.keyElements.join(", "));
        y += 2;
      }

      // 5. Marketing Outreach
      writeHeader("5. HIGH-CONVERTING COLD OUTREACH scripts");
      for (const plan of blueprint.marketingPlans) {
        writeParagraph(`${plan.channel} Channel Play`, 10.5, true);
        writeParagraph(plan.strategy, 9.5, false);
        
        const filledPitch = plan.outreachTemplate
          .replace(/\[Your Name\]/gi, senderName)
          .replace(/\[Client Name\]/gi, customCompany)
          .replace(/\[Specific Metric\]/gi, customMetric)
          .replace(/\[Business Name\]/gi, customCompany)
          .replace(/\[Subject\]/gi, `${blueprint.skill} Proposal`);
        
        writeParagraph("Pre-compiled Outreach Script Template:", 9, true);
        writeParagraph(filledPitch, 8.5, false);
        
        writeBullet("Immediate Weekly To-Dos", plan.actionSteps.join(" | "));
        y += 4;
      }

      const safeName = blueprint.skill.toLowerCase().replace(/[^a-z0-9]+/g, "_");
      doc.save(`${safeName}_income_masterplan.pdf`);
    } catch (err) {
      console.error("PDF generation failure", err);
    }
  };

  // ==========================================
  // INTERACTIVE FREELANCE SUITE LOGIC & DATA
  // ==========================================

  const RED_FLAG_ITEMS = [
    { id: "free-sample", label: "Asks for a free custom full sample before starting.", weight: 30, tag: "⚠️ High Risk" },
    { id: "no-contract", label: "Hesitates or refuses to sign a clean, basic service contract.", weight: 20, tag: "⚠️ Moderate Risk" },
    { id: "vague-brief", label: "Extremely vague requirements ('just build another Amazon, what is your rate?').", weight: 15, tag: "⚠️ Slow down" },
    { id: "off-platform", label: "Insists on taking communication to private channels before establishing trust.", weight: 15, tag: "⚠️ Suspicious" },
    { id: "no-retainer", label: "Flatly refuses to pay any upfront retainer deposit first (expects 100% after production).", weight: 25, tag: "⚠️ Extreme Red Flag" },
    { id: "unlimited-revisions", label: "Expects unlimited rounds of revisions with no clear scope cap.", weight: 15, tag: "⚠️ Painful Client" },
    { id: "just-10-mins", label: "Says: 'This is super simple, should only take you 10 minutes to do!'", weight: 10, tag: "⚠️ Cheap Mentality" },
    { id: "exposure-pay", label: "Promises pay in 'exposure', 'future venture equity', or 'massive opportunities'.", weight: 25, tag: "⚠️ No Carbon Cash" },
    { id: "trashes-past", label: "Aggressively slurs and blames all previous freelancers they worked with.", weight: 20, tag: "⚠️ Toxic Culture" }
  ];

  const handleToggleRedFlag = (id: string) => {
    let newFlags;
    if (redFlagsSelected.includes(id)) {
      newFlags = redFlagsSelected.filter(f => f !== id);
    } else {
      newFlags = [...redFlagsSelected, id];
    }
    setRedFlagsSelected(newFlags);

    if (newFlags.length === 0) {
      setRedFlagResult(null);
      return;
    }

    let calculatedScore = 0;
    newFlags.forEach(fId => {
      const item = RED_FLAG_ITEMS.find(item => item.id === fId);
      if (item) calculatedScore += item.weight;
    });

    let level = "🟢 PERFECTLY SAFE";
    let color = "text-emerald-400 bg-emerald-500/10 border-emerald-500/30";
    let feedback = "No significant alarm bells detected. This client respects professional standards. Secure your retainer deposit and start working immediately!";

    if (calculatedScore >= 12 && calculatedScore < 30) {
      level = "🟡 CAUTION REQUIRED (MODERATE RISK)";
      color = "text-yellow-400 bg-yellow-500/10 border-yellow-500/30";
      feedback = "A few minor alarm bells. Ensure you get written confirmation of deliverables and 30-50% upfront payment before writing code. Avoid scope creep!";
    } else if (calculatedScore >= 30 && calculatedScore < 50) {
      level = "🟠 HIGH RISK WARNING";
      color = "text-amber-500 bg-amber-500/10 border-amber-500/30";
      feedback = "Multiple serious indicators of a difficult relationship. This client may waste your time, drag out feedback cycles, or refuse final payment. Request a solid 50% non-refundable deposit first!";
    } else if (calculatedScore >= 50) {
      level = "🔴 RUN FOR THE HILLS! (DANGEROUS CLIENT)";
      color = "text-red-500 bg-red-500/10 border-red-500/30";
      feedback = "Maximum Red Flags! Coach Chiazor says: 'Wahala, write-off! This client is looking for a free slave or has zero budget but maximum entitlement. Politely turn down the project and look for better clients.'";
    }

    setRedFlagResult({
      score: Math.min(100, calculatedScore),
      level,
      color,
      feedback
    });
  };

  const handleResetRedFlags = () => {
    setRedFlagsSelected([]);
    setRedFlagResult(null);
  };

  const handleSaveLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadName.trim() || !newLeadCompany.trim()) return;
    const newLead = {
      id: "lead-" + Date.now(),
      clientName: newLeadName,
      company: newLeadCompany,
      channel: newLeadChannel,
      status: "Dream 100",
      valueHook: newLeadHook || "Needs specific audit tailored to their current business leak.",
      notes: ""
    };
    const updated = [...coldLeads, newLead];
    setColdLeads(updated);
    localStorage.setItem("cold_leads", JSON.stringify(updated));
    setNewLeadName("");
    setNewLeadCompany("");
    setNewLeadHook("");
  };

  const handleDeleteLead = (id: string) => {
    const updated = coldLeads.filter((l: any) => l.id !== id);
    setColdLeads(updated);
    localStorage.setItem("cold_leads", JSON.stringify(updated));
  };

  const handleUpdateLeadStatus = (id: string, status: string) => {
    const updated = coldLeads.map((l: any) => l.id === id ? { ...l, status } : l);
    setColdLeads(updated);
    localStorage.setItem("cold_leads", JSON.stringify(updated));
  };

  const handleSaveLocalLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!llCompanyName.trim() || !llRepName.trim()) return;
    const newLocalLead = {
      id: "ll-" + Date.now(),
      companyName: llCompanyName,
      location: llLocation,
      niche: llNiche,
      representativeName: llRepName,
      leakSpotted: llLeak || "Awaiting structural assessment of website Speed, copy effectiveness, or booking engine limits.",
      estVal: llEstVal,
      status: llStatus,
      dateAdded: new Date().toISOString().split("T")[0]
    };
    const updated = [...localLeadsProfile, newLocalLead];
    setLocalLeadsProfile(updated);
    localStorage.setItem("local_leads_profile", JSON.stringify(updated));
    setLlCompanyName("");
    setLlRepName("");
    setLlLeak("");
    setLlEstVal(350000);
  };

  const handleDeleteLocalLead = (id: string) => {
    const updated = localLeadsProfile.filter((l: any) => l.id !== id);
    setLocalLeadsProfile(updated);
    localStorage.setItem("local_leads_profile", JSON.stringify(updated));
  };

  const handleUpdateLocalLeadStatus = (id: string, status: string) => {
    const updated = localLeadsProfile.map((l: any) => l.id === id ? { ...l, status } : l);
    setLocalLeadsProfile(updated);
    localStorage.setItem("local_leads_profile", JSON.stringify(updated));
  };

  const handleCompileCaseStudy = () => {
    if (!csProjectTitle.trim() || !csClientNiche.trim()) return;
    const compiled = `### 📁 CASE STUDY: ${csProjectTitle.toUpperCase()}
**Client Niche:** ${csClientNiche}
**Positioning Category:** Premium Consultation Case Study

---

#### 🚨 1. THE PROBLEM (The Pain/Leak Found)
${csProblem || "The client was suffering from slow sales conversion, high-bounce rates, or manual administrative delay that cost them massive revenues every single week."}

#### ⚡ 2. THE PREMIUM APPROACH (What I Optimized)
${csApproach || "I audited their user acquisition funnel and replaced their sluggish interface with a highly-converting, clean responsive flow customized for their main traffic channels."}

#### 💹 3. THE HIGH-YIELD RESULT (The Real business Value)
${csMetricsResult || "Successfully delivered an outstanding result. Formulated a 30% reduction in user dropoff and increased customer inquiry volume by 2.2x."}

---
*Generated via Coach Chiazor's Proof Builder Engine — Ready to send as a value audit link! 🚀*`;
    setCsFormattedText(compiled);
  };

  const OBJECTION_QUESTIONS = [
    {
      objection: "Your pricing is way too expensive. We have someone on Fiverr who offered to do it for 10% of that.",
      options: [
        {
          text: "Please sir, I am a very hard worker. I can lower my rate by 50% to match them if you promise to give me 5-star reviews on the platform.",
          feedback: "❌ Beggarly Position! Coach Chiazor says: 'Comodo! If you drop your pants like this immediately, you prove you were trying to cheat them first. Fiverr low-ballers usually deliver half-baked work that drains clients. Stand your ground!'",
          isCorrect: false
        },
        {
          text: "If you want cheap trash, go to Fiverr. My work is premium and I don't negotiate my skill with peasants.",
          feedback: "❌ Too Arrogant! Coach Chiazor says: 'Easy! No need to find trouble. You don't insult clients. You want to remain professional, polite, and completely in control of the value equation.'",
          isCorrect: false
        },
        {
          text: "I completely understand. If you only need general assistance, those micro-gig platforms are excellent. However, my rate is based on solving your revenue bottleneck specifically—by building a design system that keeps users from bouncing. If a 10% cheaper designer loses you even 3 clients next month, you've actually spent double. Shall we focus on the ROI instead?",
          feedback: "🟢 PREMIUM Approved! Coach Chiazor says: 'Excellent positioning. You redirected the conversion from \"cost\" to \"value/waste\". This is how premium consultants talk. High-five!'",
          isCorrect: true
        }
      ]
    },
    {
      objection: "Can you do a quick free custom mockup of our app/website first so we see if you are good?",
      options: [
        {
          text: "Sure! Give me 24 hours. I will build a custom landing page draft for you and send the link so you can check. Please hire me after!",
          feedback: "❌ Free Spec Work Trap! Coach Chiazor says: 'Never do custom speculative work for free. They will take your mockup, hand it to a ₦10k Fiverr gig worker, and dump you. Your existing portfolio is your proof of depth!'",
          isCorrect: false
        },
        {
          text: "While I don't design custom drafts for free, I'd be happy to show you a video walkthrough of my previous live case studies that match your exact niche. Alternatively, we can start with a paid $150 'Discovery/Prototype sprint' to align first before committing to the full package. How does that sound?",
          feedback: "🟢 PREMIUM Approved! Coach Chiazor says: 'You held your ground beautifully and redirected free spec work into either a paid discovery phase or visual portfolio validation. Boss move!'",
          isCorrect: true
        },
        {
          text: "No way! That is slave labor. Read my portfolio, and if you don't like it, find someone else.",
          feedback: "❌ Avoid hostile standoffs. Even when refusing free labor, always suggest an elegant professional next step (like a mini paid trial or case study review) to keep the doors open.",
          isCorrect: false
        }
      ]
    },
    {
      objection: "Can you complete the entire project first? We will pay you 100% immediately after it goes live.",
      options: [
        {
          text: "Okay, since you are a reputable business, I will trust you. Let me get to work and I will notify you when everything is on production.",
          feedback: "❌ Safe Delivery Scam! Coach Chiazor says: 'Oga, this is a dangerous gamble! Once the code is live, you have lost all your leverage. They can disappear, ghost your calls, or suddenly complain to avoid paying!'",
          isCorrect: false
        },
        {
          text: "I cannot do that under any circumstances. I only work with 100% upfront payment because I don't trust local companies.",
          feedback: "❌ Too defensive and generalizing. While you shouldn't work with zero upfront, branding a whole category as untrustworthy ruins your chances.",
          isCorrect: false
        },
        {
          text: "To maintain the highest quality and cover research overhead, my standard terms require a 50% upfront retainer to secure the slot, with the balance paid at approved milestone signoffs before going live. I provide a secure contract with weekly progress audits so you are 100% protected. Shall we align on the contract terms tomorrow?",
          feedback: "🟢 PREMIUM Approved! Coach Chiazor says: 'Spot on! Professional, objective, and transfers confidence with contracts and milestone audits. Never write code without a deposit first!'",
          isCorrect: true
        }
      ]
    },
    {
      objection: "We don't have a budget right now, but we can give you 2% future equity in our startup.",
      options: [
        {
          text: "Wow! 2% of a startup is a dream come true! I will work for free for 3 months to make this startup successful so I can become a co-founder.",
          feedback: "❌ Equity Trap! Coach Chiazor says: 'Equity doesn't pay for MTN data subscription! 95% of early startups fail, making 2% of nothing exactly ₦0. Never swap guaranteed services for pre-revenue paper.'",
          isCorrect: false
        },
        {
          text: "I am happy to discuss equity options, but my services are cash-only right now. Why not hire me on a small retainer to optimize your initial landing page, use that traffic to raise your angel round, and then we discuss equity roles later?",
          feedback: "🟢 PREMIUM Approved! Coach Chiazor says: 'Excellent balance! You validated their vision but kept your operational fee in cash, shifting them into a bite-sized funnel. This is premium consulting at its finest.'",
          isCorrect: true
        },
        {
          text: "Future equity is a scam. Startups always fail. Come back when you have real cash.",
          feedback: "❌ Super cynical! Even if you know the failure rate, staying polite and supportive is how you leave relationships open for when they do get funded.",
          isCorrect: false
        }
      ]
    },
    {
      objection: "Our previous agency ran away with our initial deposit. We can only pay 5% upfront deposit now.",
      options: [
        {
          text: "Ah! Sorry about that. Okay, I will agree to 5% upfront deposit so you feel completely safe with me.",
          feedback: "❌ Double Victim trap! Coach Chiazor says: 'You are letting them punish you for another person's mistake. A 5% deposit doesn't cover your initial focus. You are a business, not a charity.'",
          isCorrect: false
        },
        {
          text: "I'm genuinely sorry to hear that happened—it's a terrible way to do business. To ensure full security and absolute transparency, we can establish a escrow milestone arrangement (like standard Upwork payment or certified bank contracts) or segment the work into weekly sprint pre-payments of 20% each. This way, you only pay for verified weekly progress and are never exposed. Let's start with Week 1 prep?",
          feedback: "🟢 PREMIUM Approved! Coach Chiazor says: 'Incredible conversion! You solved their trust issues completely with weekly segmented sprints or escrow without compromising your upfront payment safety. That is supreme ingenuity.'",
          isCorrect: true
        },
        {
          text: "That is your problem. My company policy is 50% upfront. If you are afraid, look for someone else.",
          feedback: "❌ Completely lacks empathy. Acknowledge their trauma first, then offer a structured safe alternative like weekly sprints to protect both parties.",
          isCorrect: false
        }
      ]
    }
  ];

  const handleSelectSimOption = (option: any) => {
    if (option.isCorrect) {
      setSimObjectionScore(prev => prev + 20);
    }
    setSimObjectionFeedback({
      isCorrect: option.isCorrect,
      responseText: option.feedback
    });
  };

  const handleNextSimObjection = () => {
    setSimObjectionFeedback(null);
    if (simObjectionIndex < OBJECTION_QUESTIONS.length - 1) {
      setSimObjectionIndex(prev => prev + 1);
    } else {
      setSimObjectionCompleted(true);
    }
  };

  const handleResetSim = () => {
    setSimObjectionIndex(0);
    setSimObjectionScore(0);
    setSimObjectionFeedback(null);
    setSimObjectionCompleted(false);
  };

  // Helper to send questions to Coach Chiazor API
  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = chatInput.trim();
    if (!query) return;

    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
      setIsListening(false);
      setSpeechInterim("");
      setSpeechStatus("");
    }

    const userMsg = { role: "user" as const, text: query };
    const historicalMessages = [...chatHistory, userMsg];
    setChatHistory(historicalMessages);
    setChatInput("");
    setIsChatting(true);
    setChatError("");

    try {
      const response = await fetch("/api/coach/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skill: blueprint?.skill || inputSkill || "General Skill",
          blueprint: blueprint,
          question: query,
          chatHistory: chatHistory.map(msg => ({
            role: msg.role === "user" ? "user" : "model",
            text: msg.text
          }))
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to talk to Coach Chiazor.");
      }

      const data = await response.json();
      setChatHistory(prev => [...prev, { role: "coach" as const, text: data.response }]);
    } catch (err: any) {
      console.error("Chat error:", err);
      setChatError(err.message || "An unexpected error occurred while communicating. Please check model capacity.");
    } finally {
      setIsChatting(false);
    }
  };

  // Helper to copy text of template with custom variables injected
  const copyTemplate = (textTemplate: string, index: number) => {
    let filled = textTemplate
      .replace(/\[Your Name\]/gi, senderName)
      .replace(/\[Client Name\]/gi, customCompany)
      .replace(/\[Specific Metric\]/gi, customMetric)
      .replace(/\[Business Name\]/gi, customCompany)
      .replace(/\[Subject\]/gi, `${inputSkill || blueprint?.skill || "Freelance Service"} Proposal`);

    navigator.clipboard.writeText(filled);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 3000);
  };

  const toggleTask = (taskTitle: string) => {
    setCompletedTasks(prev => ({
      ...prev,
      [taskTitle]: !prev[taskTitle]
    }));
  };

  const loadPaystackScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if ((window as any).PaystackPop) {
        resolve(true);
        return;
      }
      const existingScript = document.getElementById("paystack-inline-js");
      if (existingScript) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.id = "paystack-inline-js";
      script.src = "https://js.paystack.co/v1/inline.js";
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const triggerPaystackCheckout = async (pkgId: string, pkgName: string, amountNGN: number, desc: string) => {
    const rawKey = paystackPublicKey.trim();
    if (!rawKey || !rawKey.startsWith("pk_")) {
      // Key is placeholder or missing, trigger beautiful simulated workspace sandboxing immediately!
      setSimulatedCheckoutPackage({ id: pkgId, name: pkgName, priceNGN: amountNGN, desc });
      setPaymentStep("method");
      return;
    }

    setIsProcessingPayment(true);
    try {
      const loaded = await loadPaystackScript();
      if (!loaded) {
        // Fallback to simulation if internet connection limits CDN access in the Dev block
        setSimulatedCheckoutPackage({ id: pkgId, name: pkgName, priceNGN: amountNGN, desc });
        setPaymentStep("method");
        setIsProcessingPayment(false);
        return;
      }

      const handler = (window as any).PaystackPop.setup({
        key: rawKey,
        email: paystackEmail.trim() || 'gstechcompany1111@gmail.com',
        amount: amountNGN * 100, // converted to Kobo
        currency: "NGN",
        ref: "gst_pay_" + Date.now() + "_" + Math.floor(Math.random() * 1000000),
        callback: (response: any) => {
          setIsProcessingPayment(false);
          const updated = [...unlockedPackages.filter(p => p !== pkgId), pkgId];
          setUnlockedPackages(updated);
          localStorage.setItem("unlocked_packages", JSON.stringify(updated));
        },
        onClose: () => {
          setIsProcessingPayment(false);
        }
      });
      handler.openIframe();
    } catch (e) {
      console.error(e);
      setIsProcessingPayment(false);
      // Fallback sandbox
      setSimulatedCheckoutPackage({ id: pkgId, name: pkgName, priceNGN: amountNGN, desc });
      setPaymentStep("method");
    }
  };

  const handleSimulatedPaymentSuccess = () => {
    if (!simulatedCheckoutPackage) return;
    setPaymentStep("processing");
    setTimeout(() => {
      setPaymentStep("success");
      setTimeout(() => {
        const pkgId = simulatedCheckoutPackage.id;
        const updated = [...unlockedPackages.filter(p => p !== pkgId), pkgId];
        setUnlockedPackages(updated);
        localStorage.setItem("unlocked_packages", JSON.stringify(updated));
        setPaymentStep("idle");
        setSimulatedCheckoutPackage(null);
      }, 150);
    }, 150);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-600 selection:text-white">
      {/* Top Professional Header */}
      <header className="border-b border-slate-900 bg-slate-950/90 backdrop-blur-md sticky top-0 z-40 pt-safe">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            {/* Rotating NEON G Circle Logo */}
            <div className="relative w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center shrink-0">
              {/* Outer rotating dashed ring */}
              <div className="absolute inset-0 border-2 border-dashed border-emerald-400 rounded-full animate-spin [animation-duration:8s]" />
              {/* Inner rotating dotted ring */}
              <div className="absolute inset-1.5 border border-amber-300/40 border-dotted rounded-full animate-spin [animation-duration:12s] [animation-direction:reverse]" />
              
              {/* Glow filter behind G */}
              <div className="absolute w-6 h-6 bg-emerald-500/15 blur-[4px] rounded-full" />
              
              {/* Stationary Capital NEON G in the center */}
              <span className="relative font-display font-black text-base sm:text-xl text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.9)] select-none">
                G
              </span>
            </div>
            <div className="min-w-0">
              <span className="block font-display font-black text-base sm:text-xl lg:text-2xl tracking-normal bg-gradient-to-r from-emerald-400 via-emerald-200 to-amber-300 bg-clip-text text-transparent truncate">
                GSTECH Skill-To-Income
              </span>
              <p className="hidden sm:block text-[10px] text-emerald-400 font-mono font-bold tracking-widest uppercase truncate">
                COACH CHIAZOR MONETIZATION ENGINE 🇳🇬
              </p>
            </div>
          </div>

          {/* Desktop Action Controls */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              onClick={toggleSuperAdmin}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-black font-display tracking-wide uppercase cursor-pointer transition-all border whitespace-nowrap shrink-0 ${
                isSuperAdmin 
                  ? "border-amber-400/50 bg-amber-400/15 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.2)]" 
                  : "border-slate-800 bg-slate-950/60 text-slate-500 hover:text-slate-300"
              }`}
              id="btn-super-admin-toggle"
              title="Toggle Super Admin status to instantly bypass and unlock all feature paywalls"
            >
              <span className="text-sm">👑</span>
              <span>{isSuperAdmin ? "Admin: Active" : "Admin: Off"}</span>
            </button>
            <button
              onClick={() => setShowSettingsModal(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 transition-all font-display tracking-wide uppercase cursor-pointer whitespace-nowrap shrink-0"
              id="btn-monetize-paystack"
            >
              <Settings className="w-3.5 h-3.5 text-emerald-400" />
              <span>Monetize</span>
            </button>
            <button
              onClick={() => {
                if (blueprint) {
                  setActiveTab("resources");
                  const el = document.getElementById("tab-btn-resources");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
                } else {
                  setShowResourceLibraryModal(true);
                }
              }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold border border-sky-500/30 bg-sky-500/10 text-sky-300 hover:bg-sky-500/20 transition-all font-display tracking-wide uppercase cursor-pointer whitespace-nowrap shrink-0"
              id="btn-header-resource-library"
              title="Access downloadable checklists, contract templates, and standard operating procedures"
            >
              <FolderDown className="w-3.5 h-3.5 text-sky-400" />
              <span>Resource Library</span>
            </button>
            <button
              onClick={() => setShowUSDGuide(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold border border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 transition-all font-display tracking-wide uppercase cursor-pointer whitespace-nowrap shrink-0"
              id="btn-usd-guide"
            >
              <CreditCard className="w-3.5 h-3.5 text-amber-400" />
              <span>USD Guide</span>
            </button>
          </div>

          {/* Mobile Hamburger Trigger */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <button
              onClick={() => setShowMobileMenu((prev) => !prev)}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-200 hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
              aria-label={showMobileMenu ? "Close menu" : "Open menu"}
              aria-expanded={showMobileMenu}
              id="btn-mobile-menu-toggle"
            >
              {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Collapsible Mobile Navigation Drawer */}
        {showMobileMenu && (
          <div className="lg:hidden border-t border-slate-900 bg-slate-950/98 backdrop-blur-xl px-4 py-4 space-y-2.5 shadow-2xl animate-fade-in" id="mobile-nav-drawer">
            <button
              onClick={() => {
                toggleSuperAdmin();
                setShowMobileMenu(false);
              }}
              className={`w-full min-h-[48px] flex items-center justify-between px-4 py-3 rounded-xl text-xs font-black font-display tracking-wide uppercase cursor-pointer transition-all border ${
                isSuperAdmin 
                  ? "border-amber-400/50 bg-amber-400/15 text-amber-300" 
                  : "border-slate-800 bg-slate-900/70 text-slate-300"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className="text-base">👑</span>
                <span>Super Admin Mode</span>
              </span>
              <span className="font-mono text-[11px]">{isSuperAdmin ? "ACTIVE" : "OFF"}</span>
            </button>

            <button
              onClick={() => {
                setShowSettingsModal(true);
                setShowMobileMenu(false);
              }}
              className="w-full min-h-[48px] flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 cursor-pointer"
            >
              <Settings className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Admin Paystack & Monetize</span>
            </button>

            <button
              onClick={() => {
                setShowMobileMenu(false);
                if (blueprint) {
                  setActiveTab("resources");
                  const el = document.getElementById("tab-btn-resources");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
                } else {
                  setShowResourceLibraryModal(true);
                }
              }}
              className="w-full min-h-[48px] flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold border border-sky-500/30 bg-sky-500/10 text-sky-300 cursor-pointer"
            >
              <FolderDown className="w-4 h-4 text-sky-400 shrink-0" />
              <span>Resource Library & Contracts</span>
            </button>

            <button
              onClick={() => {
                setShowUSDGuide(true);
                setShowMobileMenu(false);
              }}
              className="w-full min-h-[48px] flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold border border-amber-500/30 bg-amber-500/10 text-amber-300 cursor-pointer"
            >
              <CreditCard className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Get Paid in USD Guide</span>
            </button>
          </div>
        )}
      </header>

      {/* Main Body Grid */}
      <main className={`max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8 ${blueprint && !isGenerating ? "pb-24 lg:pb-8" : "pb-10"}`}>
        
        {/* Banner Section */}
        <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-b from-emerald-950/40 via-slate-950 to-slate-950 border border-slate-900 px-4 py-6 sm:p-10 lg:p-12 mb-6 sm:mb-8">
          <div className="absolute right-0 top-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none"></div>
          <div className="absolute left-1/3 bottom-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-amber-500/5 blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
            {/* Left side info */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-full text-[11px] sm:text-xs font-bold font-display tracking-wide uppercase">
                <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Empowering Nigerian Talents Globally</span>
              </div>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight text-white leading-tight [text-wrap:balance]">
                Stop learning for learning sake. Let's start <span className="bg-gradient-to-r from-emerald-400 via-emerald-200 to-amber-300 bg-clip-text text-transparent">cashing out from your skills!</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-medium">
                Millions of young Nigerians have high-income skills but remain broke because they can't cross the monetization barrier. My AI business engine acts as your immediate commercial manager - mapping out direct income channels, client targets, naira/dollar price lists, and ready-to-use pitch scripts.
              </p>

              {/* Stats Bar */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 border-t border-slate-900 max-w-md">
                <div>
                  <p className="text-lg sm:text-2xl lg:text-3xl font-black text-emerald-400 font-display tabular-nums">₦ to $</p>
                  <p className="text-[10px] sm:text-[11px] text-slate-400 font-bold uppercase tracking-wider">Arbitrage</p>
                </div>
                <div>
                  <p className="text-lg sm:text-2xl lg:text-3xl font-black text-emerald-400 font-display tabular-nums">10X</p>
                  <p className="text-[10px] sm:text-[11px] text-slate-400 font-bold uppercase tracking-wider">Pitch Rates</p>
                </div>
                <div>
                  <p className="text-lg sm:text-2xl lg:text-3xl font-black text-emerald-400 font-display">Pure</p>
                  <p className="text-[10px] sm:text-[11px] text-slate-400 font-bold uppercase tracking-wider">Action Tactics</p>
                </div>
              </div>
            </div>

            {/* Right side interactive card wizard (Chidi) */}
            <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-805 p-4 sm:p-6 rounded-2xl relative shadow-2xl">
              <div className="flex items-start gap-3 sm:gap-4 mb-4">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-emerald-500 to-emerald-700 flex items-center justify-center font-black text-xl shadow-inner border border-emerald-400/20 shrink-0">
                  👨🏾‍💼
                </div>
                <div className="min-w-0">
                  <h4 className="font-display font-black text-slate-100 flex flex-wrap items-center gap-1.5 text-base">
                    Coach Chiazor
                    <span className="text-[10px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Active Mentor</span>
                  </h4>
                  <p className="text-xs text-slate-400 italic">"Listen, nobody is going to pay you because you have a certificate. They pay you because you solve their specific headache. Enter your skill below and let's get you paid!"</p>
                </div>
              </div>

              {/* Interactive Coach Search Form */}
              <div className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 tracking-wider font-display" htmlFor="custom-skill-input">
                    WHAT SKILL DO YOU HAVE?
                  </label>
                  <div className="relative">
                    <input
                      id="custom-skill-input"
                      type="text"
                      className="w-full min-h-[46px] bg-slate-950 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm font-semibold text-slate-100 focus:outline-none focus:border-emerald-500 transition-colors"
                      placeholder="e.g. Video Editing, UI/UX, Python Dev, Copywriting..."
                      value={inputSkill}
                      onChange={(e) => setInputSkill(e.target.value)}
                    />
                    <Search className="w-4 h-4 text-emerald-500 absolute left-3.5 top-3.5" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1 tracking-wider font-display" htmlFor="select-level">
                      YOUR EXPERIENCE LEVEL
                    </label>
                    <select
                      id="select-level"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg text-xs py-2.5 px-2 font-bold focus:outline-none focus:border-emerald-500 text-slate-300"
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                    >
                      <option value="Beginner">Beginner (No Portfolio)</option>
                      <option value="Intermediate">Intermediate (Some Works)</option>
                      <option value="Advanced / Expert">Expert/Advanced (Pro)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1 tracking-wider font-display" htmlFor="select-priority">
                      TARGET MARKET PRIORITY
                    </label>
                    <select
                      id="select-priority"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg text-xs py-2.5 px-2 font-bold focus:outline-none focus:border-emerald-500 text-slate-300"
                      value={focusPriority}
                      onChange={(e) => setFocusPriority(e.target.value as any)}
                    >
                      <option value="Hybrid">Hybrid (Lagos & Overseas)</option>
                      <option value="Global">Remote Global (Earn USD 💵)</option>
                      <option value="Local">Local Nigerian (Naira Focus 🇳🇬)</option>
                    </select>
                  </div>
                </div>

                {errorMessage && (
                  <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 p-2 rounded-lg flex items-center gap-2 font-semibold">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errorMessage}
                  </p>
                )}

                <button
                  onClick={() => generateBlueprint(inputSkill)}
                  disabled={isGenerating || !inputSkill.trim()}
                  className="w-full bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300 hover:from-emerald-300 hover:to-amber-200 disabled:from-slate-900 disabled:to-slate-900 disabled:text-slate-500 disabled:cursor-not-allowed text-slate-950 font-display font-black tracking-wide uppercase text-xs py-4 px-6 rounded-xl transition duration-200 flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 cursor-pointer"
                  id="btn-generate-blueprint"
                >
                  {isGenerating ? (
                    <>
                      <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                      Generating Masterplan...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-emerald-950" />
                      Get My Custom Monetization Blueprint
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Preset Skill Selector (shown when not loading and no active blueprint/input is empty) */}
        {!blueprint && !isGenerating && (
          <section className="mb-12 animate-fade-in">
            <h3 className="font-display font-extrabold text-lg text-white mb-4 flex items-center gap-2">
              <span className="text-amber-400">💡</span>
              Or Select a Popular Skill Preset to Explore instantly:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {PRESET_SKILLS.map((item, idx) => (
                <div 
                  key={idx}
                  onClick={() => {
                    setInputSkill(item.name);
                    generateBlueprint(item.name);
                  }}
                  className="border border-slate-900 bg-slate-950 hover:border-emerald-500/40 hover:bg-emerald-950/10 cursor-pointer p-4 rounded-xl transition-all group duration-200 flex flex-col justify-between"
                  id={`preset-${idx}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-3xl bg-slate-900 p-2 rounded-lg inline-block group-hover:scale-110 transition-transform">
                        {item.icon}
                      </span>
                      <span className="text-[10px] text-amber-300 font-mono bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full uppercase">
                        {item.popularIn}
                      </span>
                    </div>
                    <h4 className="font-display font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 lines-clamp-2">
                      {item.tagline}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center text-[11px] text-emerald-400 font-bold group-hover:gap-1 transition-all">
                    Generate Monetization Framework
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Access Resource Vault Banner */}
            <div className="mt-8 bg-gradient-to-r from-sky-950/40 via-slate-950 to-emerald-950/40 border border-sky-500/20 rounded-2xl p-4 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6 shadow-xl">
              <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-2xl shrink-0">
                  📁
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-sky-500/15 text-sky-300 border border-sky-500/30">
                      FREE FREELANCE TOOLKIT
                    </span>
                    <span className="text-[11px] text-amber-300 font-bold">100% Downloadable PDF & Markdown</span>
                  </div>
                  <h4 className="font-display font-black text-white text-base sm:text-lg">
                    Need instant Client Onboarding Checklists, Contracts, or SOPs?
                  </h4>
                  <p className="text-xs text-slate-400 max-w-2xl">
                    Access our curated legal contracts, 50% deposit agreements, discovery call scripts, and uptime resilience guides customized for remote Nigerian talents.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowResourceLibraryModal(true)}
                className="w-full md:w-auto min-h-[44px] justify-center shrink-0 bg-sky-500 hover:bg-sky-400 text-slate-950 font-display font-black text-xs px-5 py-3 rounded-xl transition-all shadow-lg shadow-sky-950/50 flex items-center gap-2 cursor-pointer"
                id="btn-open-resource-vault-banner"
              >
                <FolderDown className="w-4 h-4" />
                <span>Open Resource Vault</span>
              </button>
            </div>
          </section>
        )}

        {/* Loading / Generating State */}
        {isGenerating && (
          <div className="my-16 flex flex-col items-center justify-center p-12 text-center bg-slate-950 rounded-3xl border border-emerald-950/20">
            <div className="relative mb-6">
              <div className="w-16 h-16 rounded-full border-4 border-emerald-500/25 border-t-emerald-400 animate-spin"></div>
              <span className="absolute inset-0 flex items-center justify-center text-2xl">🔥</span>
            </div>
            
            <p className="text-amber-400 font-mono text-xs uppercase tracking-wider mb-2">
              COACH CHIAZOR IS FORMULATING AN ELITE STRATEGY
            </p>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white max-w-xl transition-all animate-pulse">
              "{LOADING_PHRASES[loadingPhraseIndex]}"
            </h3>
            <p className="text-xs text-slate-400 mt-3 max-w-md">
              We look at both hyper-local Lagos/Abuja opportunities and remote offshore freelance gigs to lock in stable income configurations.
            </p>
          </div>
        )}

        {/* Generated Blueprint View */}
        {blueprint && !isGenerating && (
          <div className="space-y-6 my-8 animate-fade-in" id="monetization-blueprint-section">
            {/* Active Workspace / Explore Mode Banner */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-emerald-500/20 rounded-2xl p-5 flex flex-col md:flex-row items-center gap-4 justify-between shadow-xl">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/10 to-emerald-500/20 flex items-center justify-center text-xl shrink-0 text-emerald-400 border border-emerald-500/15">
                  💡
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-mono font-black uppercase tracking-wider">
                      Active Workspace Dashboard
                    </span>
                    {blueprint.skill === "Programming & Web Dev" && (
                      <span className="text-[10px] bg-amber-500/15 text-amber-300 border border-amber-500/20 px-2 py-0.5 rounded-full font-mono font-black uppercase tracking-wider">
                        Explore Mode Preloaded
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-slate-100 mt-1">
                    Currently Viewing: <span className="text-emerald-400 font-extrabold">{blueprint.skill}</span> Monetization Masterplan
                  </h4>
                  <p className="text-xs text-slate-400 max-w-2xl leading-normal mt-0.5">
                    Ready to monetize! We've preloaded a complete, high-value blueprint so you can explore all interactive simulators and the active <span className="text-emerald-400 font-bold">Local Scaling Suite</span>. Enter any other skill above to generate a new custom one!
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 w-full md:w-auto shrink-0">
                <button
                  onClick={() => {
                    const el = document.getElementById("tab-btn-local-scaling");
                    if (el) {
                      el.scrollIntoView({ behavior: "smooth" });
                      el.click();
                    } else {
                      setActiveTab("local_scaling");
                    }
                  }}
                  className="w-full md:w-auto bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-display font-black text-xs py-3 px-5 rounded-xl transition-all uppercase tracking-wider shadow-md hover:scale-[1.02] cursor-pointer"
                >
                  🚀 Go to Local Scaling Suite
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            
            {/* Sidebar with Coach Intro and History Selection */}
            <div className="order-2 lg:order-1 lg:col-span-4 space-y-6">
              
              {/* Mentorship Intro Card */}
              <div className="bg-gradient-to-b from-emerald-950/20 to-slate-900 border border-emerald-800/20 p-6 rounded-2xl relative">
                <div className="flex items-center gap-3.5 mb-3">
                  <span className="text-3xl">🇳🇬</span>
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-white">Coach Chiazor's Verdict</h3>
                    <p className="text-[10px] text-emerald-400 font-mono uppercase tracking-wider">Skill Level: {experienceLevel}</p>
                  </div>
                </div>
                
                <div className="relative bg-slate-950/90 rounded-xl p-4 border border-slate-805 text-xs text-slate-300 leading-relaxed space-y-2">
                  <div className="absolute top-0 right-4 transform -translate-y-1/2 bg-amber-500 text-slate-950 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase">
                    Tactical Advice
                  </div>
                  <p className="font-medium text-slate-200">
                    "{blueprint.coachPersona}"
                  </p>
                </div>
                
                <div className="mt-4 flex justify-between text-xs text-slate-400 font-mono">
                  <span>Blueprint: <b className="text-white">{blueprint.skill}</b></span>
                  <span>Generated: {blueprint.createdAt || "Today"}</span>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-800/60 flex flex-col gap-2">
                  <button
                    onClick={downloadPDF}
                    className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-display font-black text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all uppercase tracking-wider"
                  >
                    <span>📥 Download Full PDF Blueprint</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Income Estimator Widget */}
              <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4">
                <h4 className="font-display font-bold text-sm text-white flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-emerald-400" />
                  Naija Target Cashout Calculator
                </h4>
                <p className="text-xs text-slate-400">
                  Slide to set your target monthly income, and let's calculate what packages and how many clients you need!
                </p>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono font-medium">
                    <span className="text-slate-400">Target Monthly:</span>
                    <span className="text-emerald-400 font-bold">₦{targetNairaIncome.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="150000"
                    max="2500000"
                    step="50000"
                    value={targetNairaIncome}
                    onChange={(e) => setTargetNairaIncome(Number(e.target.value))}
                    className="w-full accent-emerald-500 bg-slate-900 h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>₦150k</span>
                    <span>₦1.2M</span>
                    <span>₦2.5M</span>
                  </div>
                </div>

                <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-2 text-xs">
                  <p className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">How to hit your ₦{targetNairaIncome.toLocaleString()} target:</p>
                  
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-slate-350">
                      <span>Starter Option</span>
                      <span className="font-mono text-emerald-400">
                        {Math.ceil(targetNairaIncome / 100000)} Clients at ₦100,000/mo
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-350">
                      <span>Retainer Option</span>
                      <span className="font-mono text-emerald-400">
                        {Math.ceil(targetNairaIncome / 250000)} Clients at ₦250,050/mo
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-350 font-semibold pt-1 border-t border-slate-805">
                      <span>Overseas Focus</span>
                      <span className="font-mono text-amber-300">
                        Just 1 Client at ${(targetNairaIncome / 1550).toFixed(0)}/mo <span className="text-[10px] text-slate-400">(at ₦1,550/$)</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* History / Saved blueprints list */}
              {savedBlueprints.length > 1 && (
                <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5">
                  <h4 className="font-display font-medium text-xs text-slate-400 uppercase tracking-widest mb-3">
                    Your Saved Blueprints:
                  </h4>
                  <div className="space-y-2">
                    {savedBlueprints.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setBlueprint(item);
                          setInputSkill(item.skill);
                          setChatHistory([
                            {
                              role: "coach",
                              text: `Welcome back to your ${item.skill} pipeline! Let's resume our coaching session. Ask me anything about scaling your freelance agency or starting your client pitching for this skill. 🇳🇬🚀`
                            }
                          ]);
                        }}
                        className={`w-full text-left p-2.5 rounded-xl border text-xs flex items-center justify-between transition-all duration-150 ${
                          blueprint.skill.toLowerCase() === item.skill.toLowerCase()
                            ? "bg-emerald-950/10 border-emerald-500/40 text-emerald-300"
                            : "bg-slate-900 hover:bg-slate-850 border-transparent text-slate-300 pointer"
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span>🚀</span>
                          <span className="font-medium truncate">{item.skill}</span>
                        </div>
                        <span className="text-[9px] text-slate-500 shrink-0 font-mono">{item.createdAt || "Saved"}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Chat with Coach Chiazor Conversational Q&A */}
              <div className="bg-slate-955 border border-slate-900 rounded-2xl p-5 shadow-xl flex flex-col relative overflow-hidden animate-fade-in" id="coach-conversational-qa">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-500/5 to-transparent pointer-events-none"></div>
                
                <h4 className="font-display font-black text-base text-white flex items-center gap-2 mb-1">
                  <span>💬</span> Ask Coach Chiazor
                </h4>
                <p className="text-[11px] text-slate-400 mb-4 leading-relaxed">
                  Got questions? Ask about pitching, handling objections, pricing negotiation, or how to scale this blueprint sharp-sharp!
                </p>

                {/* Chat Log Overflow Container */}
                <div className="bg-slate-950 rounded-xl p-3 border border-slate-900/80 space-y-3 max-h-72 overflow-y-auto min-h-48 flex flex-col text-xs scrollbar-thin scrollbar-thumb-slate-800">
                  {chatHistory.map((msg, mIdx) => {
                    const isCoach = msg.role === "coach";
                    return (
                      <div 
                        key={mIdx} 
                        className={`flex flex-col max-w-[85%] ${
                          isCoach 
                            ? "self-start bg-slate-900/60 border border-slate-800 text-slate-200 rounded-tr-xl rounded-br-xl rounded-bl-xl p-2.5" 
                            : "self-end bg-emerald-600 text-slate-950 font-medium rounded-tl-xl rounded-br-xl rounded-bl-xl p-2.5"
                        }`}
                      >
                        <span className={`text-[9px] font-mono uppercase mb-0.5 ${isCoach ? "text-emerald-400" : "text-emerald-950/75"}`}>
                          {isCoach ? "🇳🇬 Coach Chiazor" : "You (Mentee)"}
                        </span>
                        <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                      </div>
                    );
                  })}

                  {/* Typing Indicator */}
                  {isChatting && (
                    <div className="self-start bg-slate-900/60 border border-slate-850 p-2.5 rounded-tr-xl rounded-br-xl rounded-bl-xl text-slate-400 italic">
                      <div className="flex items-center gap-1.5 text-[10px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse delay-75"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse delay-150"></span>
                        <span>Coach Chiazor is thinking...</span>
                      </div>
                    </div>
                  )}

                  {chatError && (
                    <div className="p-2 bg-red-950/20 border border-red-900/50 rounded-lg text-red-400 text-[10px]">
                      {chatError}
                    </div>
                  )}

                  {/* Ref for scrolling to bottom */}
                  <div ref={chatEndRef} />
                </div>

                {/* Question Suggestion Bubbles */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block w-full mb-0.5">Quick Prompts:</span>
                  <button
                    onClick={() => {
                      setChatInput("How can I double these local rates?");
                    }}
                    className="text-[10px] bg-slate-900 hover:bg-slate-850 text-slate-350 py-1 px-2 rounded-lg border border-slate-800/80 cursor-pointer"
                  >
                    📈 Double Rates?
                  </button>
                  <button
                    onClick={() => {
                      setChatInput("Provide a shorter 1-sentence WhatsApp pitch.");
                    }}
                    className="text-[10px] bg-slate-900 hover:bg-slate-850 text-slate-350 py-1 px-2 rounded-lg border border-slate-800/80 cursor-pointer"
                  >
                    💬 WhatsApp pitch?
                  </button>
                  <button
                    onClick={() => {
                      setChatInput("What negotiation objection is most common here?");
                    }}
                    className="text-[10px] bg-slate-900 hover:bg-slate-850 text-slate-350 py-1 px-2 rounded-lg border border-slate-800/80 cursor-pointer"
                  >
                    🤝 Objections?
                  </button>
                </div>

                {/* Voice Status & Live Speech Transcript Banner */}
                {(isListening || speechInterim || speechStatus) && (
                  <div className="mt-3 p-2.5 bg-slate-900/90 border border-slate-800 rounded-xl text-xs space-y-1.5 animate-fade-in">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {isListening ? (
                          <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                          </span>
                        ) : (
                          <span className="text-amber-400">🎙️</span>
                        )}
                        <span className="text-[11px] font-medium text-slate-200">
                          {isListening ? "Voice Recognition Active (Web Speech API)" : "Voice Message Notice"}
                        </span>
                      </div>
                      {isListening ? (
                        <button
                          type="button"
                          onClick={toggleSpeechRecognition}
                          className="text-[10px] text-red-400 hover:text-red-300 font-mono font-bold uppercase tracking-wider bg-red-950/40 px-2 py-0.5 rounded border border-red-800/40 cursor-pointer transition-colors"
                        >
                          Stop Mic
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSpeechStatus("")}
                          className="text-[10px] text-slate-400 hover:text-slate-200 cursor-pointer"
                        >
                          Dismiss
                        </button>
                      )}
                    </div>

                    {isListening && (
                      <div className="flex items-center gap-2 py-1">
                        <div className="flex items-center gap-1 shrink-0">
                          <span className="w-1 h-3 bg-emerald-400 rounded-full animate-pulse"></span>
                          <span className="w-1 h-5 bg-emerald-400 rounded-full animate-pulse delay-75"></span>
                          <span className="w-1 h-2 bg-emerald-400 rounded-full animate-pulse delay-150"></span>
                          <span className="w-1 h-4 bg-emerald-400 rounded-full animate-pulse delay-100"></span>
                          <span className="w-1 h-2 bg-emerald-400 rounded-full animate-pulse delay-200"></span>
                        </div>
                        <span className="text-[11px] text-emerald-300 italic truncate">
                          {speechInterim ? `"${speechInterim}"` : "Listening... Speak your coaching question now"}
                        </span>
                      </div>
                    )}

                    {!isListening && speechStatus && (
                      <p className="text-[11px] text-slate-300 leading-snug">{speechStatus}</p>
                    )}
                  </div>
                )}

                {/* Message Input Box with Microphone Control */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }} 
                  className="mt-4 flex items-center gap-1.5"
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    disabled={isChatting}
                    placeholder={isListening ? "Listening... your voice will convert here" : "Ask Coach Chiazor (type or use mic)..."}
                    className={`flex-1 bg-slate-950 border rounded-xl text-xs py-2.5 px-3.5 focus:outline-none text-white disabled:opacity-50 transition-all ${
                      isListening 
                        ? "border-emerald-500 ring-1 ring-emerald-500/50 placeholder-emerald-400/80" 
                        : "border-slate-800/85 focus:border-emerald-500"
                    }`}
                  />

                  {/* Web Speech API Microphone Toggle Button */}
                  <button
                    type="button"
                    onClick={toggleSpeechRecognition}
                    disabled={isChatting}
                    title={
                      !speechSupported 
                        ? "Web Speech API not supported in this browser" 
                        : isListening 
                        ? "Stop listening" 
                        : "Speak to Coach Chiazor (Web Speech API)"
                    }
                    className={`min-h-[44px] min-w-[44px] p-2.5 rounded-xl flex items-center justify-center shrink-0 cursor-pointer transition-all ${
                      !speechSupported
                        ? "bg-slate-900 text-slate-600 border border-slate-800 cursor-not-allowed opacity-50"
                        : isListening 
                        ? "bg-red-500 hover:bg-red-400 text-white shadow-lg shadow-red-500/30 animate-pulse" 
                        : "bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-slate-800 hover:border-emerald-500/40 hover:text-emerald-300"
                    }`}
                    id="chat-mic-button"
                  >
                    {isListening ? (
                      <MicOff className="w-4 h-4" />
                    ) : (
                      <Mic className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    type="submit"
                    disabled={isChatting || !chatInput.trim()}
                    className="min-h-[44px] min-w-[44px] bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold p-2.5 rounded-xl flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-40 transition-opacity"
                    title="Send message to Coach Chiazor"
                    id="chat-send-button"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

            </div>

            {/* Dashboard Content Tabs Area */}
            <div className="order-1 lg:order-2 lg:col-span-8 space-y-6 min-w-0">
              
              {/* Navigation Tabs Header - horizontal swipe strip on mobile */}
              <div className="bg-slate-955 border border-slate-900 rounded-2xl p-1.5 sm:p-2 flex flex-nowrap overflow-x-auto no-scrollbar snap-x lg:flex-wrap lg:overflow-visible gap-1.5 sm:gap-1" id="dashboard-tabs-bar">
                <button
                  onClick={() => setActiveTab("opportunities")}
                  className={`shrink-0 lg:flex-1 lg:min-w-[124px] min-h-[44px] whitespace-nowrap snap-start flex items-center justify-center gap-2 py-2.5 px-3.5 lg:px-2 rounded-xl text-xs font-black font-display uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === "opportunities"
                      ? "bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300 text-slate-950 font-black shadow-sm"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-900"
                  }`}
                  id="tab-btn-opportunities"
                >
                  <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                  1. Income Gigs
                </button>
                <button
                  onClick={() => setActiveTab("clients")}
                  className={`shrink-0 lg:flex-1 lg:min-w-[124px] min-h-[44px] whitespace-nowrap snap-start flex items-center justify-center gap-2 py-2.5 px-3.5 lg:px-2 rounded-xl text-xs font-black font-display uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === "clients"
                      ? "bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300 text-slate-950 font-black shadow-sm"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-900"
                  }`}
                  id="tab-btn-clients"
                >
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  2. Target Clients
                </button>
                <button
                  onClick={() => setActiveTab("pricing")}
                  className={`shrink-0 lg:flex-1 lg:min-w-[124px] min-h-[44px] whitespace-nowrap snap-start flex items-center justify-center gap-2 py-2.5 px-3.5 lg:px-2 rounded-xl text-xs font-black font-display uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === "pricing"
                      ? "bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300 text-slate-950 font-black shadow-sm"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-900"
                  }`}
                  id="tab-btn-pricing"
                >
                  <DollarSign className="w-3.5 h-3.5 shrink-0" />
                  3. Pricing Matrix
                </button>
                <button
                  onClick={() => setActiveTab("portfolio")}
                  className={`shrink-0 lg:flex-1 lg:min-w-[124px] min-h-[44px] whitespace-nowrap snap-start flex items-center justify-center gap-2 py-2.5 px-3.5 lg:px-2 rounded-xl text-xs font-black font-display uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === "portfolio"
                      ? "bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300 text-slate-950 font-black shadow-sm"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-900"
                  }`}
                  id="tab-btn-portfolio"
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  4. Proof & Portfolio
                </button>
                <button
                  onClick={() => setActiveTab("outreach")}
                  className={`shrink-0 lg:flex-1 lg:min-w-[124px] min-h-[44px] whitespace-nowrap snap-start flex items-center justify-center gap-2 py-2.5 px-3.5 lg:px-2 rounded-xl text-xs font-black font-display uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === "outreach"
                      ? "bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300 text-slate-950 font-black shadow-sm"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-900"
                  }`}
                  id="tab-btn-outreach"
                >
                  <Target className="w-3.5 h-3.5 shrink-0" />
                  5. Outreach Pitches
                </button>
                <button
                  onClick={() => setActiveTab("premium")}
                  className={`shrink-0 lg:flex-1 lg:min-w-[124px] min-h-[44px] whitespace-nowrap snap-start flex items-center justify-center gap-2 py-2.5 px-3.5 lg:px-2 rounded-xl text-xs font-black font-display uppercase tracking-wider transition-all cursor-pointer border border-amber-500/10 ${
                    activeTab === "premium"
                      ? "bg-gradient-to-r from-emerald-400 via-amber-300 to-amber-400 text-slate-950 font-black shadow-sm"
                      : "text-amber-400 hover:text-amber-200 hover:bg-slate-900"
                  }`}
                  id="tab-btn-premium"
                >
                  <Award className="w-3.5 h-3.5 shrink-0" />
                  6. Monetize & Premium
                </button>
                <button
                  onClick={() => setActiveTab("local_scaling")}
                  className={`shrink-0 lg:flex-1 lg:min-w-[124px] min-h-[44px] whitespace-nowrap snap-start flex items-center justify-center gap-2 py-2.5 px-3.5 lg:px-2 rounded-xl text-xs font-black font-display uppercase tracking-wider transition-all cursor-pointer border border-emerald-500/10 ${
                    activeTab === "local_scaling"
                      ? "bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-305 text-slate-950 font-black shadow-sm"
                      : "text-emerald-400 hover:text-emerald-100 hover:bg-slate-900"
                  }`}
                  id="tab-btn-local-scaling"
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  7. Local Scaling Suite
                </button>
                <button
                  onClick={() => setActiveTab("resources")}
                  className={`shrink-0 lg:flex-1 lg:min-w-[124px] min-h-[44px] whitespace-nowrap snap-start flex items-center justify-center gap-2 py-2.5 px-3.5 lg:px-2 rounded-xl text-xs font-black font-display uppercase tracking-wider transition-all cursor-pointer border border-sky-500/10 ${
                    activeTab === "resources"
                      ? "bg-gradient-to-r from-sky-400 via-emerald-300 to-amber-300 text-slate-950 font-black shadow-sm"
                      : "text-sky-400 hover:text-sky-200 hover:bg-slate-900"
                  }`}
                  id="tab-btn-resources"
                >
                  <FolderDown className="w-3.5 h-3.5 shrink-0" />
                  8. Resource Vault
                </button>
              </div>

              {/* TAB 1: INCOME OPPORTUNITIES */}
              {activeTab === "opportunities" && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display font-black text-xl sm:text-2xl tracking-tight text-white">Monetization Pipelines</h3>
                      <p className="text-xs text-slate-400">High-converting revenue pathways suited for {blueprint.skill}.</p>
                    </div>
                    <span className="self-start sm:self-auto text-[10px] bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full font-mono font-bold uppercase tracking-wider shrink-0">
                      Currency: USD & Naira
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {blueprint.incomeOpportunities.map((opp, idx) => (
                      <div key={idx} className="bg-slate-955 border border-slate-900 p-5 rounded-2xl relative overflow-hidden flex flex-col justify-between shadow-xl">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/5 to-transparent pointer-events-none"></div>
                        
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-3">
                            <h4 className="font-display font-black text-slate-100 text-lg group-hover:text-emerald-400 leading-snug transition-colors">
                              {opp.title}
                            </h4>
                          </div>

                          <p className="text-xs text-slate-300 leading-relaxed mb-3">
                            {opp.description}
                          </p>

                          {opp.roeBreakdown && (
                            <div className="mt-2.5 p-3 rounded-xl bg-slate-950 border border-slate-900/60 text-[11px] text-slate-350 leading-relaxed">
                              <span className="text-emerald-400 font-bold">💡 ROE Insight:</span> {opp.roeBreakdown}
                            </div>
                          )}
                        </div>

                        <div className="mt-4 pt-4 border-t border-slate-900 space-y-2.5">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-450 font-mono font-bold text-[10px] uppercase">Earning Potential:</span>
                            <span className="font-black text-amber-300 font-mono text-sm sm:text-base">{opp.earningPotential}</span>
                          </div>
                          
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-400 font-mono">Market Demand:</span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono bg-emerald-500/15 text-emerald-400 uppercase tracking-tight">
                              🔥 {opp.marketDemand}
                            </span>
                          </div>

                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-400 font-mono">Skill Difficulty:</span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono bg-slate-900 text-slate-300 border border-slate-800 uppercase tracking-tight">
                              ⚡ {opp.difficulty}
                            </span>
                          </div>

                          {opp.roeScore && (
                            <div className="flex justify-between items-center text-xs pt-1 border-t border-slate-900/60">
                              <span className="text-slate-400 font-mono">Return on Effort:</span>
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-black font-mono bg-amber-400/15 text-amber-300 uppercase tracking-tight flex items-center gap-1">
                                ⭐ {opp.roeScore}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Return on Effort (ROE) Dashboard Evaluation */}
                  {blueprint.roeAnalysis && (
                    <div className="bg-slate-955 border border-slate-900 p-6 rounded-2xl relative overflow-hidden shadow-xl space-y-5 animate-fade-in" id="roe-analysis-dashboard">
                      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-emerald-500/5 to-transparent pointer-events-none" />
                      
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-900/60 pb-4">
                        <div className="flex items-center gap-2.5">
                          <span className="text-2xl">⚡</span>
                          <div>
                            <h4 className="font-display font-black text-lg text-white">Coach Chiazor's ROE (Return on Effort) Engine</h4>
                            <p className="text-xs text-slate-400">Maximize your financial reward while preserving your physical mental energy!</p>
                          </div>
                        </div>
                        <div className="bg-gradient-to-r from-emerald-400 to-amber-300 text-slate-950 font-display font-black rounded-xl px-4 py-2.5 text-center flex flex-col shrink-0 shadow-lg">
                          <span className="text-[9px] uppercase tracking-wider opacity-90 leading-none">Overall ROE Score</span>
                          <span className="text-xl sm:text-2xl font-black mt-1 leading-none">{blueprint.roeAnalysis.overallScore}</span>
                        </div>
                      </div>

                      {/* scoreCard metrics row */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                        <div className="bg-slate-950 border border-slate-900/80 p-3.5 rounded-xl flex flex-col justify-between">
                          <span className="text-[9px] text-slate-500 uppercase font-mono font-bold leading-none">Client Sourcing</span>
                          <span className="text-[11px] font-bold text-slate-200 mt-2">{blueprint.roeAnalysis.scoreCard.clientSourcingEffort}</span>
                        </div>
                        <div className="bg-slate-950 border border-slate-900/80 p-3.5 rounded-xl flex flex-col justify-between">
                          <span className="text-[9px] text-slate-500 uppercase font-mono font-bold leading-none">Onboarding Overhead</span>
                          <span className="text-[11px] font-bold text-slate-200 mt-2">{blueprint.roeAnalysis.scoreCard.onboardingComplexity}</span>
                        </div>
                        <div className="bg-slate-950 border border-slate-900/80 p-3.5 rounded-xl flex flex-col justify-between">
                          <span className="text-[9px] text-emerald-455 uppercase font-mono font-bold leading-none">Delivery Leverage</span>
                          <span className="text-[11px] font-bold text-emerald-300 mt-2">{blueprint.roeAnalysis.scoreCard.deliveryLeverage}</span>
                        </div>
                        <div className="bg-slate-950 border border-slate-900/80 p-3.5 rounded-xl flex flex-col justify-between">
                          <span className="text-[9px] text-slate-550 uppercase font-mono font-bold leading-none">Revisions Overhead</span>
                          <span className="text-[11px] font-bold text-slate-350 mt-2">{blueprint.roeAnalysis.scoreCard.revisionsOverhead}</span>
                        </div>
                      </div>

                      {/* drivers dual columns */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-slate-950/40 border border-slate-900/60 p-4 rounded-xl">
                          <h5 className="text-[10px] font-mono font-bold text-amber-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                            <span className="inline-block w-1.5 h-1.5 bg-amber-400 rounded-full" /> 
                            Energy Drainers (Effort Drivers)
                          </h5>
                          <ul className="space-y-2">
                            {blueprint.roeAnalysis.effortDrivers.map((item, id) => (
                              <li key={id} className="text-xs text-slate-350 flex items-start gap-2 leading-relaxed">
                                <span className="text-amber-500/80 mt-0.5 font-bold">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-slate-950/40 border border-slate-900/60 p-4 rounded-xl">
                          <h5 className="text-[10px] font-mono font-bold text-emerald-555 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                            <span className="inline-block w-1.5 h-1.5 bg-emerald-400 rounded-full" /> 
                            Dollar Boosters (Return Drivers)
                          </h5>
                          <ul className="space-y-2">
                            {blueprint.roeAnalysis.returnDrivers.map((item, id) => (
                              <li key={id} className="text-xs text-slate-350 flex items-start gap-2 leading-relaxed">
                                <span className="text-emerald-450 mt-0.5 font-bold">✓</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Automation leverage advice */}
                      <div className="bg-emerald-950/10 border border-emerald-900/20 p-4 rounded-xl">
                        <span className="text-[10px] font-mono font-bold text-emerald-455 uppercase tracking-wider">🔄 Coach Chiazor's Automation Roadmap</span>
                        <p className="text-xs text-slate-300 leading-relaxed mt-1.5">
                          {blueprint.roeAnalysis.automationPotential}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* High conversion banner */}
                  <div className="bg-gradient-to-r from-emerald-500/10 to-amber-500/5 border border-slate-900 p-5 rounded-2xl flex flex-col sm:flex-row items-center gap-4">
                    <span className="text-3xl">💡</span>
                    <div className="text-center sm:text-left">
                      <h4 className="text-base font-display font-black text-white">Coach Chiazor's Arbitrage Rule #1:</h4>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed font-medium">
                        Whenever possible, build relationships with international clients. A small $500 monthly retainer is equivalent to over ₦750,000. It buys more electricity, fuel, and grocery back home. Live in Lagos, earn in dollars!
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: TARGET CLIENTS & CHANNELS */}
              {activeTab === "clients" && (
                <div className="space-y-4 animate-fade-in">
                  <div>
                    <h3 className="font-display font-black text-2xl tracking-tight text-white">Ideal Client Personas</h3>
                    <p className="text-xs text-slate-400">Who actually has the money and need to hire you right now.</p>
                  </div>

                  <div className="space-y-4">
                    {blueprint.clientsToTarget.map((client, idx) => (
                      <div key={idx} className="bg-slate-955 border border-slate-900 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-xl">
                        {/* Categories sidebar badge */}
                        <div className="md:col-span-4 bg-slate-900/40 p-5 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-900">
                          <div>
                            <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1.5 rounded border border-amber-500/20 inline-block mb-2.5 uppercase tracking-wide">
                              Client Category
                            </span>
                            <h4 className="font-display font-black text-base text-white leading-snug">
                              {client.category}
                            </h4>
                          </div>
                          
                          <div className="mt-4 pt-4 border-t border-slate-805/40 text-xs hidden md:block">
                            <span className="font-mono text-slate-405 block">Priority Metric:</span>
                            <span className="text-slate-300 font-bold">Value delivery focus</span>
                          </div>
                        </div>

                        {/* Tactics details */}
                        <div className="md:col-span-8 p-5 space-y-4 text-xs">
                          <div>
                            <h5 className="font-display font-bold text-emerald-400 uppercase tracking-wider text-[10px] mb-1">
                              WHY THEY WILL WILLINGLY PAY YOU:
                            </h5>
                            <p className="text-slate-300 leading-relaxed">
                              {client.whyTarget}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                            <div>
                              <h5 className="font-display font-semibold text-slate-400 uppercase tracking-widest text-[9px] mb-1 flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-amber-400" />
                                EXACTLY WHERE TO FIND THEM:
                              </h5>
                              <p className="text-slate-300">
                                {client.whereToFind}
                              </p>
                            </div>

                            <div>
                              <h5 className="font-display font-semibold text-slate-400 uppercase tracking-widest text-[9px] mb-1 flex items-center gap-1">
                                <Target className="w-3 h-3 text-emerald-400" />
                                OUTREACH HOOK ANGLE:
                              </h5>
                              <p className="text-slate-300">
                                {client.outreachAngle}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Lagos / Yaba startup physical targeting helper */}
                  <div className="bg-slate-950 border border-emerald-950/20 p-5 rounded-2xl relative overflow-hidden">
                    <div className="absolute right-0 top-0 w-24 h-24 bg-emerald-500/5 blur-xl"></div>
                    <div className="flex gap-4">
                      <span className="text-2xl mt-1">📌</span>
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Coach Chiazor's Lagos Field Tip:</h4>
                        <p className="text-xs text-slate-350 leading-relaxed">
                          Want real local brands on retainer? Stop just sending cold emails. Go physically to startup tech hubs in Yaba, Ikeja, or Victoria Island during networking tech mixers. Dress sharp, print a sleek QR code card linking to 1 perfect portfolio item, and pitch them physically in 45 seconds. Correct physical presence beats 100 cold emails in Nigeria!
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Feature 1: Client Red-Flag Risk Calculator */}
                  <div className="bg-slate-955 border border-slate-900 rounded-3xl p-6 shadow-xl relative overflow-hidden" id="red-flag-calculator">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-red-500/5 to-transparent pointer-events-none"></div>
                    
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 pb-4 border-b border-slate-900">
                      <div>
                        <h4 className="font-display font-black text-lg text-white flex items-center gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-500 animate-pulse" />
                          Client Red-Flag Risk Calculator
                        </h4>
                        <p className="text-xs text-slate-400">Evaluate your prospective client's behaviors sharp-sharp before signing contracts.</p>
                      </div>
                      {redFlagResult && (
                        <button 
                          onClick={handleResetRedFlags}
                          className="text-xs font-mono bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800 px-3 py-1.5 rounded-xl cursor-pointer flex items-center gap-1 transition-colors"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Reset Calculator
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      {/* Checkboxes List */}
                      <div className="md:col-span-7 space-y-3">
                        <span className="text-[10px] font-mono font-bold text-slate-400 block tracking-widest uppercase">CONCERNING CLUES TO TICK:</span>
                        <div className="space-y-2">
                          {RED_FLAG_ITEMS.map((item) => {
                            const isChecked = redFlagsSelected.includes(item.id);
                            return (
                              <button
                                key={item.id}
                                onClick={() => handleToggleRedFlag(item.id)}
                                className={`w-full text-left p-3 rounded-xl border flex items-start gap-3 transition-all ${
                                  isChecked 
                                    ? "bg-red-950/10 border-red-500/40 text-red-201" 
                                    : "bg-slate-900 hover:bg-slate-850 border-slate-800/60 text-slate-300"
                                }`}
                              >
                                <span className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 border ${
                                  isChecked 
                                    ? "bg-red-500 border-red-400 text-slate-100 font-black text-xs" 
                                    : "border-slate-700 bg-slate-955"
                                }`}>
                                  {isChecked ? "✓" : ""}
                                </span>
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs leading-relaxed font-sans">{item.label}</p>
                                  <span className={`inline-block text-[9px] font-mono px-1.5 py-0.2 rounded mt-1 ${
                                    isChecked 
                                      ? "bg-red-500/20 text-red-300" 
                                      : "bg-slate-950 text-slate-405 font-medium"
                                  }`}>
                                    {item.tag} (+{item.weight} pts)
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Result Output Gauge */}
                      <div className="md:col-span-5 flex flex-col justify-between bg-slate-900/60 border border-slate-805/40 rounded-2xl p-5">
                        <div className="text-center md:text-left space-y-4">
                          <span className="text-[10px] font-mono font-bold text-slate-450 tracking-widest block uppercase font-display">RISK SCORE REPORT:</span>
                          
                          {redFlagResult ? (
                            <div className="space-y-4">
                              <div className="inline-block relative">
                                <div className="text-4xl md:text-5xl font-mono font-black text-white leading-none">
                                  {redFlagResult.score} <span className="text-sm font-sans font-normal text-slate-500">/ 100</span>
                                </div>
                                <div className={`mt-2 text-xs font-black px-3 py-1 rounded-full uppercase border font-display tracking-wider ${redFlagResult.color}`}>
                                  {redFlagResult.level}
                                </div>
                              </div>

                              <div className="h-2 bg-slate-950 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full transition-all duration-300 ${
                                    redFlagResult.score < 30 ? "bg-emerald-400" : redFlagResult.score < 50 ? "bg-yellow-400" : "bg-red-500"
                                  }`}
                                  style={{ width: `${redFlagResult.score}%` }}
                                ></div>
                              </div>

                              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-850 text-xs text-slate-300 leading-relaxed font-sans">
                                <span className="font-bold text-amber-300 block mb-1">📢 Coach Chiazor Advice:</span>
                                {redFlagResult.feedback}
                              </div>
                            </div>
                          ) : (
                            <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
                              <span className="text-4xl">🛡️</span>
                              <p className="text-xs text-slate-405 max-w-[200px] leading-relaxed">
                                Select any warning flags on the left to measure client safety metrics instantly!
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="mt-4 pt-4 border-t border-slate-805/45 text-[11px] text-slate-400 flex items-center gap-2">
                          <span>💡</span>
                          <span>Always prioritize your peace of mind over quick funds. Bad clients drain your energy.</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: PRICING STRATEGY BOARD */}
              {activeTab === "pricing" && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-black text-2xl tracking-tight text-white">Tiered Framework Packages</h3>
                      <p className="text-xs text-slate-400">Offer clients these exact tiers so they stop bargaining you down like market traders.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {blueprint.pricingSuggestions.map((pack, idx) => {
                      const isRetainer = pack.tier.toLowerCase().includes("monthly") || pack.tier.toLowerCase().includes("retainer") || idx === 1;
                      const isGold = idx === 2;
                      
                      return (
                        <div 
                          key={idx} 
                          className={`rounded-2xl border p-5 flex flex-col justify-between relative shadow-xl ${
                            isRetainer 
                              ? "bg-gradient-to-b from-slate-900 to-emerald-950/15 border-2 border-emerald-500/30" 
                              : isGold
                                ? "bg-slate-955 border-2 border-amber-500/20"
                                : "bg-slate-955 border border-slate-900"
                          }`}
                        >
                          {isRetainer && (
                            <span className="absolute -top-2.5 right-6 bg-gradient-to-r from-emerald-400 to-amber-300 text-slate-950 text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full shadow-sm tracking-wide">
                              Highly Recommended
                            </span>
                          )}

                          <div>
                            <span className="text-[10px] font-mono font-bold text-slate-450 tracking-wider">TIER LEVEL {idx + 1}</span>
                            <h4 className="font-display font-black text-lg text-white mt-0.5 mb-3">{pack.tier}</h4>
                            
                            <div className="space-y-1.5 mb-5 pb-4 border-b border-slate-900">
                              <div>
                                <span className="text-[10px] text-slate-400 font-bold block tracking-wider uppercase">LOCAL COLO / NAIRA RATE:</span>
                                <span className="text-emerald-400 font-black font-mono text-sm sm:text-base">{pack.localRate}</span>
                              </div>
                              <div>
                                <span className="text-[10px] text-slate-400 font-bold block tracking-wider uppercase">GLOBAL OVERSEAS RATE:</span>
                                <span className="text-amber-300 font-black font-mono text-sm sm:text-base">{pack.internationalRate}</span>
                              </div>
                            </div>

                            <div className="space-y-2 mb-6">
                              <span className="text-[10px] font-mono text-slate-400 block tracking-widest uppercase">DELIVERABLES INCLUDED:</span>
                              <div className="text-xs text-slate-305 space-y-1">
                                {pack.deliverables.split('\n').map((line, lIdx) => (
                                  <p key={lIdx} className="flex items-start gap-1.5">
                                    <span className="text-emerald-500 shrink-0 font-bold">•</span>
                                    <span>{line.replace(/^[•\-\*]\s*/, '')}</span>
                                  </p>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-slate-900 text-[11px] text-slate-400 italic bg-slate-950/60 p-2.5 rounded-xl border border-slate-900">
                            <span className="font-bold text-slate-300 block not-italic uppercase tracking-wider text-[9px] mb-0.5">Positioning Pitch:</span>
                            "{pack.positioningTip}"
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Value vs Fee explanation note */}
                  <div className="bg-slate-955 border border-slate-900 p-4.5 rounded-2xl flex items-start gap-3 text-xs mb-4">
                    <span className="text-lg">💰</span>
                    <div>
                      <h4 className="font-bold text-slate-200">How to handle the "Nigeria Rate" discount pushback:</h4>
                      <p className="text-slate-400 mt-0.5 leading-relaxed">
                        Nigerian clients may push you down by saying "The economy is hard." Your response is simple: <i>"Because the economy is hard is exactly why you need me. My rate is ₦150k but I am bringing in ₦1M value of content that increases sales. If you hire someone for ₦30k who ruins your branding, you will lose more customers."</i> Position yourself on <strong>Return on Investment (ROI)</strong>, never on hourly rates.
                      </p>
                    </div>
                  </div>

                  {/* Feature 3: Value-Based Retainer & Pricing Calculator */}
                  <div className="bg-slate-955 border border-slate-900 rounded-3xl p-6 shadow-xl relative overflow-hidden text-xs" id="value-pricing-calculator">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/5 to-transparent pointer-events-none"></div>
                    
                    <div className="flex justify-between items-center pb-4 border-b border-slate-900 mb-5">
                      <div>
                        <h4 className="font-display font-black text-lg text-white flex items-center gap-2">
                          <Calculator className="w-5 h-5 text-emerald-400" />
                          Value-Based Retainer & Milestone Calculator
                        </h4>
                        <p className="text-xs text-slate-400">Shift from begging hourly wages to premium value-anchored freelance deals.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs font-sans">
                      {/* Left Block: Target Income Milestone Breakdown */}
                      <div className="space-y-4 bg-slate-900/40 p-4 border border-slate-900 rounded-2xl">
                        <span className="text-[10px] font-mono font-bold text-slate-400 block tracking-widest uppercase">SECTION A: MONETIZATION PLANNER</span>
                        
                        <div className="space-y-2">
                          <label className="block text-slate-300 font-medium font-sans">Desired Monthly Freelance Income (Naira):</label>
                          <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
                            <input 
                              type="range"
                              min="150000"
                              max="3000000"
                              step="50000"
                              value={targetNairaIncome}
                              onChange={(e) => setTargetNairaIncome(Number(e.target.value))}
                              className="flex-grow w-full accent-emerald-500 bg-slate-950 h-2 rounded-lg cursor-pointer animate-none"
                            />
                            <span className="font-mono font-black text-emerald-400 text-sm bg-slate-950 px-3 py-1 rounded-xl border border-slate-800 shrink-0 select-none">
                              ₦{(targetNairaIncome).toLocaleString()}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-3 pt-2">
                          <span className="text-[9px] font-mono text-slate-450 block uppercase tracking-wider font-bold">HOW TO SMASH THIS GOAL MONTHLY:</span>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-850 text-center flex flex-col justify-between">
                              <span className="text-[8px] font-mono text-slate-400 block uppercase font-bold">1. Starter Tier</span>
                              <span className="text-xs sm:text-sm font-black text-white mt-1 block font-mono">
                                {Math.ceil(targetNairaIncome / 150000)} Clients
                              </span>
                              <span className="text-[8px] text-slate-500 block mt-0.5 font-mono">@ ₦150k each</span>
                              <span className="mt-1 inline-block text-[7px] bg-red-950/35 text-red-400 px-1 py-0.5 rounded font-mono font-bold uppercase truncate">🚨 High Stress</span>
                            </div>

                            <div className="p-2.5 bg-emerald-950/10 border border-emerald-500/10 rounded-xl text-center flex flex-col justify-between">
                              <span className="text-[8px] font-mono text-emerald-450 block uppercase font-bold">2. Retainer (Best)</span>
                              <span className="text-xs sm:text-sm font-black text-white mt-1 block font-mono">
                                {Math.ceil(targetNairaIncome / 350000)} Clients
                              </span>
                              <span className="text-[8px] text-slate-500 block mt-0.5 font-mono">@ ₦350k each</span>
                              <span className="mt-1 inline-block text-[7px] bg-emerald-500/15 text-emerald-300 px-1 py-0.5 rounded font-mono font-bold uppercase truncate">⭐️ Recommended</span>
                            </div>

                            <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-850 text-center flex flex-col justify-between">
                              <span className="text-[8px] font-mono text-slate-400 block uppercase font-bold font-mono">3. VIP Premium</span>
                              <span className="text-xs sm:text-sm font-black text-white mt-1 block font-mono">
                                {Math.ceil(targetNairaIncome / 750000)} Clients
                              </span>
                              <span className="text-[8px] text-slate-500 block mt-0.5 font-mono">@ ₦750k each</span>
                              <span className="mt-1 inline-block text-[7px] bg-amber-950/35 text-amber-300 px-1 py-0.5 rounded font-mono font-bold uppercase truncate font-mono">💼 Whale Hunt</span>
                            </div>
                          </div>
                        </div>

                        <div className="p-3 bg-slate-950 rounded-xl border border-slate-850/60 text-slate-500 leading-relaxed font-sans font-medium">
                          <span className="font-mono font-bold text-emerald-400 text-[10px] block mb-0.5">🇳🇬 Coach Chiazor Strategic Insight:</span>
                          Stop looking for 15 clients paying ₦20,000. It is a suicide mission! Instead, look for <strong>{Math.ceil(targetNairaIncome / 350000)} solid businesses on ₦350,000 monthly retainers</strong>. This allows you to give maximum focus, achieve supreme leverage, and sleep soundly at night.
                        </div>
                      </div>

                      {/* Right Block: Hourly-to-Value Shift Converter */}
                      <div className="space-y-4 bg-slate-900/40 p-4 border border-slate-900 rounded-2xl">
                        <span className="text-[10px] font-mono font-bold text-slate-400 block tracking-widest uppercase">SECTION B: HOURLY-TO-VALUE PITCH CONVERTER</span>
                        
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-slate-355 mb-1 font-sans">Estimated Hours:</label>
                            <input 
                              type="number"
                              className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 focus:outline-none focus:border-emerald-500 font-mono text-white text-xs"
                              value={estimatedHours}
                              onChange={(e) => setEstimatedHours(Math.max(1, Number(e.target.value)))}
                            />
                          </div>
                          <div>
                            <label className="block text-slate-355 mb-1 font-sans">Your hourly worth ($):</label>
                            <input 
                              type="number"
                              className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 focus:outline-none focus:border-emerald-500 font-mono text-white text-xs"
                              value={hourlyRateEstimate}
                              onChange={(e) => setHourlyRateEstimate(Math.max(1, Number(e.target.value)))}
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-slate-355 mb-1 font-sans">Measurable Client Value Area (The ROI):</label>
                          <input 
                            type="text"
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 focus:outline-none focus:border-emerald-500 text-xs text-white"
                            placeholder="e.g. boosting checkout conversion by 12% to recapture lost carts"
                            value={valueMetricsExpected}
                            onChange={(e) => setValueMetricsExpected(e.target.value)}
                          />
                        </div>

                        <button 
                          onClick={() => setShowValuePricingPitch(true)}
                          className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all text-xs cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          Transform wage quote into Value Pitch!
                        </button>

                        {showValuePricingPitch && (
                          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2.5 animate-fade-in">
                            <div className="flex justify-between items-center text-[10px] font-mono text-slate-450 border-b border-slate-900 pb-1.5 uppercase font-bold">
                              <span>Value-Based Flat Quote:</span>
                              <span className="text-amber-305 font-mono text-xs font-black text-amber-350">${(estimatedHours * hourlyRateEstimate * 1.5).toLocaleString()}</span>
                            </div>
                            
                            <div className="text-xs text-slate-300 space-y-1.5 leading-relaxed font-sans">
                              <span className="block font-bold text-emerald-400 font-mono text-[9px] uppercase tracking-wide">🔥 COACH CHIAZOR PHONECALL POSITIONING SCRIPT:</span>
                              <p className="italic bg-slate-900/60 p-2.5 rounded border border-slate-900 text-slate-300 text-[11px] leading-relaxed font-sans">
                                "Instead of quoting an hourly wage of ${hourlyRateEstimate}/hr which pits me as a cost layer, I prefer aligning on a single target project delivery. Based on my discovery audit, we are focusing on <strong>{valueMetricsExpected}</strong>. I will take care of the entire system for a single, flat delivery commitment of <strong>${(estimatedHours * hourlyRateEstimate * 1.5).toLocaleString()}</strong>. That ensures my complete focus is on business growth, rather than clocking hours."
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: PORTFOLIO & WORK SAMPLES */}
              {activeTab === "portfolio" && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-black text-2xl tracking-normal text-white">Instant Portfolio Briefs</h3>
                      <p className="text-xs text-slate-400">Stop waiting for someone to hire you first. Build these mock projects right now to prove your competence.</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {blueprint.portfolioTemplates.map((project, idx) => {
                      const isDone = completedTasks[project.title] || false;
                      return (
                        <div 
                          key={idx} 
                          className={`bg-slate-955 border p-5 rounded-2xl transition-all duration-200 shadow-xl ${
                            isDone ? "border-emerald-500/35 bg-emerald-950/10" : "border-slate-900"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <div>
                              <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">
                                MOCK CASE STUDY {idx + 1}
                              </span>
                              <h4 className="font-display font-black text-lg text-white mt-0.5 leading-snug">
                                {project.title}
                              </h4>
                              <p className="text-xs text-amber-300 font-medium">
                                Ideal Brand Context: <span className="font-mono underline">{project.context}</span>
                              </p>
                            </div>
                            
                            <button
                              onClick={() => toggleTask(project.title)}
                              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-colors ${
                                isDone 
                                  ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400" 
                                  : "bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-slate-200 cursor-pointer"
                              }`}
                            >
                              {isDone ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  Ready in Portfolio!
                                </>
                              ) : (
                                "Mark as Complete"
                              )}
                            </button>
                          </div>

                          <div className="bg-slate-900/60 p-4 rounded-xl text-xs space-y-3 mb-4">
                            <p className="text-slate-300 leading-relaxed font-sans">
                              <strong>Brief Description Instructions:</strong> {project.brief}
                            </p>
                          </div>

                          <div className="space-y-2">
                            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Key features to show off in your case study:</span>
                            <div className="flex flex-wrap gap-2">
                              {project.keyElements.map((el, eIdx) => (
                                <span 
                                  key={eIdx}
                                  className="text-[10px] font-mono bg-slate-900 text-slate-300 border border-slate-800/80 px-2 py-1 rounded"
                                >
                                  ✅ {el}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Portfolio Presentation tip */}
                  <div className="bg-gradient-to-r from-amber-500/10 to-amber-500/5 border border-amber-500/20 p-5 rounded-2xl flex gap-3 text-xs">
                    <span className="text-lg">💼</span>
                    <div>
                      <h4 className="font-bold text-slate-200">Where to host your finished case studies:</h4>
                      <p className="text-slate-400 mt-1 leading-relaxed text-xs">
                        Do not send PDF attachments of 100MB to clients. It consumes their expensive MTN/Airtel mobile data! Instead, publish your work on free, sleek links: Use **Behance** or **Dribbble** for graphics, **YouTube/Loom/Google Drive** for video edits, **GitHub** or **Vercel** for web programming, and **Medium** or **Substack** for copy writing. Send them one elegant URL. <b>Make it fast-loading. No stress. No noise.</b>
                      </p>
                    </div>
                  </div>

                  {/* Feature 4: Dynamic Case Study Builder */}
                  <div className="bg-slate-955 border border-slate-900 rounded-3xl p-6 shadow-xl relative overflow-hidden text-xs" id="case-study-builder">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-500/5 to-transparent pointer-events-none"></div>
                    
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-slate-905/70 mb-5">
                      <div>
                        <h4 className="font-display font-black text-lg text-white flex items-center gap-2">
                          <span>📁</span>
                          Dynamic Performance Case Study Builder
                        </h4>
                        <p className="text-xs text-slate-400">Craft compelling results-oriented case study proof to send to future clients during value pitches.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
                      {/* Inputs Block */}
                      <div className="lg:col-span-5 space-y-3.5 bg-slate-900/40 p-4 border border-slate-900 rounded-2xl">
                        <span className="text-[10px] font-mono font-bold text-slate-400 block tracking-widest uppercase">CASE STUDY SCHEMATICS:</span>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <div>
                            <label className="block text-slate-350 text-[11px] mb-1 font-sans">Project Title:</label>
                            <input 
                              type="text"
                              required
                              placeholder="e.g. Apex Pay Optimization"
                              className="w-full bg-slate-950 border border-slate-850 rounded-lg py-2 px-3 text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none text-white font-sans"
                              value={csProjectTitle}
                              onChange={(e) => setCsProjectTitle(e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-slate-350 text-[11px] mb-1 font-sans">Client Niche:</label>
                            <input 
                              type="text"
                              required
                              placeholder="e.g. Fintech Lagos"
                              className="w-full bg-slate-950 border border-slate-850 rounded-lg py-2 px-3 text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none text-white font-sans"
                              value={csClientNiche}
                              onChange={(e) => setCsClientNiche(e.target.value)}
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-slate-350 text-[11px] mb-1 font-sans">1. THE PROBLEM (The leakage found):</label>
                          <textarea 
                            rows={2}
                            placeholder="e.g. Their legacy mobile checkout screen forced 5 separate loading hops, causing 42% cart abandonments on slower Safaricom/Glow connections..."
                            className="w-full bg-slate-950 border border-slate-850 rounded-lg py-1.5 px-3 text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none text-white font-sans leading-relaxed"
                            value={csProblem}
                            onChange={(e) => setCsProblem(e.target.value)}
                          />
                        </div>

                        <div>
                          <label className="block text-slate-350 text-[11px] mb-1 font-sans">2. THE APPROACH (How you optimized):</label>
                          <textarea 
                            rows={2}
                            placeholder="e.g. Integrated lightweight client-side state machine caching and condensed checkout to a modern single-view component..."
                            className="w-full bg-slate-950 border border-slate-850 rounded-lg py-1.5 px-3 text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none text-white font-sans leading-relaxed"
                            value={csApproach}
                            onChange={(e) => setCsApproach(e.target.value)}
                          />
                        </div>

                        <div>
                          <label className="block text-slate-350 text-[11px] mb-1 font-sans">3. THE RESULT (Metric & ROI achieved):</label>
                          <textarea 
                            rows={2}
                            placeholder="e.g. Retained 38% more checkout cycles, resulting in an estimated extra $3,500 monthly sales for Apex Brand..."
                            className="w-full bg-slate-950 border border-slate-850 rounded-lg py-1.5 px-3 text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none text-white font-sans leading-relaxed"
                            value={csMetricsResult}
                            onChange={(e) => setCsMetricsResult(e.target.value)}
                          />
                        </div>

                        <button 
                          onClick={handleCompileCaseStudy}
                          className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-2.5 rounded-xl text-xs transition-all cursor-pointer flex justify-center items-center gap-1.5 font-sans"
                        >
                          <span>📁</span> Compile High-Yield Case Study Brief!
                        </button>
                      </div>

                      {/* Compilation Viewer Block */}
                      <div className="lg:col-span-7 flex flex-col bg-slate-900/60 border border-slate-900 rounded-2xl p-4 justify-between">
                        <div className="space-y-3 flex-grow min-w-0">
                          <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 border-b border-slate-950 pb-2 uppercase tracking-wider font-bold">
                            <span>COMPILED PERFORMANCE PROOF SHEET:</span>
                            {csFormattedText && (
                              <button
                                onClick={() => {
                                  if (navigator.clipboard) {
                                    navigator.clipboard.writeText(csFormattedText);
                                    setCsCopied(true);
                                    setTimeout(() => setCsCopied(false), 2000);
                                  }
                                }}
                                className="text-[10px] font-mono text-amber-300 hover:text-amber-200 cursor-pointer underline bg-transparent border-none p-0 inline-flex items-center gap-1 font-bold"
                              >
                                {csCopied ? "✓ Copied!" : "Copy Full Study Plain-Text"}
                              </button>
                            )}
                          </div>

                          {csFormattedText ? (
                            <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 max-h-[300px] overflow-y-auto whitespace-pre-wrap leading-relaxed font-mono text-[10px] text-slate-250">
                              {csFormattedText}
                            </div>
                          ) : (
                            <div className="py-20 text-center flex flex-col items-center justify-center space-y-3">
                              <span className="text-4xl">📁</span>
                              <p className="text-xs text-slate-405 max-w-xs leading-relaxed font-sans">
                                Feed raw criteria metrics on the left, then click compile to assemble a brilliant consulting study sheet sharp-sharp!
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-850 text-[11px] text-slate-505 font-sans flex items-center gap-1.5">
                          <span>💡</span>
                          <span>Clients don't care about your hours; they care about their business leak resolution. Showcase values first.</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: LAUNCH & OUTREACH templates */}
              {activeTab === "outreach" && (
                <div className="space-y-4 animate-fade-in">
                  
                  {/* Variables Customizer Widget */}
                  <div className="bg-slate-955 border border-slate-900 rounded-2xl p-5 space-y-4 shadow-xl">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-display font-black text-xl text-white">Live Pitch Customizer</h3>
                        <p className="text-xs text-slate-400">Fill your name and your target client, and we will inject them into Coach Chiazor's scripts automatically!</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">YOUR NAME</label>
                        <input
                          type="text"
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg text-xs py-2 px-3 focus:outline-none focus:border-emerald-500"
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">TARGET CLIENT CO.</label>
                        <input
                          type="text"
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg text-xs py-2 px-3 focus:outline-none focus:border-emerald-500"
                          value={customCompany}
                          onChange={(e) => setCustomCompany(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">SPECIFIC VALUE OR METRIC EXPECTED</label>
                        <input
                          type="text"
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg text-xs py-2 px-3 focus:outline-none focus:border-emerald-500"
                          value={customMetric}
                          onChange={(e) => setCustomMetric(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {blueprint.marketingPlans.map((plan, idx) => (
                      <div key={idx} className="bg-slate-950 border border-slate-900 p-5 rounded-2xl">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
                          <div>
                            <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 uppercase tracking-tight">
                              CHANNEL {idx + 1}: {plan.channel}
                            </span>
                            <h4 className="font-display font-bold text-base text-slate-100 mt-1">
                              {plan.strategy}
                            </h4>
                          </div>

                          <button
                            onClick={() => copyTemplate(plan.outreachTemplate, idx)}
                            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs py-1.5 px-3 rounded-xl flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            {copiedIndex === idx ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                Copied Variable Pitch!
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Copy Custom Pitch
                              </>
                            )}
                          </button>
                        </div>

                        <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl font-mono text-[11px] text-slate-300 whitespace-pre-wrap leading-relaxed relative overflow-hidden mb-4">
                          <div className="absolute right-3 top-3 text-[10px] text-slate-600 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800 select-none uppercase font-sans">
                            DM / Email Template Preview
                          </div>
                          {
                            plan.outreachTemplate
                              .replace(/\[Your Name\]/gi, senderName)
                              .replace(/\[Client Name\]/gi, customCompany)
                              .replace(/\[Specific Metric\]/gi, customMetric)
                              .replace(/\[Business Name\]/gi, customCompany)
                              .replace(/\[Subject\]/gi, `${inputSkill || blueprint.skill} Proposal`)
                          }
                        </div>

                        <div className="space-y-2">
                          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">YOUR 3 IMMEDIATE WEEKLY ACTION ITEMS:</span>
                          <ol className="text-xs text-slate-300 space-y-2 pl-1">
                            {plan.actionSteps.map((step, sIdx) => (
                              <li key={sIdx} className="flex items-start gap-2">
                                <span className="bg-emerald-500/10 text-emerald-400 font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center text-[10px] shrink-0 border border-emerald-500/10">
                                  {sIdx + 1}
                                </span>
                                <span className="leading-relaxed">{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    ))}
                  </div>

                   {/* LinkedIn Warning */}
                  <div className="bg-emerald-950/10 border border-emerald-800/20 p-5 rounded-2xl flex gap-3 text-xs">
                    <span className="text-lg">📢</span>
                    <div>
                      <h4 className="font-bold text-slate-200">Coach Chiazor's outreach rule of thumb:</h4>
                      <p className="text-slate-400 mt-0.5 leading-relaxed">
                        Do not spray and pray. Do not message 1,005 businesses with the exact same dry copy-paste. Message 10 clients but research each of them, find their exact leak (e.g. they haven't posted in 3 months, or their website takes 8 seconds to load, or their copy has typos), and suggest a quick practical solution in your outreach. High accuracy gets deals!
                      </p>
                    </div>
                  </div>

                  {/* Feature 2: Cold Lead Value-Outreach Tracker */}
                  <div className="bg-slate-955 border border-slate-900 rounded-3xl p-6 shadow-xl relative overflow-hidden mt-6" id="lead-tracker-widget">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/5 to-transparent pointer-events-none"></div>
                    
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-slate-900 mb-6">
                      <div>
                        <h4 className="font-display font-black text-lg text-white flex items-center gap-2">
                          <span>🎯</span>
                          Cold Lead Value-Outreach Tracker
                        </h4>
                        <p className="text-xs text-slate-400">Track your target companies and your high-leverage value hooks during outreach sprints.</p>
                      </div>
                      
                      {/* Tracker mini-stats */}
                      <div className="flex gap-4 bg-slate-900 p-2.5 rounded-xl border border-slate-805 text-xs shrink-0 font-mono">
                        <div>
                          <span className="text-slate-500 block text-[9px] uppercase">TOTAL</span>
                          <span className="font-black text-white">{coldLeads.length}</span>
                        </div>
                        <div className="border-l border-slate-800 pl-3">
                          <span className="text-emerald-400 block text-[9px] uppercase">WON REVENUE</span>
                          <span className="font-black text-emerald-400">
                            {coldLeads.filter(l => l.status === "Contract Signed! 🇳🇬💵").length} Deals
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      {/* Left: Tracker Form */}
                      <form onSubmit={handleSaveLead} className="lg:col-span-4 space-y-4 bg-slate-900/40 p-4 rounded-2xl border border-slate-900">
                        <span className="text-[10px] font-mono font-bold text-slate-400 block tracking-widest uppercase font-sans">ADD PROACTIVE TARGET:</span>
                        
                        <div>
                          <label className="block text-slate-350 text-[11px] mb-1 font-sans">Company/Brand Name:</label>
                          <input 
                            type="text"
                            required
                            placeholder="e.g. Afriland E-commerce"
                            className="w-full bg-slate-950 border border-slate-850 rounded-lg py-2 px-3 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none text-white font-sans"
                            value={newLeadCompany}
                            onChange={(e) => setNewLeadCompany(e.target.value)}
                          />
                        </div>

                        <div>
                          <label className="block text-slate-350 text-[11px] mb-1 font-sans font-sans">Decision Maker Name:</label>
                          <input 
                            type="text"
                            required
                            placeholder="e.g. Tolani (Marketing Head)"
                            className="w-full bg-slate-950 border border-slate-850 rounded-lg py-2 px-3 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none text-white font-sans"
                            value={newLeadName}
                            onChange={(e) => setNewLeadName(e.target.value)}
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div>
                            <label className="block text-slate-350 text-[11px] mb-1 font-sans">Channel:</label>
                            <select
                              className="w-full bg-slate-950 border border-slate-850 rounded-lg py-2 px-3 text-xs focus:ring-1 focus:ring-emerald-500 text-slate-200 font-sans"
                              value={newLeadChannel}
                              onChange={(e) => setNewLeadChannel(e.target.value)}
                            >
                              <option value="LinkedIn">LinkedIn</option>
                              <option value="WhatsApp">WhatsApp</option>
                              <option value="Email">Email</option>
                              <option value="Upwork">Upwork</option>
                              <option value="Cold Twitter">Twitter DM</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-slate-355 text-[11px] mb-1 font-sans">Status:</label>
                            <select
                              className="w-full bg-slate-950 border border-slate-855 rounded-lg py-2 px-3 text-xs text-slate-400 disabled:opacity-50 font-sans"
                              disabled
                              value="Dream 100"
                            >
                              <option>Dream 100</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-slate-350 text-[11px] mb-1 font-sans">Audit Leak found (Your Value hook):</label>
                          <textarea 
                            rows={2}
                            placeholder="e.g. Checkout page has 12 broken API redirection paths causing mobile customers to stall..."
                            className="w-full bg-slate-955 border border-slate-855 rounded-lg py-1.5 px-3 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none text-white font-sans"
                            value={newLeadHook}
                            onChange={(e) => setNewLeadHook(e.target.value)}
                          />
                        </div>

                        <button 
                          type="submit"
                          className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-2 rounded-xl text-xs transition-all cursor-pointer flex justify-center items-center gap-1.5 font-sans"
                        >
                          <span>➕</span> Add Lead to Active Sprint
                        </button>
                      </form>

                      {/* Right: Active Leads Board */}
                      <div className="lg:col-span-8 space-y-3 font-sans">
                        <span className="text-[10px] font-mono font-bold text-slate-450 block tracking-widest uppercase">ACTIVE OUTREACH FUNNEL SPREADSHEEET:</span>
                        
                        {coldLeads.length === 0 ? (
                          <div className="p-12 text-center bg-slate-900/20 border border-slate-905 border-dashed rounded-2xl">
                            <span className="text-3xl block mb-2">🎯</span>
                            <p className="text-xs text-slate-405 max-w-sm mx-auto font-sans leading-relaxed">No targets currently tracked. Add custom local/global businesses above to kick off active targeting!</p>
                          </div>
                        ) : (
                          <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                            {coldLeads.map((lead: any) => (
                              <div key={lead.id} className="p-3.5 bg-slate-900/60 hover:bg-slate-900 border border-slate-900 rounded-xl transition-all flex flex-col md:flex-row justify-between gap-3 text-xs leading-relaxed font-sans">
                                <div className="space-y-1.5 flex-grow min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="font-bold text-white tracking-tight leading-none">{lead.company}</span>
                                    <span className="text-slate-500">•</span>
                                    <span className="text-slate-350">{lead.clientName}</span>
                                    <span className="text-[9px] font-mono uppercase bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-slate-400">
                                      {lead.channel}
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-emerald-400 leading-relaxed font-sans bg-slate-950/45 p-2 rounded border border-slate-900">
                                    <span className="font-mono text-[9px] text-slate-450 block uppercase font-bold mb-0.5">Value Hook Pitch Idea:</span>
                                    {lead.valueHook}
                                  </p>
                                </div>

                                <div className="flex md:flex-col justify-between items-end gap-2 shrink-0">
                                  <select 
                                    className="bg-slate-955 border border-slate-800 text-[10px] py-1 px-2 rounded-lg text-slate-200 font-mono font-bold uppercase cursor-pointer"
                                    value={lead.status}
                                    onChange={(e) => handleUpdateLeadStatus(lead.id, e.target.value)}
                                  >
                                    <option value="Dream 100">Dream 100</option>
                                    <option value="Audit Sent">Audit Sent</option>
                                    <option value="Pitch Sent">Pitch Sent</option>
                                    <option value="Client Replied">Client Replied</option>
                                    <option value="Contract Signed! 🇳🇬💵">Won! 🇳🇬💵</option>
                                    <option value="Archived">Archived</option>
                                  </select>

                                  <button 
                                    onClick={() => handleDeleteLead(lead.id)}
                                    className="text-slate-500 hover:text-red-400 p-1 rounded-lg transition-colors cursor-pointer text-xs font-sans"
                                    title="Delete Lead"
                                  >
                                    🗑️
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Feature 5: Objection Handling Live Roleplay Simulator */}
                  <div className="bg-slate-955 border border-slate-900 rounded-3xl p-6 shadow-xl relative overflow-hidden mt-6" id="objection-handling-simulator">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-500/5 to-transparent pointer-events-none"></div>
                    
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-slate-900 mb-6">
                      <div>
                        <h4 className="font-display font-black text-lg text-amber-400 flex items-center gap-2">
                          <span>⚔️</span>
                          Objection Handling Roleplay Simulator
                        </h4>
                        <p className="text-xs text-slate-400">Battle Coach Chiazor's worst-behaved client objection scenarios. Can you defend your pricing?</p>
                      </div>
                      
                      <div className="flex gap-4 bg-slate-900 p-2.5 rounded-xl border border-slate-800 text-xs font-mono shrink-0">
                        <div>
                          <span className="text-slate-500 block text-[9px] uppercase font-bold">SCORE</span>
                          <span className="font-black text-amber-400">{simObjectionScore} / 100</span>
                        </div>
                        <div className="border-l border-slate-800 pl-3">
                          <span className="text-slate-500 block text-[9px] uppercase font-bold">SCENARIO</span>
                          <span className="font-black text-white">{simObjectionIndex + 1} / {OBJECTION_QUESTIONS.length}</span>
                        </div>
                      </div>
                    </div>

                    {!simObjectionCompleted ? (
                      <div className="space-y-4 font-sans">
                        {/* Objection Question Bubble */}
                        <div className="p-4 bg-slate-900/60 rounded-2xl border border-slate-900 text-xs flex gap-3 relative leading-relaxed">
                          <div className="text-3xl shrink-0 select-none">🧐</div>
                          <div className="space-y-1 relative w-full">
                            <span className="text-[9px] font-mono text-amber-500 block uppercase tracking-wider font-bold">CLIENT SAYS:</span>
                            <p className="text-[12px] font-sans font-medium text-slate-100 leading-relaxed bg-slate-950/80 p-3 rounded-xl border border-slate-850">
                              "{OBJECTION_QUESTIONS[simObjectionIndex].objection}"
                            </p>
                          </div>
                        </div>

                        {/* Options Buttons */}
                        <div className="space-y-2.5 pt-2">
                          <span className="text-[9px] font-mono text-slate-450 block uppercase tracking-widest font-bold">SELECT YOUR TACTICAL DEFENSE RESPONSE:</span>
                          
                          <div className="space-y-2">
                            {OBJECTION_QUESTIONS[simObjectionIndex].options.map((opt: any, oIdx) => {
                              const isSelected = simObjectionFeedback !== null;
                              return (
                                <button
                                  key={oIdx}
                                  disabled={isSelected}
                                  onClick={() => handleSelectSimOption(opt)}
                                  className={`w-full text-left p-3.5 rounded-xl border text-xs leading-relaxed transition-all flex items-start gap-3 disabled:opacity-75 ${
                                    isSelected 
                                      ? opt.isCorrect 
                                        ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-250 font-medium" 
                                        : "bg-slate-900 border-slate-950 text-slate-500"
                                      : "bg-slate-900 hover:bg-slate-850 hover:border-slate-800 border-slate-800/60 text-slate-200 cursor-pointer"
                                  }`}
                                >
                                  <span className="bg-slate-950 text-slate-450 border border-slate-800 font-mono text-[9px] uppercase px-1.5 py-0.5 rounded shrink-0 font-bold">
                                    Option {String.fromCharCode(65 + oIdx)}
                                  </span>
                                  <p className="flex-1 font-sans">{opt.text}</p>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Real-time Chiazor feedback commentary */}
                        {simObjectionFeedback && (
                          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-855 space-y-2 animate-fade-in font-sans">
                            <div className="flex items-center gap-1.5 text-xs font-sans">
                              <span className="text-lg">📢</span>
                              <span className={`font-black font-display uppercase tracking-wider text-xs ${
                                simObjectionFeedback.isCorrect ? "text-emerald-400" : "text-red-400"
                              }`}>
                                {simObjectionFeedback.isCorrect ? "🏆 PURE PREMIUM POSITIONING!" : "⚠️ OGA, NO! BAD PITCH!"}
                              </span>
                            </div>
                            <p className="text-slate-350 leading-relaxed font-sans font-medium text-xs">
                              {simObjectionFeedback.responseText}
                            </p>
                            
                            <div className="pt-3 flex justify-end">
                              <button
                                onClick={handleNextSimObjection}
                                className="bg-amber-400 hover:bg-amber-300 text-slate-905 font-black px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer font-sans"
                              >
                                {simObjectionIndex < OBJECTION_QUESTIONS.length - 1 ? (
                                  <>
                                    <span>Next Objection Response</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                  </>
                                ) : (
                                  <span>Submit Final Score Ledger</span>
                                )}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="py-8 text-center space-y-4 animate-fade-in font-sans">
                        <span className="text-5xl block animate-bounce">🇳🇬👑</span>
                        <div>
                          <h5 className="font-display font-black text-xl text-white">Simulator Assessment Complete!</h5>
                          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto leading-relaxed">
                            {simObjectionScore >= 80 
                              ? "Excellent positioning score! You hold yourself like a supreme premium international developer. Ready to close high paying retainer deals!" 
                              : "Coach Chiazor says: 'Comodo! You are still giving in to low-budget clients too easily. Reset the game, re-read the options, and learn to hold your ground!'"}
                          </p>
                        </div>
                        
                        <div className="inline-block bg-slate-900 border border-slate-800 p-4 rounded-2xl text-[14px]">
                          <span className="text-slate-500 block text-[10px] font-mono tracking-widest uppercase mb-1 font-bold">YOUR COACHING GRADE SCORE:</span>
                          <span className="font-mono font-black text-amber-455 text-2xl text-amber-300">{simObjectionScore} %</span>
                        </div>

                        <div>
                          <button
                            onClick={handleResetSim}
                            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-5 py-2.5 rounded-xl text-xs transition-colors cursor-pointer inline-flex items-center gap-2 font-sans"
                          >
                            <RotateCcw className="w-4 h-4" />
                            Restart Roleplay Simulator Game
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 6: PREMIUM & PAYSTACK MONETIZATION HUB */}
              {activeTab === "premium" && (
                <div className="space-y-6 animate-fade-in" id="premium-monetization-deck">
                  
                  {/* Hero Intro Header */}
                  <div className="bg-gradient-to-r from-emerald-950/40 via-amber-950/10 to-slate-950 border border-slate-900 rounded-3xl p-6 sm:p-8 relative overflow-hidden">
                    <div className="absolute right-0 top-0 -mr-16 -mt-16 w-48 h-48 rounded-full bg-emerald-500/5 blur-2xl pointer-events-none"></div>
                    <div className="absolute left-1/3 bottom-0 -ml-16 -mb-16 w-48 h-48 rounded-full bg-amber-500/5 blur-2xl pointer-events-none"></div>
                    
                    <div className="relative z-10 space-y-3">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/15 border border-amber-500/30 text-amber-300 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider">
                        👑 COACH CHIAZOR'S MONETIZATION ARSENAL
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
                        Turn Your Knowledge Into a <span className="bg-gradient-to-r from-amber-400 to-rose-400 bg-clip-text text-transparent">Naira & Dollar Cashflow</span>
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl font-medium">
                        As an app owner, you can monetize your users directly! Charge them to unlock elite proposals, or secure a slot in Coach Chiazor's Elite Mentorship workspace. This complete suite runs on <strong>Paystack</strong>, Nigeria's premier payment system.
                      </p>
                    </div>
                  </div>

                  {/* Public Key Status Banner */}
                  <div className="bg-slate-955 border border-slate-900 rounded-2xl p-4.5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-md">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        paystackPublicKey.trim().startsWith("pk_") 
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30" 
                          : "bg-amber-400/10 text-amber-400 border border-amber-400/30"
                      }`}>
                        <Key className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-display font-extrabold text-sm text-white flex items-center gap-1.5">
                          Paystack API Credentials Status:
                          {paystackPublicKey.trim().startsWith("pk_") ? (
                            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-mono font-bold tracking-tight uppercase">Connected</span>
                          ) : (
                            <span className="text-[10px] bg-amber-400/10 text-amber-400 px-2 py-0.5 rounded-full font-mono font-bold tracking-tight uppercase">Simulated Sandbox</span>
                          )}
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {paystackPublicKey.trim().startsWith("pk_") 
                            ? `Accepting real transactions using Public Key: ${paystackPublicKey.substring(0, 10)}...${paystackPublicKey.slice(-4)}`
                            : "No public key defined yet. Defaulting to high-fidelity payment simulation (sandbox) for quick testing."}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => setShowSettingsModal(true)}
                      className="bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-bold text-xs py-2 px-4 rounded-xl flex items-center gap-1.5 transition-all shrink-0 cursor-pointer"
                    >
                      <Settings className="w-3.5 h-3.5 text-emerald-400 animate-spin [animation-duration:12s]" />
                      Manage API Keys
                    </button>
                  </div>

                  {/* Dual Grid: Products & Invoice Creator */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
                    
                    {/* Left: Products list shop */}
                    <div className="lg:col-span-7 space-y-5">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-display font-black text-lg text-white">Monetization Upgrades</h4>
                          <p className="text-xs text-slate-400">Unlock these premium assets via Paystack Checkout checkout.</p>
                        </div>
                      </div>

                      {/* Upgrade Item 1 */}
                      <div className={`bg-slate-950 border p-5 rounded-2xl relative overflow-hidden transition-all duration-300 ${
                        (isSuperAdmin || unlockedPackages.includes("pitch-suite")) 
                          ? "border-emerald-500/40 bg-emerald-950/[0.04]"
                          : "border-slate-900 hover:border-slate-800"
                      }`}>
                        {(isSuperAdmin || unlockedPackages.includes("pitch-suite")) && (
                          <div className="absolute top-0 right-0 bg-emerald-500 text-slate-955 font-mono font-bold text-[9px] uppercase tracking-wider px-3 py-1 rounded-bl-xl shadow-md z-10 flex items-center gap-1">
                            <Check className="w-3 h-3 stroke-[3]" /> Unlocked
                          </div>
                        )}
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center font-bold text-lg shake-icon shrink-0">
                            ⚡
                          </div>
                          <div className="space-y-1.5 pr-14">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded">ULTRA-CONVERTING PITCH SUITE</span>
                            <h5 className="font-display font-bold text-base text-white">Coach Chiazor's Pro Proposal Kit</h5>
                            <p className="text-xs text-slate-300 leading-relaxed pr-2">
                              Ready-to-use premium client proposals, active follow-up sequence templates, and standard service contractor agreement sheets to shield you from clients trying to run away with your work.
                            </p>
                            <p className="font-mono text-sm font-black text-amber-300 pt-1">Price: ₦1,500 <span className="text-xs text-slate-500">(equiv. $1.00 USD)</span></p>
                          </div>
                        </div>

                        {/* Lock / Unlock container */}
                        <div className="mt-4 pt-4 border-t border-slate-900 flex flex-col gap-3">
                          {!(isSuperAdmin || unlockedPackages.includes("pitch-suite")) ? (
                            <button
                              onClick={() => triggerPaystackCheckout("pitch-suite", "Coach Chiazor's Pro Proposal Kit", 1500, "Ready-to-use proposals & copywriting assets")}
                              className="w-full bg-gradient-to-r from-emerald-500 to-emerald-400 hover:tracking-wide hover:from-emerald-400 hover:to-emerald-300 text-slate-955 font-black text-xs py-2.5 rounded-xl cursor-pointer transition-all flex items-center justify-center gap-2 shadow-lg"
                              disabled={isProcessingPayment}
                            >
                              <Lock className="w-3.5 h-3.5" />
                              Unlock Proposal Kit with Paystack
                            </button>
                          ) : (
                            <div className="bg-slate-900/40 rounded-xl p-4 space-y-3.5 border border-emerald-500/10 relative">
                              <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest block font-mono">🔑 Premium Unlocked Assets View:</span>
                              
                              <div className="space-y-3">
                                <div>
                                  <h6 className="font-bold text-xs text-white">1. Direct-to-Client Invoice Retainer Pitch Template</h6>
                                  <pre className="mt-1.5 bg-slate-950 p-2.5 rounded border border-slate-800 text-[10px] text-slate-400 font-mono whitespace-pre-wrap leading-relaxed">
{`Subject: Pitch Upgrade Proposal - Commercial Growth Audit for ${customCompany}

Hello team at ${customCompany},

My name is ${senderName}. My evaluative insights on your functional client pipeline revealed several gaps leaking target sales.

By deploying responsive frameworks and modular assets, we can realistically drive a ${customMetric || '35% boost in target conversions'}. 

I have created 3 custom mock visual layouts for you here: [Portfolio Link]. If you are ready to plug these leakages immediately, we can start with a 50% upfront retainer of ₦150,000. Let me know when you'd like to book our briefing call.

Cheers,
${senderName}`}
                                  </pre>
                                </div>

                                <div>
                                  <h6 className="font-bold text-xs text-white mt-1">2. Simple Freelancer Service Level Contract Sheet</h6>
                                  <p className="text-[11px] text-slate-300 leading-relaxed mt-1">
                                    • <strong>Intellectual Property:</strong> All project IP transfers exclusively to the client <em>only after</em> final payment clearance.<br />
                                    • <strong>Delivery Limits:</strong> Maximum of 3 logical modification review rounds. Any extra revisions attract a 15% charge fee billing.<br />
                                    • <strong>Indemnity clause:</strong> Freelancer acts as independent contractor; client is responsible for reviewing final copy before deployment.
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Upgrade Item 2 */}
                      <div className={`bg-slate-950 border p-5 rounded-2xl relative overflow-hidden transition-all duration-300 ${
                        (isSuperAdmin || unlockedPackages.includes("cohort-access")) 
                          ? "border-amber-500/40 bg-amber-955/[0.04]"
                          : "border-slate-900 hover:border-slate-800"
                      }`}>
                        {(isSuperAdmin || unlockedPackages.includes("cohort-access")) && (
                          <div className="absolute top-0 right-0 bg-amber-500 text-slate-955 font-mono font-bold text-[9px] uppercase tracking-wider px-3 py-1 rounded-bl-xl shadow-md z-10 flex items-center gap-1">
                            <Check className="w-3 h-3 stroke-[3]" /> Unlocked
                          </div>
                        )}
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center font-bold text-lg shake-icon shrink-0">
                            👑
                          </div>
                          <div className="space-y-1.5 pr-14">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded">ELITE MASTERMIND COHORT</span>
                            <h5 className="font-display font-bold text-base text-white">Coach Chiazor's Private Mentorship Academy</h5>
                            <p className="text-xs text-slate-300 leading-relaxed pr-2">
                              Gain lifetime access to the exclusive WhatsApp mastermind group of 250+ active global freelancers, get direct weekly voice audits on your client outreaches, and secure a seat in our active group office hours.
                            </p>
                            <p className="font-mono text-sm font-black text-amber-300 pt-1">Price: ₦15,000 <span className="text-xs text-slate-500">(equiv. $10.05 USD)</span></p>
                          </div>
                        </div>

                        {/* Lock / Unlock container */}
                        <div className="mt-4 pt-4 border-t border-slate-900 flex flex-col gap-3">
                          {!(isSuperAdmin || unlockedPackages.includes("cohort-access")) ? (
                            <button
                              onClick={() => triggerPaystackCheckout("cohort-access", "Coach Chiazor's Elite Mentorship Academy", 15000, "Mastermind community group access & voice channels")}
                              className="w-full bg-gradient-to-r from-amber-500 to-amber-400 hover:tracking-wide hover:from-amber-400 hover:to-amber-300 text-slate-955 font-black text-xs py-2.5 rounded-xl cursor-pointer transition-all flex items-center justify-center gap-2 shadow-lg"
                              disabled={isProcessingPayment}
                            >
                              <Lock className="w-3.5 h-3.5" />
                              Unlock Cohort Access with Paystack
                            </button>
                          ) : (
                            <div className="bg-slate-900/40 rounded-xl p-4 space-y-3.5 border border-amber-500/10 relative">
                              <span className="text-[9px] font-bold text-amber-400 uppercase tracking-widest block font-mono">🔑 Premium Unlocked Community Invite:</span>
                              
                              <div className="space-y-3">
                                <div className="p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/20 text-xs">
                                  <p className="font-bold text-white flex items-center gap-2">
                                    <span className="flex h-2.5 w-2.5 relative">
                                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                                    </span>
                                    You are officially an Elite Member! Join the Private Space:
                                  </p>
                                  <p className="text-slate-300 mt-2">
                                    We conduct peer review calls and outbound audits inside our Discord and WhatsApp channels every Saturday at 4 PM WAT. No dulling!
                                  </p>
                                  <a 
                                    href="https://chat.whatsapp.com/mock-elite-coach-chiazor-mastermind" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-[11px] font-black rounded-lg transition-all"
                                  >
                                    <ExternalLink className="w-3.5 h-3.5 stroke-[3]" />
                                    Click to Join Private WhatsApp Mastermind
                                  </a>
                                </div>

                                <div className="text-xs space-y-1.5 text-slate-300 list-disc pl-1.5">
                                  <p>• <strong>Cohorts Timetable:</strong> Every Saturday 16:00 WAT — Outreach live review session.</p>
                                  <p>• <strong>Resource Library Access code:</strong> <code>CHIAZOR_ELITE_2026_x99</code></p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Upgrade Item 3 */}
                      <div className={`bg-slate-955 border p-5 rounded-2xl relative overflow-hidden transition-all duration-300 ${
                        (isSuperAdmin || unlockedPackages.includes("local-scale-suite")) 
                          ? "border-emerald-500/40 bg-emerald-950/[0.04]"
                          : "border-slate-900 hover:border-slate-800"
                      }`}>
                        {(isSuperAdmin || unlockedPackages.includes("local-scale-suite")) && (
                          <div className="absolute top-0 right-0 bg-emerald-505 bg-emerald-500 text-slate-955 font-mono font-bold text-[9px] uppercase tracking-wider px-3 py-1 rounded-bl-xl shadow-md z-10 flex items-center gap-1">
                            <Check className="w-3 h-3 stroke-[3]" /> Unlocked
                          </div>
                        )}
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/10 to-amber-500/10 border border-emerald-500/20 flex items-center justify-center font-bold text-lg shake-icon shrink-0">
                            🇳🇬
                          </div>
                          <div className="space-y-1.5 pr-14 text-slate-300">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded">LOCAL POWERPLAY ENGINE</span>
                            <h5 className="font-display font-bold text-base text-white">Nigeria Freelance Scaling Suite</h5>
                            <p className="text-xs text-slate-300 leading-relaxed pr-2">
                              Master the local Nigerian SME landscape with an interactive leads profiler, Naira-Paystack & WhatsApp client automation encoders, subcontractor margin calculators (spend Naira, earn USD), and a premium local business niche database.
                            </p>
                            <p className="font-mono text-sm font-black text-amber-300 pt-1">Price: ₦2,500 <span className="text-xs text-slate-500">(equiv. $1.80 USD)</span></p>
                          </div>
                        </div>

                        {/* Lock / Unlock container */}
                        <div className="mt-4 pt-4 border-t border-slate-900 flex flex-col gap-3">
                          {!(isSuperAdmin || unlockedPackages.includes("local-scale-suite")) ? (
                            <button
                              onClick={() => triggerPaystackCheckout("local-scale-suite", "Nigeria Local Freelance Scaling Suite Upgrade", 2500, "Provides full access to local leads profiling, Naira-WhatsApp automation, contracting margins, and high-yielding local SME directories.")}
                              className="w-full bg-gradient-to-r from-emerald-500 to-amber-400 hover:tracking-wide hover:from-emerald-400 hover:to-amber-300 text-slate-955 font-black text-xs py-2.5 rounded-xl cursor-pointer transition-all flex items-center justify-center gap-2 shadow-lg"
                              disabled={isProcessingPayment}
                            >
                              <Lock className="w-3.5 h-3.5" />
                              Unlock Local Scaling Suite with Paystack
                            </button>
                          ) : (
                            <div className="bg-slate-900/40 rounded-xl p-4 space-y-3.5 border border-emerald-500/10 relative">
                              <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest block font-mono font-bold">🔑 Complete Local Scaling Unlocked!</span>
                              <div className="space-y-2 text-xs">
                                <p className="text-slate-200">
                                  Excellent selection! The <strong>Nigeria Local Scaling Suite</strong> dashboard has been fully unlocked. 
                                </p>
                                <p className="text-slate-400 leading-relaxed">
                                  You can now navigate to the brand new <strong>"7. Local Scaling Suite"</strong> tab located in your navigation head above to manage automated Naira payments, analyze contractor margins, and profile high-intent local clients.
                                </p>
                                <button
                                  onClick={() => setActiveTab("local_scaling")}
                                  className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 hover:text-emerald-300 underline cursor-pointer bg-transparent border-none"
                                >
                                  Go to Local Scaling Suite Workspace ➔
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                    </div>

                    {/* Right: Client Invoice Builder utility */}
                    <div className="lg:col-span-5 space-y-5">
                      <div className="bg-slate-955 border border-slate-900 p-5 rounded-2xl shadow-xl space-y-4">
                        <div>
                          <h4 className="font-display font-black text-lg text-white flex items-center gap-1.5">
                            <span className="text-xl">🛠️</span>
                            Paystack Invoice Link Builder
                          </h4>
                          <p className="text-xs text-slate-405 mb-2">
                            Create professional invoicing breakdowns to share with clients so they can pay your Paystack pages seamlessly!
                          </p>
                        </div>

                        <div className="space-y-3 text-xs">
                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">CLIENT COMPANY NAME</label>
                            <input
                              type="text"
                              value={invoiceClientName}
                              onChange={(e) => setInvoiceClientName(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 focus:outline-none focus:border-emerald-500 text-white"
                            />
                          </div>

                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">SERVICE OFFERED</label>
                            <input
                              type="text"
                              value={invoiceServiceTitle}
                              onChange={(e) => setInvoiceServiceTitle(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 focus:outline-none focus:border-emerald-500 text-white"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">AMOUNT (NAIRA ₦)</label>
                              <input
                                type="number"
                                value={invoiceAmountNGN}
                                onChange={(e) => setInvoiceAmountNGN(Math.max(0, parseInt(e.target.value) || 0))}
                                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 focus:outline-none focus:border-emerald-500 font-mono text-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">ESTIMATED (USD $)</label>
                              <div className="w-full bg-slate-905 border border-slate-800/80 rounded-lg py-2 px-3 text-emerald-400 font-mono font-bold leading-normal">
                                ${(invoiceAmountNGN / 1500).toFixed(2)}
                              </div>
                            </div>
                          </div>

                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">DETAILED SCOPE BREAKDOWN</label>
                            <textarea
                              rows={2}
                              value={invoiceDescription}
                              onChange={(e) => setInvoiceDescription(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 focus:outline-none focus:border-emerald-500 text-slate-200"
                            />
                          </div>

                          <div className="pt-3 border-t border-slate-900 space-y-3.5">
                            <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wide block">📄 Generated Billing Pitch & Transfer Copy:</span>
                            
                            <div className="bg-slate-950 border border-slate-900 p-3.5 rounded-xl text-[11px] leading-relaxed relative font-mono text-slate-300 max-h-56 overflow-y-auto">
                              <p className="font-sans font-bold text-amber-400 mb-1">Invoice proposal copy to send client:</p>
{`Hello team at ${invoiceClientName || "[Client Name]"},

I have drafted the professional service level scope invoice for our contract.

📦 SERVICE DESCRIPTION:
- ${invoiceServiceTitle || "[Service Title]"}
- ${invoiceDescription || "[Description]"}

💳 DEPOSIT PAYMENT OPTIONS:
• Setup Retainer (50% Deposit): ₦${(invoiceAmountNGN / 2).toLocaleString()} NGN (~$${(invoiceAmountNGN / 3000).toFixed(2)} USD)
• Complete Project Amount: ₦${invoiceAmountNGN.toLocaleString()} NGN (~$${(invoiceAmountNGN / 1500).toFixed(2)} USD)

Secure deposit processing link:
[👉 PASTE YOUR PAYSTACK PAYMENT PAGE LINK HERE] (We accept local/foreign Cards & Direct Transfers)

Please let me know once completed so we can allocate development servers immediately.

Kind regards,
${senderName || "[Your Name]"}`}
                            </div>

                            <button
                              onClick={() => {
                                const text = `Hello team at ${invoiceClientName || "[Client Name]"},\n\nI have drafted the professional service level scope invoice for our contract.\n\n📦 SERVICE DESCRIPTION:\n- ${invoiceServiceTitle || "[Service Title]"}\n- ${invoiceDescription || "[Description]"}\n\n💳 DEPOSIT PAYMENT OPTIONS:\n• Setup Retainer (50% Deposit): ₦${(invoiceAmountNGN / 2).toLocaleString()} NGN (~$${(invoiceAmountNGN / 3000).toFixed(2)} USD) \n• Complete Project Amount: ₦${invoiceAmountNGN.toLocaleString()} NGN (~$${(invoiceAmountNGN / 1500).toFixed(2)} USD)\n\nSecure deposit processing link:\n[👉 PASTE YOUR PAYSTACK PAYMENT PAGE LINK HERE]\n\nPlease let me know once completed so we can allocate development servers immediately.\n\nKind regards,\n${senderName || "[Your Name]"}`;
                                navigator.clipboard.writeText(text);
                                setIsInvoiceCopied(true);
                                setTimeout(() => setIsInvoiceCopied(false), 2500);
                              }}
                              className="w-full bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:text-white font-bold text-xs py-2 px-3 rounded-xl cursor-pointer transition-colors flex items-center justify-center gap-1"
                            >
                              {isInvoiceCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                                  Copied Invoice Proposal!
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  Copy complete invoice Pitch Message
                                </>
                              )}
                            </button>

                            <div className="bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl text-[11px] leading-relaxed text-slate-350 bg-slate-900 border-slate-800">
                              <span className="font-bold text-white block mb-1">💡 Pro Tips on Paystack billing for Freelancers:</span>
                              1. Create a free Paystack account at Paystack.com.<br />
                              2. Go to <strong>Product Pages</strong> -&gt; <strong>Create One-off Page</strong>.<br />
                              3. Name it and paste the checkout link into the bracket above so clients pay via Card/USSD/Wire instantly. Let's make that money!
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>

                  </div>

                </div>
              )}

              {/* TAB 7: NIGERIAN LOCAL Freelance Scaling Suite */}
              {activeTab === "local_scaling" && (
                <div className="space-y-6 animate-fade-in" id="local-scaling-workspace">
                  
                  {/* Header */}
                  <div className="bg-gradient-to-r from-emerald-950/40 via-purple-950/20 to-slate-955 border border-slate-900 rounded-3xl p-6 sm:p-8 relative overflow-hidden">
                    <div className="absolute right-0 top-0 -mr-16 -mt-16 w-48 h-48 rounded-full bg-emerald-500/5 blur-2xl pointer-events-none"></div>
                    <div className="absolute left-1/3 bottom-0 -ml-16 -mb-16 w-48 h-48 rounded-full bg-purple-500/5 blur-2xl pointer-events-none"></div>
                    
                    <div className="relative z-10 space-y-3">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider">
                        🇳🇬 NIGERIAN LOCAL SCALE-UP WORKSPACE
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
                        Dominate Domestic SMEs with <span className="bg-gradient-to-r from-emerald-400 to-amber-300 bg-clip-text text-transparent">Automatic Workflows</span>
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-305 leading-relaxed max-w-2xl font-medium text-slate-300">
                        Foreign platforms are saturated, but Nigeria's high-intent SME market is starving for elite technical value. Build a premium local agency, automate WhatsApp invoice delivery, and split margins by subcontracting safely.
                      </p>
                    </div>
                  </div>

                  {!(isSuperAdmin || unlockedPackages.includes("local-scale-suite")) ? (
                    /* Locked View */
                    <div className="bg-slate-955 border border-slate-900 rounded-3xl p-6 sm:p-8 relative overflow-hidden text-center space-y-6">
                      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm z-0"></div>
                      
                      <div className="relative z-10 max-w-xl mx-auto space-y-6 pt-4 pb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-emerald-500/25 to-amber-500/20 rounded-2xl flex items-center justify-center text-3xl mx-auto border border-emerald-500/30 shadow-lg shadow-emerald-500/5 animate-pulse">
                          🔒
                        </div>
                        
                        <div className="space-y-2">
                          <h4 className="font-display font-black text-xl sm:text-2xl text-white">
                            The Interactive Local Scaling Suite is Locked
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                            Upgrade to get lifetime access to the active leads tracking profiler, integrated WhatsApp Naira checkout page encoders, USD-to-Naira subcontractor profit split visualizers, and premium local industry directories.
                          </p>
                        </div>

                        {/* Bento preview highlights */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left pt-2 text-xs">
                          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-900 space-y-1">
                            <span className="font-bold text-white block">📊 Active Lead Profiling</span>
                            <span className="text-slate-400 text-[11px]">Track target local schools, clinics, realtors, identify their software leak, and pipeline total expected Naira fees.</span>
                          </div>
                          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-900 space-y-1">
                            <span className="font-bold text-white block">📱 WhatsApp Automation</span>
                            <span className="text-slate-400 text-[11px]">Draft professional client nudge messages integrated with Naira Paystack pages and trigger instant WhatsApp opens.</span>
                          </div>
                          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-900 space-y-1">
                            <span className="font-bold text-white block">🤝 Subcontractor Margin Matrix</span>
                            <span className="text-slate-400 text-[11px]">Model profit divisions: receive USD from overseas, dispatch Naira to local junior talent, keeping 75%+ spreads safely.</span>
                          </div>
                          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-900 space-y-1">
                            <span className="font-bold text-white block">📈 SME Niche Directories</span>
                            <span className="text-slate-400 text-[11px]">Browse curated lists of high-paying local sectors with preloaded revenue leaks and ready-to-dispatch pitch models.</span>
                          </div>
                        </div>

                        <div className="pt-4 space-y-2">
                          <button
                            onClick={() => triggerPaystackCheckout("local-scale-suite", "Nigeria Local Freelance Scaling Suite Upgrade", 2500, "Provides full access to local leads profiling, Naira-WhatsApp automation, contracting margins, and high-yielding local SME directories.")}
                            className="bg-gradient-to-r from-emerald-500 to-amber-400 hover:from-emerald-400 hover:to-amber-300 text-slate-950 font-black text-sm py-3 px-8 rounded-2xl cursor-pointer shadow-xl transition-all inline-flex items-center gap-2"
                            disabled={isProcessingPayment}
                          >
                            <Lock className="w-4 h-4" />
                            Unlock Interactive Local Suite (₦2,500)
                          </button>
                          <p className="text-[10px] text-slate-500 font-mono">
                            Runs on secure Paystack checkouts. Sandbox simulates actual clearance immediately.
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Unlocked Full Interactive Suite */
                    <div className="space-y-8 animate-fade-in">
                      
                      {/* Top Dual Grid: Active Leads Profiler & SME Directories */}
                      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                        
                        {/* 1. ACTIVE LOCAL LEADS PROFILER (xl:col-span-7) */}
                        <div className="xl:col-span-7 bg-slate-955 border border-slate-900 rounded-3xl p-5 sm:p-6 space-y-5">
                          <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                            <div className="flex items-center gap-2">
                              <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
                                <Users className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-display font-black text-base text-white">1. Active Local Leads Profiler</h4>
                                <p className="text-xs text-slate-400 text-slate-450 text-[11px]">Assess domestic targets, outline software vulnerabilities, and manage deals.</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="text-[10px] text-slate-450 text-slate-400 font-mono block">PROJECTED PIPELINE</span>
                              <span className="font-mono text-base font-black text-amber-300">
                                ₦{localLeadsProfile.reduce((acc, curr) => acc + (curr.status === "Deal Closed 🇳🇬💵" ? 0 : curr.estVal), 0).toLocaleString()} NGN
                              </span>
                            </div>
                          </div>

                          {/* Quick Add Form */}
                          <form onSubmit={handleSaveLocalLead} className="bg-slate-900/30 p-4 rounded-2xl border border-slate-900/60 space-y-3 text-xs">
                            <span className="text-[9px] font-bold text-emerald-400 font-mono block uppercase">➕ PROFILE NEW LOCAL TARGET SME</span>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[9px] font-bold text-slate-450 uppercase mb-1">Company / Brand Name</label>
                                <input
                                  type="text"
                                  placeholder="e.g. Gidi Boutique Hotel"
                                  value={llCompanyName}
                                  onChange={(e) => setLlCompanyName(e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-850 rounded-lg py-1.5 px-3 focus:outline-none focus:border-emerald-500 text-slate-200"
                                  required
                                />
                              </div>
                              <div>
                                <label className="block text-[9px] font-bold text-slate-455 uppercase mb-1">SME Niche Category</label>
                                <select
                                  value={llNiche}
                                  onChange={(e) => setLlNiche(e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-850 rounded-lg py-1.5 px-2 focus:outline-none focus:border-emerald-500 text-slate-300"
                                >
                                  <option value="Luxury Real Estate">Luxury Real Estate</option>
                                  <option value="Elite Private School">Elite Private School</option>
                                  <option value="High-End Wellness / Spa">High-End Wellness / Spa</option>
                                  <option value="Boutique Hospitality">Boutique Hospitality</option>
                                  <option value="Logistics & Haulage">Logistics & Haulage</option>
                                  <option value="E-commerce Store">E-commerce Store</option>
                                </select>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[9px] font-bold text-slate-455 uppercase mb-1">Location City / Hub</label>
                                <input
                                  type="text"
                                  placeholder="e.g. Wuse 2, Abuja"
                                  value={llLocation}
                                  onChange={(e) => setLlLocation(e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-850 rounded-lg py-1.5 px-3 focus:outline-none focus:border-emerald-500 text-slate-200"
                                />
                              </div>
                              <div>
                                <label className="block text-[9px] font-bold text-slate-455 uppercase mb-1">Client Decision Maker</label>
                                <input
                                  type="text"
                                  placeholder="e.g. Alhaji Kola"
                                  value={llRepName}
                                  onChange={(e) => setLlRepName(e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-850 rounded-lg py-1.5 px-3 focus:outline-none focus:border-emerald-500 text-slate-200"
                                  required
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[9px] font-bold text-slate-455 uppercase mb-1">Estimated Contract Value (₦)</label>
                                <input
                                  type="number"
                                  placeholder="₦450,000"
                                  value={llEstVal}
                                  onChange={(e) => setLlEstVal(Number(e.target.value))}
                                  className="w-full bg-slate-950 border border-slate-850 rounded-lg py-1.5 px-3 focus:outline-none focus:border-emerald-500 text-slate-200 font-mono"
                                  min={50000}
                                  step={25000}
                                />
                              </div>
                              <div>
                                <label className="block text-[9px] font-bold text-slate-455 uppercase mb-1">Initial Status</label>
                                <select
                                  value={llStatus}
                                  onChange={(e) => setLlStatus(e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-850 rounded-lg py-1.5 px-2 focus:outline-none focus:border-emerald-500 text-slate-300"
                                >
                                  <option value="Cold Outreach">Cold Outreach</option>
                                  <option value="Audit Sent">Audit Sent</option>
                                  <option value="Follow-up">Follow-up</option>
                                  <option value="Deal Closed 🇳🇬💵">Deal Closed 🇳🇬💵</option>
                                </select>
                              </div>
                            </div>

                            <div>
                              <label className="block text-[9px] font-bold text-slate-455 uppercase mb-1">Vulnerability / Revenue Leak Spotted</label>
                              <textarea
                                rows={1}
                                placeholder="e.g. They lose bookings because customers must wait hours for Instagram DMs check."
                                value={llLeak}
                                onChange={(e) => setLlLeak(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-850 rounded-lg py-1.5 px-3 focus:outline-none focus:border-emerald-500 text-slate-200"
                              />
                            </div>

                            <button
                              type="submit"
                              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-955 font-black py-2 rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1 font-bold text-slate-950"
                            >
                              <Plus className="w-3.5 h-3.5 stroke-[3]" />
                              Add & Profile Local SME Target
                            </button>
                          </form>

                          {/* Profiled Leads List Table */}
                          <div className="space-y-2.5">
                            <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider block">📋 Profiled Local Pipeline Leads:</span>
                            {localLeadsProfile.length === 0 ? (
                              <p className="text-xs text-slate-500 text-center py-4 bg-slate-950 rounded-xl border border-slate-900">No profiled local leads yet. Add one above or load from SME Directories!</p>
                            ) : (
                              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                                {localLeadsProfile.map((l: any) => (
                                  <div key={l.id} className="bg-slate-950 border border-slate-900 p-4 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-slate-800 transition-colors">
                                    <div className="space-y-1 max-w-md">
                                      <div className="flex items-center gap-2 flex-wrap">
                                        <h5 className="font-display font-black text-sm text-white">{l.companyName}</h5>
                                        <span className="text-[9px] bg-slate-900 text-slate-400 border border-slate-850 font-mono py-0.5 px-2 rounded-full">{l.niche}</span>
                                        <span className="text-[9px] text-slate-400 font-mono flex items-center gap-0.5"><MapPin className="w-2.5 h-2.5 inline mr-0.5" />{l.location}</span>
                                      </div>
                                      <p className="text-[11px] text-slate-300 pr-4 mt-1">
                                        <strong>Leak Spotted:</strong> {l.leakSpotted}
                                      </p>
                                      <div className="text-[10px] text-slate-400 flex gap-4 mt-2">
                                        <span>Decision Maker: <span className="text-slate-205 font-semibold text-slate-200">{l.representativeName}</span></span>
                                        <span>Added: <span className="font-mono">{l.dateAdded}</span></span>
                                      </div>
                                    </div>
                                    <div className="flex sm:items-center justify-between sm:justify-end gap-3 w-full md:w-auto mt-2 md:mt-0 border-t md:border-t-0 border-slate-900/60 pt-2.5 md:pt-0">
                                      <div className="text-left md:text-right shrink-0">
                                        <span className="text-[9px] text-slate-500 font-mono block">EXPECTED FEE</span>
                                        <span className="font-mono text-sm font-bold text-amber-400">₦{l.estVal.toLocaleString()}</span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <select
                                          value={l.status}
                                          onChange={(e) => handleUpdateLocalLeadStatus(l.id, e.target.value)}
                                          className={`text-[10px] font-bold py-1 px-2 rounded-lg border focus:outline-none cursor-pointer ${
                                            l.status === "Deal Closed 🇳🇬💵"
                                              ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                                              : l.status === "Audit Sent"
                                              ? "bg-amber-500/15 border-amber-500/30 text-amber-400"
                                              : "bg-slate-900 border-slate-800 text-slate-305 text-slate-300"
                                          }`}
                                        >
                                          <option value="Cold Outreach">Cold Outreach</option>
                                          <option value="Audit Sent">Audit Sent</option>
                                          <option value="Follow-up">Follow-up</option>
                                          <option value="Deal Closed 🇳🇬💵">Deal Closed 🇳🇬💵</option>
                                        </select>
                                        <button
                                          onClick={() => handleDeleteLocalLead(l.id)}
                                          className="text-slate-500 hover:text-red-400 p-1 rounded-md border border-slate-900 bg-slate-950 hover:border-red-900/40 cursor-pointer"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* 4. HIGH PAYING LOCAL SME NICHE DIRECTORIES (xl:col-span-5) */}
                        <div className="xl:col-span-5 bg-slate-955 border border-slate-900 rounded-3xl p-5 sm:p-6 space-y-5 flex flex-col justify-between">
                          <div className="space-y-1 pb-3 border-b border-slate-900">
                            <div className="flex items-center gap-2">
                              <span className="text-xl">📁</span>
                              <h4 className="font-display font-black text-base text-white">4. High-Paying Local SME Niche Directories</h4>
                            </div>
                            <p className="text-xs text-slate-400">Curated high-budget segments in Nigeria. Click to load into WhatsApp composer.</p>
                          </div>

                          <div className="space-y-3.5 flex-1 py-1 overflow-y-auto max-h-[460px] pr-1">
                            {[
                              {
                                id: "dir-1",
                                title: "Luxury Abuja Real Estate Agencies",
                                location: "Maitama / Wuse II / Asokoro",
                                budget: "₦800,000 - ₦2,500,000",
                                problem: "Instagram-reliant listings; missing dedicated premium property walk-through pages and calendar showing slots.",
                                service: "High-Speed Property Walkthrough Showcase & Tour Booking engine",
                                pitch: "We design lighting-fast, specialized walkthrough hubs for Abuja properties so off-taker leads can reserve viewing calls automatically without waiting 12 hours on WhatsApp replies."
                              },
                              {
                                id: "dir-2",
                                title: "Elite Private Schools",
                                location: "Lekki, Lagos / Gwarinpa, Abuja",
                                budget: "₦600,000 - ₦1,400,000",
                                problem: "Manual paper admission workflows and PDF newsletter downloads; poor search optimization for high-paying parents.",
                                service: "Automated Student Admission Portal & SEO Optimization bundle",
                                pitch: "An elegant parent admission system letting guardians register and submit tuition paperwork instantly, shaving off 3 weeks of administration labor."
                              },
                              {
                                id: "dir-3",
                                title: "High-End Wellness Spas & Aesthetics Clinics",
                                location: "Lekki Phase 1, Victoria Island",
                                budget: "₦350,000 - ₦800,000",
                                problem: "Instagram DM overloads leading to triple-booked calendars, causing friction for VIP customers.",
                                service: "Custom VIP Booking Scheduler & Real-time SMS confirmation system",
                                pitch: "An automated salon/spa reservation board with SMS reminders to cut empty-seat slot cancellations by up to 40%."
                              },
                              {
                                id: "dir-4",
                                title: "Niche Interstate Logistics & Haulage Players",
                                location: "Apapa, Lagos / Port Harcourt Port",
                                budget: "₦900,000 - ₦3,000,000",
                                problem: "Customers must manually phone dispatcher or send text messages to verify transit cargo locations.",
                                service: "Real-time Waybill Logistics Tracking Dashboard & Portal",
                                pitch: "A client portal for logistics tracking, keeping clients fully automated and reducing dispatch coordination work by 80%."
                              }
                            ].map((dir) => (
                              <div key={dir.id} className="bg-slate-900/50 hover:bg-slate-900 border border-slate-900 rounded-2xl p-4 space-y-3 hover:border-slate-800 transition-all flex flex-col justify-between">
                                <div className="space-y-1.5">
                                  <div className="flex justify-between items-start">
                                    <h5 className="font-display font-extrabold text-xs text-white uppercase tracking-tight">{dir.title}</h5>
                                    <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-mono font-bold">{dir.budget}</span>
                                  </div>
                                  <p className="text-[10px] text-slate-400 font-mono flex items-center gap-0.5"><MapPin className="w-2.5 h-2.5 text-amber-400" />{dir.location}</p>
                                  <p className="text-[11px] text-slate-300 leading-relaxed mt-1">
                                    <strong>Revenue Leak:</strong> {dir.problem}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setWaClientName(dir.id === "dir-1" ? "Barr. Kabir" : dir.id === "dir-2" ? "Madam Principal" : dir.id === "dir-3" ? "Mrs. Toyin" : "Alhaji Transport");
                                    setWaServiceName(dir.service);
                                    setWaNairaPrice(dir.id === "dir-1" ? 1200000 : dir.id === "dir-2" ? 750000 : dir.id === "dir-3" ? 450000 : 1500000);
                                    
                                    // Generate a mock profiled lead too
                                    setLlCompanyName(dir.title.split(" ").slice(1).join(" "));
                                    setLlNiche(dir.id === "dir-1" ? "Luxury Real Estate" : dir.id === "dir-2" ? "Elite Private School" : dir.id === "dir-3" ? "High-End Wellness / Spa" : "Logistics & Haulage");
                                    setLlRepName(dir.id === "dir-1" ? "Barr. Kabir" : dir.id === "dir-2" ? "Madam Principal" : dir.id === "dir-3" ? "Mrs. Toyin" : "Alhaji Transport");
                                    setLlLeak(dir.problem);
                                    setLlEstVal(dir.id === "dir-1" ? 1200000 : dir.id === "dir-2" ? 750000 : dir.id === "dir-3" ? 450000 : 1500050);
                                    
                                    // Set focus to automation
                                    const element = document.getElementById("naira-payment-wa-composer");
                                    if (element) {
                                      element.scrollIntoView({ behavior: "smooth" });
                                    }
                                  }}
                                  className="w-full bg-slate-950 hover:bg-slate-900 text-slate-300 hover:text-white border border-slate-850 text-[10px] uppercase font-mono font-bold py-1.5 px-3 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer mt-1 font-bold"
                                >
                                  ⚡ Load into WA Auto-Composer
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>

                      {/* Bottom Dual Grid: WhatsApp Naira Automation & Subcontractor Margins */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="naira-payment-wa-composer">
                        
                        {/* 2. NAIRA PAYMENT & WHATSAPP AUTOMATION AUTOMATION */}
                        <div className="lg:col-span-6 bg-slate-955 border border-slate-900 rounded-3xl p-5 sm:p-6 space-y-5">
                          <div className="flex items-center gap-2 pb-3 border-b border-slate-900">
                            <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
                              <Smartphone className="w-5 h-5" />
                            </div>
                            <div>
                              <h4 className="font-display font-black text-base text-white">2. Naira Payment & WhatsApp Automation</h4>
                              <p className="text-xs text-slate-400 text-slate-450">Lock in domestic deposits. Compose friction-free messages with card/transfer options.</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                            <div>
                              <label className="block text-[9px] font-bold text-slate-455 uppercase mb-1">Local Client Name</label>
                              <input
                                type="text"
                                value={waClientName}
                                onChange={(e) => setWaClientName(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 focus:outline-none focus:border-emerald-500 text-slate-200"
                                placeholder="e.g. Alhaji Dangote"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] font-bold text-slate-455 uppercase mb-1">Inquiry / Contact Phone (Optional)</label>
                              <input
                                type="text"
                                value={waClientPhone}
                                onChange={(e) => setWaClientPhone(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 focus:outline-none focus:border-emerald-500 text-slate-200 font-mono"
                                placeholder="e.g. +2348030001111"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                            <div>
                              <label className="block text-[9px] font-bold text-slate-455 uppercase mb-1">Contract service value Price (₦)</label>
                              <input
                                type="number"
                                value={waNairaPrice}
                                onChange={(e) => setWaNairaPrice(Number(e.target.value))}
                                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 focus:outline-none focus:border-emerald-500 text-slate-200 font-mono"
                                min={1000}
                                step={10000}
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] font-bold text-slate-455 uppercase mb-1">Service Leveraged</label>
                              <input
                                type="text"
                                value={waServiceName}
                                onChange={(e) => setWaServiceName(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 focus:outline-none focus:border-emerald-500 text-slate-200"
                                placeholder="e.g. Fast Booking Scheduler"
                              />
                            </div>
                          </div>

                          <div className="text-xs">
                            <label className="block text-[9px] font-bold text-slate-455 uppercase mb-1">Your Paystack Page URL or Deposit Link</label>
                            <input
                              type="text"
                              value={waPaymentPage}
                              onChange={(e) => setWaPaymentPage(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 focus:outline-none focus:border-emerald-500 text-emerald-400 font-mono"
                              placeholder="e.g. https://paystack.com/pay/my-agency-lead"
                            />
                            <p className="text-[10px] text-slate-500 mt-1 font-mono">Tip: Create a quick <strong>One-Off Payment Page</strong> on dashboard.paystack.com to accept card scans and direct transfers seamlessly!</p>
                          </div>

                          <div className="pt-3 border-t border-slate-900 text-xs space-y-3">
                            <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wide block">💬 Fully Prepared WhatsApp Pitch Copy:</span>
                            
                            <div className="bg-slate-950 border border-slate-900 p-3.5 rounded-xl text-[11px] font-mono leading-relaxed text-slate-350 max-h-48 overflow-y-auto whitespace-pre-wrap">
{`Hello ${waClientName || "Client"},

I did a visual performance audit on your active digital business setups. I noticed several gaps in the booking pipeline that may be leaking customers daily.

I've sketched a direct fix: 📦 *${waServiceName}*.

To lock this in and allocate our direct design servers immediately:
• Setup Retainer (50% Deposit): *₦${(waNairaPrice / 2).toLocaleString()} NGN*
• Complete Buyout: *₦${waNairaPrice.toLocaleString()} NGN*

You can securely clear the retainer here in 2 minutes:
👉 ${waPaymentPage || "[Your Paystack Page URL]"}
(We accept local Bank Transfers, USSD, and Card processing safely)

Please let me know once completed so we can initiate development.

Kind regards,
${senderName}`}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                              <button
                                type="button"
                                onClick={() => {
                                  const text = `Hello ${waClientName || "Client"},\n\nI did a visual performance audit on your active digital business setups. I noticed several gaps in the booking pipeline that may be leaking customers daily.\n\nI've sketched a direct fix: 📦 *${waServiceName}*.\n\nTo lock this in and allocate our direct design servers immediately:\n• Setup Retainer (50% Deposit): *₦${(waNairaPrice / 2).toLocaleString()} NGN*\n• Complete Buyout: *₦${waNairaPrice.toLocaleString()} NGN*\n\nYou can securely clear the retainer here in 2 minutes:\n👉 ${waPaymentPage || "[Your Paystack Page URL]"}\n(We accept local Bank Transfers, USSD, and Card processing safely)\n\nPlease let me know once completed so we can initiate development.\n\nKind regards,\n${senderName}`;
                                  navigator.clipboard.writeText(text);
                                  setWaMessageCopied(true);
                                  setTimeout(() => setWaMessageCopied(false), 2500);
                                }}
                                className="bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-bold text-xs py-2.5 px-3 rounded-xl cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                              >
                                {waMessageCopied ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                                    Copied WhatsApp Copy!
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    Copy Message Text
                                  </>
                                )}
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  const text = `Hello ${waClientName || "Client"},\n\nI did a visual performance audit on your active digital business setups. I noticed several gaps in the booking pipeline that may be leaking customers daily.\n\nI've sketched a direct fix: 📦 *${waServiceName}*.\n\nTo lock this in and allocate our direct design servers immediately:\n• Setup Retainer (50% Deposit): *₦${(waNairaPrice / 2).toLocaleString()} NGN*\n• Complete Buyout: *₦${waNairaPrice.toLocaleString()} NGN*\n\nYou can securely clear the retainer here in 2 minutes:\n👉 ${waPaymentPage || "[Your Paystack Page URL]"}\n(We accept local Bank Transfers, USSD, and Card processing safely)\n\nPlease let me know once completed so we can initiate development.\n\nKind regards,\n${senderName}`;
                                  const formattedPhone = waClientPhone.replace(/\D/g, "");
                                  const waUrl = formattedPhone && formattedPhone.length > 5 
                                    ? `https://api.whatsapp.com/send?phone=${formattedPhone}&text=${encodeURIComponent(text)}`
                                    : `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
                                  window.open(waUrl, "_blank");
                                }}
                                className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-black text-xs py-2.5 px-3 rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow-lg font-bold text-slate-950"
                              >
                                <Send className="w-3.5 h-3.5 stroke-[2.5]" />
                                Send via WhatsApp
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* 3. AGENCY SUBCONTRACTING & MARGIN MATRIX */}
                        <div className="lg:col-span-6 bg-slate-955 border border-slate-900 rounded-3xl p-5 sm:p-6 space-y-5">
                          <div className="flex items-center gap-2 pb-3 border-b border-slate-900">
                            <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
                              <Calculator className="w-5 h-5 text-amber-400 animate-pulse" />
                            </div>
                            <div>
                              <h4 className="font-display font-black text-base text-white">3. Agency Subcontracting & Margin Matrix</h4>
                              <p className="text-xs text-slate-400">Earn in stable USD, delegate to local Nigerian junior contractors in Naira, and pocket the margin.</p>
                            </div>
                          </div>

                          {/* Subcontracting sliders */}
                          <div className="space-y-4 text-xs">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <div className="flex justify-between items-center mb-1">
                                  <label className="block text-[9px] font-bold text-slate-455 uppercase">Overseas Client Fee (USD)</label>
                                  <span className="font-mono text-xs font-semibold text-white">${scClientUSD} USD</span>
                                </div>
                                <input
                                  type="range"
                                  min={300}
                                  max={5000}
                                  step={100}
                                  value={scClientUSD}
                                  onChange={(e) => setScClientUSD(Number(e.target.value))}
                                  className="w-full accent-emerald-400 bg-slate-900 h-1 rounded"
                                />
                              </div>
                              <div>
                                <div className="flex justify-between items-center mb-1">
                                  <label className="block text-[9px] font-bold text-slate-455 uppercase">Exchange Rate (₦/$)</label>
                                  <span className="font-mono text-xs font-semibold text-white">₦{scExchangeRate}/$</span>
                                </div>
                                <input
                                  type="range"
                                  min={1000}
                                  max={1800}
                                  step={25}
                                  value={scExchangeRate}
                                  onChange={(e) => setScExchangeRate(Number(e.target.value))}
                                  className="w-full accent-emerald-400 bg-slate-900 h-1"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <div className="flex justify-between items-center mb-1">
                                  <label className="block text-[9px] font-bold text-slate-455 uppercase">Naira to Subcontractor (₦)</label>
                                  <span className="font-mono text-xs font-semibold text-white">₦{scContractorNaira.toLocaleString()}</span>
                                </div>
                                <input
                                  type="range"
                                  min={50000}
                                  max={1200000}
                                  step={2500}
                                  value={scContractorNaira}
                                  onChange={(e) => setScContractorNaira(Number(e.target.value))}
                                  className="w-full accent-amber-400 bg-slate-900 h-1 rounded"
                                />
                              </div>
                              <div>
                                <label className="block text-[9px] font-bold text-slate-455 uppercase mb-1">Junior Contractor Role</label>
                                <select
                                  value={scRole}
                                  onChange={(e) => setScRole(e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-2 focus:outline-none focus:border-emerald-500 text-slate-300"
                                >
                                  <option value="Junior React Developer">Junior React Developer</option>
                                  <option value="Video Editor (Short-form)">Video Editor (Short-form)</option>
                                  <option value="Logo & Graphic Brand Designer">Logo & Graphic Brand Designer</option>
                                  <option value="Social Media Content Writer">Social Media Content Writer</option>
                                  <option value="Database / Backend Node Integrator">Database / Backend Node Integrator</option>
                                </select>
                              </div>
                            </div>
                          </div>

                          {/* Calculations Screen */}
                          <div className="bg-slate-900/60 border border-slate-900 p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs">
                            <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-900 space-y-1">
                              <span className="text-[9px] text-slate-500 font-mono block">CLIENT REVENUE</span>
                              <span className="font-mono text-xs font-black text-white">₦{(scClientUSD * scExchangeRate).toLocaleString()}</span>
                            </div>
                            <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-900 space-y-1">
                              <span className="text-[9px] text-red-400 font-mono block">SUBCONTRACTOR PAY</span>
                              <span className="font-mono text-xs font-black text-red-300">₦{scContractorNaira.toLocaleString()}</span>
                            </div>
                            <div className="p-2.5 bg-slate-950 rounded-xl border border-emerald-500/10 space-y-1">
                              <span className="text-[10px] text-emerald-400 font-mono block uppercase">Your Profit Profit</span>
                              <span className="font-mono text-xs font-black text-emerald-400">
                                ₦{((scClientUSD * scExchangeRate) - scContractorNaira).toLocaleString()}
                              </span>
                            </div>
                          </div>

                          {/* Coach Assessment & Advice */}
                          <div className="bg-emerald-950/20 border border-emerald-800/25 p-3 rounded-xl text-xs space-y-1 text-slate-300">
                            <span className="font-bold text-emerald-400 block font-sans">🧠 Coach Chiazor's Arbitrage Assessment:</span>
                            <p className="text-slate-300 leading-normal">
                              {((scClientUSD * scExchangeRate) - scContractorNaira) / (scClientUSD * scExchangeRate) > 0.7 ? (
                                "Onye-ije! Absolute Supreme Arbitrage! You are retaining over 70% of the project value while paying a Nigerian junior a highly competitive Local Naira salary. Keep dispatching instructions, enforce strict QA reviews, and stack those dollars!"
                              ) : ((scClientUSD * scExchangeRate) - scContractorNaira) / (scClientUSD * scExchangeRate) > 0.4 ? (
                                "Good arbitrage leverage (40%-70%). Make sure to define boundaries so the junior developer doesn't exceed milestone bounds. You keep a solid buffer for administrative adjustments and review cycles."
                              ) : (
                                "Warning! Your subcontracting margins are too thin (under 40%). Try to negotiate your foreign client retainer slightly higher or use pre-built boilerplate packages to save contractor time. Tight margins can lead to deficits if revisions arise!"
                              )}
                            </p>
                          </div>

                          {/* Subcontracting template loader */}
                          <div className="space-y-2.5 pt-1 text-xs">
                            <div className="flex justify-between items-center flex-wrap gap-2">
                              <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wide">📃 Arbitrage Contract Terms Agreement Template:</span>
                              <select
                                value={scTemplate}
                                onChange={(e) => setScTemplate(e.target.value)}
                                className="text-[10px] font-bold bg-slate-900 border border-slate-850 text-slate-300 py-0.5 px-2 rounded cursor-pointer focus:outline-none"
                              >
                                <option value="general_scope">General Developer Scope Agreement</option>
                                <option value="creative_asset">Creative Media / Video Retainer Assignment</option>
                                <option value="milestone">Copywriting Milestone Delegation terms</option>
                              </select>
                            </div>

                            <div className="bg-slate-950 border border-slate-900 p-3 rounded-xl font-mono text-[10px] leading-relaxed text-slate-400 max-h-36 overflow-y-auto whitespace-pre-wrap">
                              {scTemplate === "general_scope" ? (
`1. SERVICE DELEGATION CONTRACT
This contract outlines the unilateral service representation between Independent Contractor (The Agent) and the Delegated Subcontractor (${scRole}) in Nigeria.

2. WORK PRODUCT INTELLECTUAL PROPERTY
- Subcontractor agrees that any and all assets, including source codes, diagrams, mock designs, and APIs constructed for the international project remain the absolute and exclusive property of the Agent.
- Subcontractor is prohibited from displaying complete operational code on public platforms without written release authorization.

3. COMPENSATION Retainer & Milestones
- Total compensatory reward of ₦${scContractorNaira.toLocaleString()} NGN is explicitly indexed to milestone clearance of deliverables.
- 50% paid on formal validation of initial prototype staging, remaining 50% cleared only after foreign client signs off.`
                              ) : scTemplate === "creative_asset" ? (
`1. CREATIVE MEDIA OUTSOURCING ASSIGNMENT
Contract outlines short-form asset delivery between General Producer and Subcontractor (${scRole}).

2. DELIVERABLES BOUNDS
- Subcontractor must output 20 edited high-conversions reels / short-form clips per calendar month.
- Max turnaround time for single reviews is 24 hours.

3. RETENTION CLEARANCE
- Payout of ₦${scContractorNaira.toLocaleString()} NGN occurs on the 30th of the calendar month, contingent on client visual confirmations.`
                              ) : (
`1. TECHNICAL WRITING SERVICE SUB-DELEGATION
Agreement establishes deliverables between Contractor and Copywriter (${scRole}).

2. COPYRIGHT CLAUSE
- Subcontractor forfeits all copyright claims, technical authorship credits, and search-page byline rights on delivered pieces.

3. SETTLEMENT OF PAYMENT
- Milestone settlement of ₦${scContractorNaira.toLocaleString()} NGN cleared upon complete evaluation of editorial indexes.`
                              )}
                            </div>
                          </div>
                        </div>

                      </div>

                    </div>
                  )}

                </div>
              )}

              {/* TAB 8: FREELANCER RESOURCE LIBRARY & LEGAL VAULT */}
              {activeTab === "resources" && (
                <div className="space-y-4 animate-fade-in" id="resource-library-tab-panel">
                  <ResourceLibrary userSkill={blueprint?.skill || inputSkill} />
                </div>
              )}

            </div>
          </div>
        </div>
        )}

        {/* Persistently Mounted "Get Paid In USD" Guide Section */}
        {showUSDGuide && (
          <section className="mt-12 bg-slate-950 border border-amber-500/30 rounded-3xl p-6 sm:p-8 relative overflow-hidden transition-all duration-300 animate-fade-in" id="usd-payout-guidebook">
            <div className="absolute right-0 top-0 -mr-16 -mt-16 w-60 h-60 rounded-full bg-amber-500/5 blur-3xl pointer-events-none"></div>
            
            <div className="flex justify-between items-start gap-4 mb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">💵</span>
                <div>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-white">
                    The Ultimate Nigerian Freelancer USD Cashout Playbook
                  </h3>
                  <p className="text-xs text-amber-300 font-mono">
                    Updated for 2026 Currency Policies and Bank Channels
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowUSDGuide(false)}
                className="text-slate-500 hover:text-white font-bold text-xs uppercase px-2.5 py-1.5 rounded-lg border border-slate-800 bg-slate-900 cursor-pointer"
              >
                Close Playbook [X]
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4 text-xs">
              {/* Box 1: Grey & Geegpay */}
              <div className="bg-slate-900 p-4 rounded-2xl border border-slate-850 space-y-3">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-emerald-400" />
                  <h4 className="font-display font-extrabold text-sm text-slate-100">Virtual Bank Platforms</h4>
                </div>
                <p className="text-slate-400">
                  Most international freelance platforms require a US/UK/EU bank routing number. Since local banks charge ridiculous wire transfer fees, use virtual dollar accounts:
                </p>
                <div className="space-y-1.5 font-sans font-semibold text-slate-300">
                  <div className="flex justify-between text-[11px] p-2 bg-slate-950 rounded border border-slate-850">
                    <span>📱 Geegpay.africa</span>
                    <span className="text-emerald-400">Instant routing</span>
                  </div>
                  <div className="flex justify-between text-[11px] p-2 bg-slate-950 rounded border border-slate-850">
                    <span>📱 Grey.co</span>
                    <span className="text-emerald-400">USD & EUR accounts</span>
                  </div>
                  <div className="flex justify-between text-[11px] p-2 bg-slate-950 rounded border border-slate-850">
                    <span>📱 Payoneer.com</span>
                    <span className="text-emerald-400">Best for Upwork/Fiverr</span>
                  </div>
                </div>
              </div>

              {/* Box 2: Domiciliary accounts */}
              <div className="bg-slate-900 p-4 rounded-2xl border border-slate-850 space-y-3">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-amber-400" />
                  <h4 className="font-display font-extrabold text-sm text-slate-100">Local Domiciliary Banks</h4>
                </div>
                <p className="text-slate-400">
                  If you have corporate USD tier gigs, request a virtual bank routing or open a physical **Domiciliary Bank Account** with traditional banks:
                </p>
                <div className="space-y-1.5 text-slate-350 leading-relaxed font-sans list-disc pl-1.5">
                  <p>• <strong>Access Bank, GTBank, Zenith:</strong> Standard USD Domiciliary Accounts.</p>
                  <p>• <strong>How to cash out:</strong> You can physically withdraw USD bills from the bank counter and swap at par with local exchange offices, or send to local financial apps through stablecoins/swap mechanisms.</p>
                  <p>• Avoid direct bank currency automated debit swaps because they often use low official rates.</p>
                </div>
              </div>

              {/* Box 3: Tax, Contracts, and Caution */}
              <div className="bg-slate-900 p-4 rounded-2xl border border-slate-850 space-y-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <h4 className="font-display font-extrabold text-sm text-slate-100">Contracts & Safe Invoicing</h4>
                </div>
                <p className="text-slate-400">
                  To protect your sweat from foreign companies who might try to cheat or skip payouts:
                </p>
                <div className="space-y-1.5 text-slate-350 leading-relaxed">
                  <p>• <strong>50% Upfront Policy:</strong> Never start work without a minimum 30-50% upfront commitment, especially for custom design or engineering work.</p>
                  <p>• <strong>Use Milestones:</strong> Set milestones in writing (e.g. 1st Draft = 25%, final delivery = remaining balance).</p>
                  <p>• For invoices, use standard free builders like **Invoice Generator** or templates inside **Canva/Notion** to look exceedingly elite and credible.</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ADMIN CONFIGURATION & PAYSTACK KEY SETTINGS MODAL */}
        {showSettingsModal && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 z-50 animate-fade-in" id="paystack-settings-dialog">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl sm:rounded-3xl max-w-lg w-full max-h-[90dvh] overflow-y-auto p-5 sm:p-8 space-y-5 relative shadow-2xl">
              <div className="absolute right-0 top-0 -mr-16 -mt-16 w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="flex justify-between items-start gap-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                    <Settings className="w-5 h-5 text-emerald-400 animate-spin [animation-duration:8s]" />
                  </div>
                  <div>
                    <h3 className="font-display font-black text-lg text-white">
                      Admin Monetization Suite
                    </h3>
                    <p className="text-[11px] text-slate-400 font-mono font-medium">
                      Configure Ayo's Paystack App Credentials
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSettingsModal(false)}
                  className="text-slate-500 hover:text-white font-black text-xs px-2.5 py-1.5 rounded-lg border border-slate-800 bg-slate-950 cursor-pointer transition-colors"
                >
                  [X] Close
                </button>
              </div>

              <div className="space-y-4 text-xs">
                
                <div className="bg-emerald-950/20 border border-emerald-800/30 p-3.5 rounded-xl space-y-1.5 text-slate-300">
                  <span className="font-bold text-white block">💵 How is this app monetized?</span>
                  By entering your Paystack API Public Key below or in `.env`, your end-users will see active checkout triggers. Users can pay ₦1,500 to unlock professional proposal kit upgrades or ₦15,000 to enroll in your coaching mastermind. 100% of the funds go directly into your linked Nigerian account!
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5 flex justify-between">
                      <span>YOUR PAYSTACK PUBLIC KEY (starts with pk_)</span>
                      <a href="https://dashboard.paystack.com/#/settings/developer" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">Get Key ↗</a>
                    </label>
                    <input
                      type="text"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3.5 focus:outline-none focus:border-emerald-500 font-mono text-slate-200"
                      placeholder="pk_test_... or pk_live_..."
                      value={paystackPublicKey}
                      onChange={(e) => {
                        const val = e.target.value.trim();
                        setPaystackPublicKey(val);
                        localStorage.setItem("paystack_public_key", val);
                      }}
                    />
                    <span className="text-[10px] text-slate-500 block mt-1">
                      💡 For testing, use your Paystack Test Public Key (e.g. <code>pk_test_xxxx...</code>). Users can complete mock checkouts without spending actual money!
                    </span>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">
                      ADMIN / MERCHANT NOTIFICATION EMAIL
                    </label>
                    <input
                      type="email"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3.5 focus:outline-none focus:border-emerald-500 font-mono text-slate-200"
                      placeholder="e.g. merchant@company.com"
                      value={paystackEmail}
                      onChange={(e) => {
                        const val = e.target.value.trim();
                        setPaystackEmail(val);
                        localStorage.setItem("paystack_user_email", val);
                      }}
                    />
                    <span className="text-[10px] text-slate-500 block mt-1">
                      Receiver of transaction notifications.
                    </span>
                  </div>
                </div>

                <div className="border-t border-slate-850 pt-3 space-y-2">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">🔧 Project Variable Environment Method:</span>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    You can permanently avoid entering credential parameters in the UI by pasting your Paystack key directly inside the workspace <strong><code>.env</code></strong> configuration parameter variable:
                  </p>
                  <pre className="bg-slate-950 p-2.5 rounded border border-slate-850 text-[10px] font-mono text-emerald-350 select-all overflow-x-auto">
                    VITE_PAYSTACK_PUBLIC_KEY="pk_live_YOUR_PAYSTACK_LIVE_KEY"
                  </pre>
                </div>

                <button
                  onClick={() => {
                    setShowSettingsModal(false);
                    alert("Application checkout credentials successfully updated!");
                  }}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs py-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                  Save Setup Configuration & Exit
                </button>

              </div>
            </div>
          </div>
        )}

        {/* DYNAMIC HIGH-FIDELITY PAYSTACK CHECKOUT SIMULATOR (SANDBOX OVERLAY) */}
        {simulatedCheckoutPackage && (
          <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 z-50 animate-fade-in" id="paystack-interactive-simulator">
            <div className="bg-slate-900 border border-slate-850 rounded-2xl sm:rounded-3xl max-w-sm w-full max-h-[90dvh] overflow-y-auto shadow-2xl relative flex flex-col">
              
              {/* Paystack Styled header */}
              <div className="bg-emerald-950/40 p-4 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-sans font-black tracking-tighter text-emerald-400 text-lg">paystack</span>
                  <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-mono uppercase font-bold tracking-wider">SANDBOX</span>
                </div>
                <button
                  onClick={() => {
                    setSimulatedCheckoutPackage(null);
                    setPaymentStep("idle");
                  }}
                  className="text-slate-400 hover:text-white font-bold text-xs"
                >
                  Cancel [X]
                </button>
              </div>

              {/* Amount Display */}
              <div className="p-5 bg-slate-950 border-b border-slate-900 text-center space-y-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">PAYMENT TO GSTech APPS</span>
                <h4 className="font-display font-black text-3xl text-slate-100">
                  ₦{simulatedCheckoutPackage.priceNGN.toLocaleString()}
                </h4>
                <p className="text-xs text-slate-400 font-medium">
                  {simulatedCheckoutPackage.name}
                </p>
                <p className="text-[10px] text-slate-500">
                  Secured by sandbox authorization pipeline
                </p>
              </div>

              {/* Main Simulated body container */}
              <div className="p-6 text-xs flex-1 min-h-[290px] flex flex-col justify-between">
                
                {/* Step 1: Method Selector */}
                {paymentStep === "method" && (
                  <div className="space-y-4 my-auto">
                    <p className="text-center text-slate-300 font-bold">Select Simulated Payment Channel:</p>
                    
                    <button
                      onClick={() => {
                        setChosenPayMethod("card");
                        setPaymentStep("card_input");
                      }}
                      className="w-full bg-slate-950 hover:bg-slate-850 hover:border-emerald-500/40 border border-slate-800 p-4.5 rounded-2xl flex items-center justify-between transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <CreditCard className="w-5 h-5 text-emerald-400" />
                        <div className="text-left">
                          <span className="font-bold text-white block">Pay with Simulated Card</span>
                          <span className="text-[10px] text-slate-500">MasterCard / Visa / Verve Sandbox</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </button>

                    <button
                      onClick={() => {
                        setChosenPayMethod("bank");
                        setPaymentStep("bank_transfer");
                      }}
                      className="w-full bg-slate-950 hover:bg-slate-850 hover:border-emerald-500/40 border border-slate-800 p-4.5 rounded-2xl flex items-center justify-between transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <Building className="w-5 h-5 text-amber-400" />
                        <div className="text-left">
                          <span className="font-bold text-white block">Simulate Bank Transfer</span>
                          <span className="text-[10px] text-slate-500">GTBank, Zenith, Access mock wire</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </button>
                  </div>
                )}

                {/* Step 2a: Card Input details */}
                {paymentStep === "card_input" && (
                  <div className="space-y-4">
                    <div className="space-y-2.5">
                      <div>
                        <label className="block text-[8px] font-bold text-slate-400 uppercase mb-1">MOCK CARD NUMBER</label>
                        <input
                          type="text"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-center tracking-widest font-mono text-white focus:outline-none"
                          value={simCardNumber}
                          onChange={(e) => setSimCardNumber(e.target.value)}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[8px] font-bold text-slate-400 uppercase mb-1">EXPIRY DATE</label>
                          <input
                            type="text"
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-center font-mono text-white focus:outline-none"
                            value={simExpiry}
                            onChange={(e) => setSimExpiry(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-[8px] font-bold text-slate-400 uppercase mb-1">CVV</label>
                          <input
                            type="password"
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-center font-mono text-white focus:outline-none"
                            value={simCvv}
                            onChange={(e) => setSimCvv(e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[8px] font-bold text-slate-405 uppercase mb-1">SECURE 4-DIGIT CARD PIN</label>
                        <input
                          type="password"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-center font-mono text-white focus:outline-none tracking-widest"
                          value={simPin}
                          onChange={(e) => setSimPin(e.target.value.substring(0, 4))}
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => setPaymentStep("otp")}
                      className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-2.5 rounded-xl cursor-pointer shadow-lg mt-2 font-display uppercase tracking-wide"
                    >
                      Process Card Deposit
                    </button>
                  </div>
                )}

                {/* Step 2b: Bank transfer directions */}
                {paymentStep === "bank_transfer" && (
                  <div className="space-y-4 my-auto">
                    <p className="text-center text-slate-300">
                      Transfer exactly <strong>₦{simulatedCheckoutPackage.priceNGN.toLocaleString()}</strong> to your simulated sandbox checkout address:
                    </p>

                    <div className="bg-slate-950 border border-slate-850 p-4 rounded-2xl text-center space-y-1 font-mono">
                      <span className="text-[10px] text-slate-500 uppercase">MOCK ACCOUNT DETAILS</span>
                      <p className="font-bold text-emerald-400 text-base">WEMA BANK PASYSTACK</p>
                      <p className="text-white font-black text-lg tracking-widest">1022459918</p>
                      <p className="text-[10px] text-slate-400 mt-1">Beneficiary: GSTech Paystack Host</p>
                    </div>

                    <button
                      onClick={handleSimulatedPaymentSuccess}
                      className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-2.5 rounded-xl cursor-pointer shadow-lg font-display uppercase tracking-wider"
                    >
                      ✓ I have Completed the Transfer
                    </button>
                  </div>
                )}

                {/* Step 3: OTP pin page */}
                {paymentStep === "otp" && (
                  <div className="space-y-4 my-auto">
                    <div className="text-center space-y-1.5">
                      <p className="font-bold text-white text-sm">One-Time-Password Required</p>
                      <p className="text-slate-400">Enter the mock 6-digit confirmation code we sent to your verification wire phone.</p>
                    </div>

                    <input
                      type="text"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 uppercase text-center text-lg font-mono tracking-widest text-emerald-400"
                      placeholder="1 2 3 4 5 6"
                      value={simOtp}
                      onChange={(e) => setSimOtp(e.target.value)}
                    />

                    <button
                      onClick={handleSimulatedPaymentSuccess}
                      className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-2.5 rounded-xl cursor-pointer shadow-lg text-xs uppercase"
                    >
                      Authorize Transaction
                    </button>
                  </div>
                )}

                {/* Step 4: Loading processing status */}
                {paymentStep === "processing" && (
                  <div className="my-auto text-center space-y-4">
                    <div className="w-12 h-12 border-4 border-dashed border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <div className="space-y-1">
                      <p className="font-bold text-white uppercase text-xs tracking-wider">Processing Transfer...</p>
                      <p className="text-[10px] text-slate-400">Talking to bank server. Please do not close this modal dialog window.</p>
                    </div>
                  </div>
                )}

                {/* Step 5: Success complete */}
                {paymentStep === "success" && (
                  <div className="my-auto text-center space-y-4 animate-fade-in animate-pulse">
                    <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-400 rounded-full flex items-center justify-center mx-auto text-emerald-400 text-2xl font-black">
                      ✓
                    </div>
                    <div className="space-y-1">
                      <p className="font-black text-white text-base uppercase">Deposit Received!</p>
                      <p className="text-xs text-emerald-400 font-mono">Simulated Reference: PAYSTACK_MOCK_{Math.floor(Math.random() * 88888 + 11111)}</p>
                      <p className="text-[10px] text-slate-400 mt-2">Unlocking your newly purchased premium features...</p>
                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>
        )}

        {/* STANDALONE RESOURCE LIBRARY MODAL (HEADER QUICK ACCESS) */}
        {showResourceLibraryModal && (
          <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 z-50 animate-fade-in" id="resource-library-quick-modal">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl sm:rounded-3xl max-w-6xl w-full max-h-[92dvh] overflow-y-auto p-3 sm:p-8 space-y-4 sm:space-y-6 relative shadow-2xl">
              <div className="flex justify-between items-center gap-3 pb-3 sm:pb-4 border-b border-slate-800 sticky top-0 bg-slate-900/95 backdrop-blur z-20">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center shrink-0">
                    <FolderDown className="w-4 h-4 sm:w-5 sm:h-5 text-sky-400" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-black text-base sm:text-xl text-white truncate">
                      Freelancer Resource Vault
                    </h3>
                    <p className="hidden sm:block text-xs text-slate-400 truncate">
                      Downloadable checklists, contracts, and SOPs for Nigerian & international remote talent
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowResourceLibraryModal(false)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center gap-1.5 text-slate-300 hover:text-white font-bold text-xs px-3 py-2 rounded-xl border border-slate-800 bg-slate-950 cursor-pointer transition-colors shrink-0"
                  aria-label="Close resource vault"
                >
                  <X className="w-4 h-4" />
                  <span className="hidden sm:inline">Close</span>
                </button>
              </div>

              <ResourceLibrary userSkill={blueprint?.skill || inputSkill || "Tech Freelancer"} />
            </div>
          </div>
        )}


        {/* educational general faq section */}
        <section className="mt-12 border-t border-slate-900 pt-10">
          <h3 className="font-display font-extrabold text-lg text-white mb-6 text-center">
            Frequently Asked Questions for Nigerian Tech Hustlers
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-900 space-y-2">
              <h4 className="font-display font-bold text-sm text-slate-200">
                ❓ Can a beginner with zero completed clients use this coach?
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Absolutely! Tell the coach you are "Beginner". Coach Chiazor will curate **Portfolio Project Briefs**. Do not apply to jobs looking poor. Spend the next 2 weeks completing those 3 mock project briefs, post them on public link portfolios, and suddenly you are an intermediate level talent with real works!
              </p>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-900 space-y-2">
              <h4 className="font-display font-bold text-sm text-slate-200">
                ❓ How do I handle international clients who don't trust Nigeria?
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Trust is built through professional documentation, videos, and portfolio depth. Use Loom to capture a 3-minute screen recording explaining your portfolio or the client's problem. When they see your face and hear your deep technical mastery, nationality fades away. Your skill is universal!
              </p>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-900 space-y-2">
              <h4 className="font-display font-bold text-sm text-slate-200">
                ❓ I don't have a high-end laptop. Can I monetize too?
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Yes! Skills like **Social Media Management**, **AI Prompting**, and high-impact **Writing** can be executed comfortably on standard smartphones or mid-range devices. Focus first on high-value writing, strategy, or community building, save up your first $500, and upgrade your laptop.
              </p>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-900 space-y-2">
              <h4 className="font-display font-bold text-sm text-slate-200">
                ❓ How frequently does pricing change in Nigeria?
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Inflation moves fast. We suggest indexing your services in USD benchmark, and converting to Naira inside invoices at the actual bank rates. This preserves your buying power and saves your income from currency erosion.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* Footer copyright */}
      <footer className={`border-t border-slate-900/60 bg-slate-950/40 py-8 text-center mt-12 sm:mt-16 text-xs text-slate-500 ${blueprint && !isGenerating ? "pb-24 lg:pb-8" : "pb-8"}`}>
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-mono">GSTECH SKILL-TO-INCOME APP — BY COACH CHIAZOR MONETIZATION ENGINE</p>
          <p>© 2026. Empowering talented youths to earn Naira 🇳🇬 and Dollars 💵 with pure, unadulterated high-income tactics.</p>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar (Thumb-Zone Navigation) */}
      {blueprint && !isGenerating && (
        <nav
          className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800/80 pb-safe"
          aria-label="Mobile navigation"
          id="mobile-bottom-nav"
        >
          <div className="grid grid-cols-5 h-15 items-center">
            <button
              onClick={() => {
                setActiveTab("opportunities");
                document.getElementById("dashboard-tabs-bar")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`flex flex-col items-center justify-center min-h-[48px] text-[10px] font-bold transition-colors cursor-pointer ${
                activeTab === "opportunities" ? "text-emerald-400" : "text-slate-400"
              }`}
            >
              <TrendingUp className="w-5 h-5 mb-0.5" />
              <span>Gigs</span>
            </button>

            <button
              onClick={() => {
                setActiveTab("pricing");
                document.getElementById("dashboard-tabs-bar")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`flex flex-col items-center justify-center min-h-[48px] text-[10px] font-bold transition-colors cursor-pointer ${
                activeTab === "pricing" ? "text-emerald-400" : "text-slate-400"
              }`}
            >
              <DollarSign className="w-5 h-5 mb-0.5" />
              <span>Pricing</span>
            </button>

            <button
              onClick={() => {
                setActiveTab("local_scaling");
                document.getElementById("dashboard-tabs-bar")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`flex flex-col items-center justify-center min-h-[48px] text-[10px] font-bold transition-colors cursor-pointer ${
                activeTab === "local_scaling" ? "text-emerald-400" : "text-slate-400"
              }`}
            >
              <MapPin className="w-5 h-5 mb-0.5" />
              <span>Local</span>
            </button>

            <button
              onClick={() => {
                setActiveTab("resources");
                document.getElementById("dashboard-tabs-bar")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`flex flex-col items-center justify-center min-h-[48px] text-[10px] font-bold transition-colors cursor-pointer ${
                activeTab === "resources" ? "text-sky-400" : "text-slate-400"
              }`}
            >
              <FolderDown className="w-5 h-5 mb-0.5" />
              <span>Vault</span>
            </button>

            <button
              onClick={() => {
                document.getElementById("coach-conversational-qa")?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="flex flex-col items-center justify-center min-h-[48px] text-[10px] font-bold text-amber-300 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 mb-0.5" />
              <span>Coach</span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
