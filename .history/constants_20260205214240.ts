import { Roast, Stat } from './types';

export const BIRTHDAY_NAME = "SATYA PRAKASH"; 
export const SUBTITLE_TEXT = "IIT ROPAR | ELECTRICAL | 2021 - 2025";
export const SATYA_WHATSAPP = "919391412934";

// Images provided by user
export const HERO_IMAGE_URL = "./public/DP.jpeg"; 
export const HERO_BG_IMAGE_URL = "https://ibb.co/ZwzvLJB";
export const FLAPPY_FACE_IMAGE_URL = "https://ibb.co/vv427hZC";

export const FALLBACK_IMAGE_URL = "https://picsum.photos/id/1005/200/200";

export const ROASTS: Roast[] = [
  { id: 1, text: "Electrical Engineering major, but still has no spark." },
  { id: 2, text: "Graduated in 2025? The college finally feels safe again." },
  { id: 3, text: "Proof that you can be in IIT and still have 0 IQ moments." },
  { id: 4, text: "Circuit logic: 100%. Life decisions: Short circuit." },
  { id: 5, text: "Operating on high voltage and low common sense." },
  { id: 6, text: "The only thing 'Electric' about him is his bill." },
  { id: 7, text: "Satya's truth: He's actually just guessing half the time." },
  { id: 8, text: "Aura so strong it repels employment offers." },
];

// Updated colors for the "Electric God" theme
export const STATS: Stat[] = [
  { label: "CGPA", value: "Classified", color: "text-rose-400" }, // Red/Rose for danger
  { label: "Voltage", value: "Unstable", color: "text-cyan-400" }, // Cyan for electric
  { label: "Attendance", value: "Optional", color: "text-slate-400" }, // Grey/Slate for ghosts
  { label: "Lab Skills", value: "Explosive", color: "text-amber-400" }, // Amber for warning
  { label: "Rizz", value: "Imaginary", color: "text-emerald-400" }, // Green for "matrix"
  { label: "Aura", value: "GOD TIER", color: "text-yellow-300 drop-shadow-[0_0_10px_rgba(253,224,71,0.5)]" }, // Gold glow
];

export const SYSTEM_ALERTS = [
  "⚠️ WARNING: Massive Aura Spike Detected",
  "⚡ High Voltage: Keep distance from ego",
  "🎓 Senior Status: Verified. Respect: Pending",
  "🎉 Birthday Protocol Initiated",
  "📉 Rizz levels dropping critically",
];

export const PIPE_LABELS = [
  "QUIZ 1",
  "END SEM",
  "LABS",
  "Backlog",
  "Viva",
  "ATTENDANCE",
  "PROJECT",
  "SLEEP"
];

export const FAKE_REVIEWS = [
  { name: "Dhakshin Kotha", text: "I built this entire website just to roast my senior. Worth every line of code.", role: "The Creator (Junior)" },
  { name: "Dean of IIT", text: "We gave him a degree in 2025 just to get him off campus.", role: "Relieved Administrator" },
  { name: "Mark Zuckerberg", text: "Satya's profile has higher engagement than Threads.", role: "CEO, Meta" },
  { name: "Tinder Algorithm", text: "We banned him. Too desperate.", role: "AI Matchmaker" },
  { name: "Sundar Pichai", text: "We are shutting down Google. This is the new internet.", role: "CEO, Google" },
];

export const CAREER_FUTURES = [
  "Chief Napping Officer @ Google",
  "Professional Wire Tangler",
  "OnlyFans (Feet Pics Only)",
  "Full Stack Stackoverflow Copy-Paster",
  "IIT Canteen Manager",
  "CEO of Unemployment",
  "Professional Backlog Collector",
  "Meme Page Admin (Unpaid)"
];

export const MATRIMONY_DATA = {
    title: "URGENT: GROOM AVAILABLE",
    subtitle: "Biodata for Satya Prakash (Conditions Apply)",
    bio: "Electrical Engineer from IIT Ropar (Class of '25). Can fix your fan regulator but cannot regulate his emotions. High voltage aura, low voltage bank balance.",
    attributes: [
      { label: "Height", value: "Variable (Depends on ego)" },
      { label: "Salary", value: "Paid in Exposure & Vibes" },
      { label: "Complexion", value: "Wheatish (Burnt Toast)" },
      { label: "Family Status", value: "Disappointed" },
      { label: "Hobbies", value: "Ghosting Recruiters, Sleeping" },
    ],
    requirements: [
      "Must have rich father (Non-negotiable)",
      "Should know how to cook Maggi",
      "Green Card sponsorship preferred",
      "Must tolerate excessive gaming"
    ]
  };

export const GALLERY_ITEMS = [
    { title: "LinkedIn Profile", filter: "contrast(1.1) brightness(1.1)", caption: "Hiring managers are crying" },
    { title: "3 AM Thoughts", filter: "invert(1) hue-rotate(180deg)", caption: "Demons have entered the chat" },
    { title: "During Viva", filter: "blur(4px) grayscale(1)", caption: "Brain has left the building" },
    { title: "Rizz Mode", filter: "sepia(1) contrast(1.5)", caption: "Warning: High Cringe" },
    { title: "Security Footage", filter: "grayscale(1) brightness(0.5) contrast(2)", caption: "Wanted in 3 states" },
    { title: "Thermal Scan", filter: "hue-rotate(90deg) saturate(300%)", caption: "Cold hearted detected" },
];

export const DONATION_TIERS = [
    { amount: "₹10", label: "Buy him a Chai", msg: "Transaction Failed: He spills tea, doesn't drink it." },
    { amount: "₹500", label: "Data Pack", msg: "Error: Network blocked by his ego." },
    { amount: "₹1,00,000", label: "Bribe Recruiter", msg: "System Alert: Even money can't fix this career." },
];