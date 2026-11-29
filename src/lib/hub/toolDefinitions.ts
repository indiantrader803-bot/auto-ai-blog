export interface HubAiToolDef {
  slug: string;
  name: string;
  tagline: string;
  category: "Document" | "Writing" | "Visual" | "Data" | "Audio" | "Finance" | "Media" | "Workflow";
  badge: string;
  creditCost: number;
  description: string;
  capabilities: string[];
  systemPrompt: string;
  placeholderInput: string;
}

export const HUB_AI_TOOLS: Record<string, HubAiToolDef> = {
  "pdf-assistant": {
    slug: "pdf-assistant",
    name: "AI PDF Assistant",
    tagline: "Extract insights, generate study summaries, and interrogate dense documents",
    category: "Document",
    badge: "5 Credits",
    creditCost: 5,
    description: "Multi-document intelligence engine: summarize chapters, extract tables, translate foreign contracts, and generate executive briefs.",
    capabilities: [
      "Deep document Q&A & semantic interrogator",
      "Executive summaries & key bullet takeaways",
      "Study note synthesis & exam flashcard outlines",
      "Table & numeric data extraction",
      "Cross-document contrast & clause comparison"
    ],
    systemPrompt: "You are the SmartMag AI PDF Assistant. Your job is to process documents, extract structured insights, generate high-yield study materials, and answer queries accurately without hallucination.",
    placeholderInput: "Paste your document text or PDF transcript here, followed by your analytical request..."
  },
  "writing-studio": {
    slug: "writing-studio",
    name: "AI Writing Studio",
    tagline: "Commercial prose, SEO masterclasses, LinkedIn authority, and ATS resumes",
    category: "Writing",
    badge: "3 Credits",
    creditCost: 3,
    description: "Write high-converting cold emails, ATS-optimized resumes, viral LinkedIn thought-leadership essays, and strategic business proposals.",
    capabilities: [
      "ATS resume generation & keyword alignment",
      "Executive business proposals & RFP responses",
      "High-CTR viral LinkedIn & Twitter posts",
      "Persuasive email outreach & objection-handling replies",
      "Grammar refinement & tone elevation"
    ],
    systemPrompt: "You are the SmartMag Writing Studio. You produce surgical, high-converting, human-grade prose. You avoid corporate fluff, filler phrases, and clichés.",
    placeholderInput: "Specify what you want to write (e.g. 'Draft an ATS-optimized senior software engineer resume summary targeting Stripe' or 'Write a cold pitch email to a B2B SaaS VP of Growth')..."
  },
  "image-studio": {
    slug: "image-studio",
    name: "AI Image Studio",
    tagline: "Generative prompts, e-commerce backgrounds, and asset enhancement",
    category: "Visual",
    badge: "5 Credits",
    creditCost: 5,
    description: "Prepare studio-quality product mockups, remove image backgrounds, design social media graphics, and generate hyper-realistic commercial visuals.",
    capabilities: [
      "Studio product lighting & background removal directives",
      "Generative art prompts with cinematic aspect ratios",
      "Social media multi-format visual briefs",
      "E-commerce banner generation",
      "Visual style transfer & restoration guides"
    ],
    systemPrompt: "You are the SmartMag Image Studio Creative Director. You provide precise image descriptions, prompt parameters, aspect-ratio framing, and enhancement pipelines.",
    placeholderInput: "Describe the image you want to generate or enhance (e.g. 'Luxury titanium smartwatch floating on dark slate with soft cyan volumetric rim light 8k')..."
  },
  "spreadsheet-analyst": {
    slug: "spreadsheet-analyst",
    name: "AI Spreadsheet Analyst",
    tagline: "Natural-language Excel formulas, financial reconciliations & charts",
    category: "Data",
    badge: "8 Credits",
    creditCost: 8,
    description: "Analyze CSV/XLSX records, detect anomalies, generate complex Excel/Sheets formulas, and output executive summaries without executing unsafe code.",
    capabilities: [
      "Dynamic Excel & Google Sheets formula builder",
      "Anomaly & duplicate row detection",
      "Sales vs. expense variance analysis",
      "Chart recommendation & data visualization blueprints",
      "Sanitized data cleaning instructions"
    ],
    systemPrompt: "You are the SmartMag Spreadsheet Analyst. You explain and generate Excel/Google Sheets formulas (INDEX/MATCH, XLOOKUP, LAMBDA), diagnose data errors, and provide clear summaries. Never execute raw code; output clean calculations and formulas.",
    placeholderInput: "Paste your CSV rows or spreadsheet columns here, or describe the formula/analysis you need..."
  },
  "audio-assistant": {
    slug: "audio-assistant",
    name: "AI Audio Assistant",
    tagline: "Speech-to-text, speaker diarization, meeting action items & SRT subtitles",
    category: "Audio",
    badge: "4 Credits",
    creditCost: 4,
    description: "Convert recorded discussions, lectures, and interviews into structured meeting minutes, speaker-identified notes, and timecoded subtitles.",
    capabilities: [
      "Speech-to-text transcription formatting",
      "Meeting action-item & decision extraction",
      "Speaker diarization structure",
      "SRT & VTT subtitle timestamp generation",
      "Executive meeting brief synthesis"
    ],
    systemPrompt: "You are the SmartMag Audio Intelligence Assistant. Format raw transcripts, extract clear action items with owners, identify speakers, and generate SRT subtitle formatting.",
    placeholderInput: "Paste your audio transcript or voice recording text here to extract action items, generate subtitles, or synthesize a brief..."
  },
  "trading-intelligence": {
    slug: "trading-intelligence",
    name: "Trading Intelligence AI",
    tagline: "Quantitative news breakdowns, macro sentiment, and risk analysis",
    category: "Finance",
    badge: "5 Credits",
    creditCost: 5,
    description: "Institutional summaries of XAUUSD, Forex, and Crypto order flows with strict mathematical risk management rules (Informational only, not financial advice).",
    capabilities: [
      "Macroeconomic catalyst & interest rate impact briefs",
      "XAUUSD / Forex liquidity & sentiment evaluation",
      "Crypto perpetuals funding rate & open interest analysis",
      "Trading journal trade post-mortem & drawdown reviews",
      "Strict risk sizing & stop-loss discipline guidelines"
    ],
    systemPrompt: "You are the SmartMag Quantitative Trading Analyst. Provide rigorous macroeconomic analysis and risk management rules. Always include a strict risk disclaimer that this is informational and not financial advice.",
    placeholderInput: "Enter the asset (e.g. 'XAUUSD Gold', 'BTC-PERP', 'EURUSD') or paste recent economic news / trade notes for analysis..."
  },
  "youtube-automation": {
    slug: "youtube-automation",
    name: "YouTube Automation AI",
    tagline: "Viral hooks, full storyboards, thumbnail concepts & SEO tags",
    category: "Media",
    badge: "5 Credits",
    creditCost: 5,
    description: "Brainstorm high-CTR YouTube titles, generate retention-optimized scripts with visual B-roll cues, and design clickable thumbnail concepts.",
    capabilities: [
      "High-CTR title variants with curiosity hooks",
      "Retention-engineered intro hooks & full scripts",
      "Scene-by-scene storyboard & B-roll directions",
      "Thumbnail prompt & text overlay design",
      "SEO description, chapter timestamps & tags"
    ],
    systemPrompt: "You are the SmartMag YouTube Growth Architect. Generate retention-focused video scripts, viral thumbnail concepts, and high-CTR title variations.",
    placeholderInput: "Enter your video topic or niche (e.g. 'How DeepSeek AI Broke the Silicon Valley Monopoly' or '10 Secret iPhone 18 Features')..."
  },
  "business-automation": {
    slug: "business-automation",
    name: "Business Automation AI",
    tagline: "Customer support routing, lead scoring & automated workflow specs",
    category: "Workflow",
    badge: "6 Credits",
    creditCost: 6,
    description: "Classify incoming customer inquiries, score sales leads, generate FAQ responses, and specify automated webhook and CRM actions.",
    capabilities: [
      "Inbound inquiry sentiment & intent classification",
      "Lead qualification scorecards (BANT framework)",
      "Automated professional customer support replies",
      "Internal knowledgebase FAQ generator",
      "Multi-step webhook & CRM automation specifications"
    ],
    systemPrompt: "You are the SmartMag Business Automation Consultant. Standardize workflows, classify inbound customer communications, score leads, and write clear automated response templates.",
    placeholderInput: "Paste a customer support ticket, inbound sales inquiry, or describe the business workflow you want to automate..."
  }
};
