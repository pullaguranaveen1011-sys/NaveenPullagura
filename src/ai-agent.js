/**
 * Naveen AI — Dedicated Conversational Intelligence Agent
 * Grounded exclusively on Naveen Pullagura's portfolio, case studies,
 * systems thinking philosophy, design principles, and career achievements.
 */

// =============================================================================
// Grounded Knowledge Base (Curated from verified case studies & resume)
// =============================================================================
const NAVEEN_KNOWLEDGE = {
  profile: {
    name: "Naveen Pullagura",
    title: "Product Designer · Enterprise AI & B2B SaaS",
    currentCompany: "NuVeda Learning (Product Designer · Project Lead)",
    location: "Eluru, Andhra Pradesh, India",
    education: "Bachelor of Technology (B.Tech) in Engineering",
    email: "pullaguranaveen1011@gmail.com",
    phone: "+91 90323 53678",
    linkedin: "https://www.linkedin.com/in/naveen-pullagura-ab7217246/",
    behance: "https://www.behance.net/naveenpullagura",
    portfolioUrl: "https://naveenpullagura.vercel.app",
    summary:
      "Naveen is an engineering-rooted Product Designer who transforms complex enterprise chaos into intuitive, high-adoption SaaS products. With an engineering background, he breaks down massive multi-layered architectures into clear, modular components and pairs strong systems thinking with high-fidelity craft."
  },

  principles: [
    {
      number: "01",
      name: "LISTEN",
      quote: "Understand the work before redesigning the workflow.",
      detail:
        "Before sketching a single wireframe or component, Naveen embeds himself in user realities. He maps actual day-to-day friction, shadow workflows, and organizational pain points rather than relying on assumed requirements."
    },
    {
      number: "02",
      name: "CLARIFY",
      quote: "Turn complexity into confident, useful decisions.",
      detail:
        "Enterprise platforms are rife with cognitive overload. Naveen strips away unnecessary cognitive baggage, progressive-discloses advanced settings, and establishes transparent mental models so users never second-guess their actions."
    },
    {
      number: "03",
      name: "CRAFT",
      quote: "Carry intent from the system down to every detail.",
      detail:
        "Craft is not superficial decoration; it is systemic precision. From mathematical design token scales and accessibility states down to micro-interactions and close design-to-code pairing with engineers, Naveen ensures the shipped product feels effortless."
    }
  ],

  caseStudies: {
    nuveda360: {
      title: "NuVeda 360",
      type: "0-to-1 SaaS Unbundling & Survey Generator",
      role: "Product Designer · Project Lead (June 2025 – Present)",
      link: "/nuveda-360.html",
      problem:
        "NuVeda had a multi-rater survey tool trapped inside a monolithic legacy LMS. Creating a 360-degree feedback survey required tedious manual entry in unformatted tables, and enterprise buyers couldn't adopt it without the full LMS suite.",
      solution:
        "Naveen unbundled the survey tool into a standalone B2B SaaS architecture. He designed a 3-tier survey builder (AI prompt assistant, templates, manual), a 3-step self-serve white-label setup wizard, and a pre-flight AI credit wallet & transaction ledger.",
      impact: [
        "Replaced deep LMS menus and manual table entry with a 3-tier guided/AI survey creation workflow.",
        "Streamlined buyer onboarding with a 3-step self-serve subdomain, branding, and verification wizard.",
        "Designed a multi-tenant white-label theming engine with live rater portal preview.",
        "Delivered tokenized Figma specs and edge states to transition the tool into standalone SaaS."
      ],
      tags: ["SaaS Unbundling", "AI Survey Generator", "Tokens Studio", "Design Systems", "Credit Economy"]
    },

    calf: {
      title: "CALF 2.0",
      type: "Enterprise Learning Management System Overhaul",
      role: "Product Designer · Project Lead (NuVeda Learning)",
      link: "/calf.html",
      problem:
        "A legacy multi-tenant LMS suffered from unstandardized typography, fragmented multi-tier navigation across 4 user roles (Admin, Manager, Facilitator, Learner), and uncapped cloud storage & email usage.",
      solution:
        "Naveen led a two-phase overhaul informed by CX client feedback loops: Phase 1 UI hygiene followed by CALF 2.0 role-tailored workspaces, a revamp of course authoring & preview, multi-tenant theming, and an 80%/95% FinOps quota & top-up hub.",
      impact: [
        "Separated shared admin menus into 4 role-scoped workspaces across upGrad, NIIT, and TransformMe deployments.",
        "Re-architected course creation and learner preview workflows informed by CX client feedback.",
        "Designed self-serve storage cleanup and credit top-up flows with soft 80%/95% warnings.",
        "Delivered a centralized Figma Tokens Studio library across Web, Tablet, and Mobile."
      ],
      tags: ["Enterprise LMS", "Role-Based Access", "FinOps Governance", "Multi-Tenant", "Design Tokens"]
    },

    nucoach: {
      title: "NU Coach",
      type: "AI Conversational Coaching & Roleplay Platform",
      role: "Product Designer · Project Lead (NuVeda Learning)",
      link: "/nu-coach.html",
      problem:
        "PM Deepak's initial Lovable AI proof-of-concept tested LLM roleplay concepts, while infinite vertical scrolling, multi-tile video grids, and missing audio failure states disrupted learner focus.",
      solution:
        "Naveen rebuilt NU Coach from scratch over an 8-week sprint into fixed voice & scenario cockpits with live ASR transcript verification, reasoning pause feedback, 1-tap keyboard fallback on audio drops, verbatim rubric citations, and TransformMe storytelling modes.",
      impact: [
        "Secured CEO and executive leadership greenlight for Web, iOS, and Android production release.",
        "Designed non-punitive audio-AI fallback and explainable turn-level transcript citations.",
        "Engineered daily XP, streak multiplier, and cohort leaderboard retention loops.",
        "Shipped TransformMe's bespoke avatar and low-bandwidth avatar-less mobile storytelling module."
      ],
      tags: ["AI UX", "Conversational AI", "Voice Simulation", "Audio Fallbacks", "Human-in-the-Loop"]
    },

    phantasm: {
      title: "Phantasm Solutions",
      type: "Warehouse Management System (WMS) & E-Commerce",
      role: "UI/UX Designer · UX & Research Lead (July 2024 – January 2025)",
      link: "/phantasm.html",
      problem:
        "US distributors (American Distributors, Splash Distributors LLC) relied on disconnected warehouse inventory tools, manual wholesale tier spreadsheets, dev-gated storefronts, and disruptive 21+ overlays.",
      solution:
        "Within a 4-person pod (PM Sainath, UI Designer Prakash Sannisetti, and 3D/Graphic support), Naveen owned competitor audits, flows, wireframe skeletons, and Option 1 conversion concepts—co-designing the Smokewana zero-code customizer, session-persisted 21+ gate, WMS hub, and Flying Kush storefront.",
      impact: [
        "Launched the Flying Kush multi-surface storefront synced to Smokewana WMS inventory.",
        "Merged Option 1 conversion wireframes and Option 2 lifestyle blocks into one zero-code customizer.",
        "Partnered with frontend engineers via weekly QA syncs to ship unified Web, mobile, and WMS flows."
      ],
      tags: ["WMS Operations", "E-Commerce", "Zero-Code Builder", "4-Person Pod"]
    },

    dbase: {
      title: "DBASE Solutions",
      type: "University ERP & Examination Platform",
      role: "Business Executive → UX Contributor (October 2023 – July 2024)",
      problem:
        "University professors and exam evaluators faced navigation confusion and form friction when entering multi-tier exam marks.",
      solution:
        "Naveen conducted on-campus field demos, observed faculty grading workflows, and worked with the development lead to redesign evaluation tasks into a clearer stepped form.",
      impact: [
        "Streamlined multi-step exam evaluation task flows with engineering.",
        "Earned Company Chairman commendation for field-led UX advocacy and moved into Product Design."
      ],
      tags: ["User Research", "Campus ERP", "Stepped Form UX", "Field Discovery"]
    }
  },

  skills: {
    productDesign: [
      "End-to-End Product Architecture (0 to 1)",
      "B2B SaaS Systems Design",
      "User Journey Mapping & Task Flows",
      "Information Architecture & Usability Audits",
      "Interactive High-Fidelity Prototyping",
      "White-Label Design Token Architectures"
    ],
    aiUx: [
      "Conversational AI Interaction Models",
      "Voice Roleplay Simulations",
      "Non-Deterministic AI State Design (Latency, Streaming, Low-Confidence)",
      "Human-in-the-Loop Fallbacks & Guardrails",
      "AI Prompt-to-UI Generators"
    ],
    tools: [
      "Figma & FigJam",
      "Tokens Studio",
      "Claude Code & Gemini",
      "Antigravity",
      "CodeX & Jitter",
      "Semantic HTML5 & Modern CSS3"
    ],
    engineeringFidelity:
      "Because of his B.Tech Engineering foundation, Naveen speaks the language of software engineers. He writes semantic HTML/CSS, understands component props and state boundaries, and maintains Figma Tokens Studio handoff specs alongside weekly developer QA pairing."
  }
};

// =============================================================================
// Natural Language Response Generators
// =============================================================================

/**
 * Sanitizes raw string for safe HTML insertion
 */
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Clean markdown formatter for chat bubbles with strict URL security
 */
function renderMarkdown(text) {
  let html = escapeHTML(text);

  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  // Italic
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  // Links: [Text](url) with safe protocol validation and noopener
  html = html.replace(/\[(.*?)\]\((.*?)\)/g, (match, label, rawUrl) => {
    const cleanUrl = rawUrl.trim();
    if (/^(https?:\/\/|\/|#|mailto:)/i.test(cleanUrl) && !cleanUrl.toLowerCase().startsWith('javascript:')) {
      const isExternal = /^https?:\/\//i.test(cleanUrl);
      return `<a href="${cleanUrl}" class="ai-chat-link" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : 'target="_self"'}>${label}</a>`;
    }
    return label;
  });
  // Unordered list items: • or -
  html = html.replace(/^[•\-\*]\s+(.*)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>)/gs, '<ul class="ai-chat-list">$1</ul>');
  // Paragraph line breaks
  html = html.replace(/\n\n+/g, '</p><p>');
  html = html.replace(/\n/g, '<br/>');

  return `<p>${html}</p>`;
}

/**
 * Intelligent Query Matcher & Intent Classification
 */
function generateAIResponse(rawQuery) {
  const query = rawQuery.trim().toLowerCase();
  const isTelugu = /[\u0C00-\u0C7F]/.test(rawQuery) || query.includes('telugu') || query.includes('telugulo');

  // Query intent for Nag Naveen / Eluru / Website Designer
  if (query.includes('nagnaveen') || query.includes('nag naveen') || query.includes('eluru') || query.includes('website designer')) {
    return `**Naveen Pullagura (also known as Nag Naveen / nagnaveen)** is a professional Product Designer, UI/UX Designer, and Website Designer based in **Eluru, Andhra Pradesh**.

He provides:
• **Freelance Website Design & High-Converting Landing Pages**
• **End-to-End UI/UX Design, Wireframing & Figma Prototypes**
• **Enterprise SaaS Product Design & Scalable Design Systems**

📍 **Location**: Eluru, Andhra Pradesh, India (available for remote & worldwide client work)
📞 **Phone / WhatsApp**: [+91 90323 53678](tel:+919032353678)
✉️ **Email**: [pullaguranaveen1011@gmail.com](mailto:pullaguranaveen1011@gmail.com)
👉 [Send a Direct Message via Contact Page](/contact.html)`;
  }

  // =========================================================================
  // 1. FREELANCING / CONTRACT / CONSULTING QUERIES (High Priority)
  // =========================================================================
  const isFreelanceQuery = 
    query.includes('freelance') ||
    query.includes('freelancing') ||
    query.includes('freelancer') ||
    query.includes('contract') ||
    query.includes('consult') ||
    query.includes('consulting') ||
    query.includes('side project') ||
    query.includes('hourly') ||
    query.includes('part-time') ||
    query.includes('part time') ||
    query.includes('project work') ||
    query.includes('hire for project') ||
    query.includes('collaborate') ||
    query.includes('work together') ||
    query.includes('client work') ||
    query.includes('ఫ్రీలాన్స్') ||
    query.includes('ఫ్రీలాన్సింగ్') ||
    query.includes('ఫ్రీలాన్సర్') ||
    query.includes('కాంట్రాక్ట్') ||
    query.includes('కన్సల్టింగ్') ||
    query.includes('ప్రాజెక్ట్ చేస్తాడా') ||
    query.includes('ప్రాజెక్ట్స్ చేస్తాడా') ||
    query.includes('ప్రాజెక్ట్ చేస్తారా') ||
    query.includes('ప్రాజెక్ట్స్ చేస్తారా') ||
    query.includes('పని చేస్తాడా') ||
    query.includes('చేస్తాడా');

  if (isFreelanceQuery) {
    if (isTelugu) {
      return `**అవును, నవీన్ ఖచ్చితంగా ఫ్రీలాన్సింగ్ మరియు కాంట్రాక్ట్ ప్రాజెక్ట్స్ చేస్తారు!**

మీ ప్రాజెక్ట్ గురించి నవీన్‌ను నేరుగా సంప్రదించండి:
• **ఫోన్ / వాట్సాప్**: [+91 90323 53678](tel:+919032353678)
• **ఈమెయిల్**: [pullaguranaveen1011@gmail.com](mailto:pullaguranaveen1011@gmail.com)
• **కాంటాక్ట్ ఫారమ్**: [ఇక్కడ క్లిక్ చేసి మెసేజ్ పంపండి](/contact.html)
• **లింక్డ్‌ఇన్**: [Naveen Pullagura](https://www.linkedin.com/in/naveen-pullagura-ab7217246/)`;
    }

    return `**Yes, Naveen takes on select freelance projects, contracts, and design consulting!**

Connect with him directly to discuss your project:
• **Phone / WhatsApp**: [+91 90323 53678](tel:+919032353678)
• **Email**: [pullaguranaveen1011@gmail.com](mailto:pullaguranaveen1011@gmail.com)
• **Direct Message**: [Open Contact Form](/contact.html)
• **LinkedIn**: [Naveen Pullagura](https://www.linkedin.com/in/naveen-pullagura-ab7217246/)`;
  }

  // =========================================================================
  // 2. TELUGU QUERIES (Short & Straight to the Point)
  // =========================================================================
  if (isTelugu) {
    if (query.includes('ఎవరు') || query.includes('who') || query.includes('గురించి') || query.includes('పరిచయం') || query.includes('profile')) {
      return `**నవీన్ పుల్లగూర** — ప్రొడక్ట్ డిజైనర్ (B2B SaaS & AI సిస్టమ్స్), NuVeda Learning.
• ఇంజనీరింగ్ (B.Tech) బ్యాక్‌గ్రౌండ్ & సిస్టమ్స్ థింకింగ్.
• NuVeda 360, CALF 2.0, NU Coach రూపకర్త.
• సంప్రదించడానికి: [కాంటాక్ట్ పేజీ](/contact.html) లేదా [+91 90323 53678](tel:+919032353678).`;
    }

    if (query.includes('ఫిలాసఫీ') || query.includes('ఆలోచన') || query.includes('thinking') || query.includes('principles') || query.includes('సూత్రాలు')) {
      return `నవీన్ డిజైన్ ఫిలాసఫీ — 3 సూత్రాలు:
1. **LISTEN**: సమస్యను పూర్తిగా అర్థం చేసుకున్నాకే రీడిజైన్ చేయడం.
2. **CLARIFY**: గందరగోళాన్ని తొలగించి సరళమైన నిర్ణయాలు ఇవ్వడం.
3. **CRAFT**: టోకెన్ల నుండి కోడ్ వరకు డిజైన్ సిస్టమ్ కచ్చితత్వాన్ని కాపాడడం.`;
    }

    if (query.includes('నువేదా') || query.includes('nuveda') || query.includes('360')) {
      return `**NuVeda 360** — 0-to-1 SaaS అన్‌బండ్లింగ్:
• మాన్యువల్ LMS సర్వే సెటప్‌ను **3-దశల ఆన్‌బోర్డింగ్ & 3-టైర్ AI/టెంప్లేట్ బిల్డర్**గా మార్చారు.
• AI క్రెడిట్ వాలెట్ & వైట్-లేబుల్ టోకెన్ సిస్టమ్ డిజైన్ చేశారు.
👉 [కేస్ స్టడీ చదవండి](/nuveda-360.html)`;
    }

    if (query.includes('కాంటాక్ట్') || query.includes('ఫోన్') || query.includes('contact') || query.includes('email') || query.includes('మెయిల్') || query.includes('హైర్')) {
      return `నవీన్‌ను నేరుగా సంప్రదించండి:
• **ఫోన్ / వాట్సాప్**: [+91 90323 53678](tel:+919032353678)
• **ఈమెయిల్**: [pullaguranaveen1011@gmail.com](mailto:pullaguranaveen1011@gmail.com)
• **మెసేజ్ పంపండి**: [కాంటాక్ట్ ఫారమ్](/contact.html)
• **లొకేషన్**: ఏలూరు, ఆంధ్రప్రదేశ్ (రిమోట్ / హైబ్రిడ్).`;
    }

    // Extra / Out of Scope Telugu Query
    return `ఈ ప్రశ్నకు లేదా ఇతర వివరాల కోసం నేరుగా నవీన్‌ను సంప్రదించండి:
• **ఫోన్**: [+91 90323 53678](tel:+919032353678)
• **ఈమెయిల్**: [pullaguranaveen1011@gmail.com](mailto:pullaguranaveen1011@gmail.com)
• **కాంటాక్ట్ ఫారమ్**: [మెసేజ్ పంపండి](/contact.html)
నవీన్ మీకు వెంటనే స్పందిస్తారు!`;
  }

  // =========================================================================
  // 3. GREETINGS & CASUAL INTROS
  // =========================================================================
  if (/^(hi|hello|hey|namaste|greetings|hola|yo|sup)\b/i.test(query)) {
    return `Hello! I'm Naveen's AI assistant. 
Ask me about his **case studies**, **design philosophy**, **freelancing availability**, or **contact details**.`;
  }

  // =========================================================================
  // 4. WHO IS NAVEEN / BACKGROUND / SUMMARY
  // =========================================================================
  if (
    query.includes('who is naveen') ||
    query.includes('about naveen') ||
    query.includes('tell me about yourself') ||
    query.includes('background') ||
    query.includes('summary') ||
    query.includes('bio')
  ) {
    return `**Naveen Pullagura** is a **Product Designer** specializing in **Enterprise AI & B2B SaaS**, currently working at **NuVeda Learning**.
• **Foundation**: B.Tech Engineering paired with systems thinking and cross-platform Figma token delivery.
• **Key Work**: NuVeda 360 (standalone SaaS unbundling), CALF 2.0 (4-role LMS & FinOps), and NU Coach (voice AI).
• **Open to**: Full-time roles, contracts, and freelance projects.
👉 [View Case Studies](/index.html#work) or [Contact Naveen](/contact.html)`;
  }

  // =========================================================================
  // 5. DESIGN PHILOSOPHY & PRINCIPLES (Prompt Card 2)
  // =========================================================================
  if (
    query.includes('philosophy') ||
    query.includes('way of thinking') ||
    query.includes('how do you think') ||
    query.includes('design process') ||
    query.includes('principles') ||
    query.includes('listen clarify craft') ||
    query.includes('approach')
  ) {
    return `Naveen's design philosophy follows **3 core principles**:
1. **01 — LISTEN**: *Understand the work before redesigning the workflow.* Ground designs in real operational pain.
2. **02 — CLARIFY**: *Turn complexity into confident decisions.* Strip cognitive load for clear choices.
3. **03 — CRAFT**: *Carry intent down to every detail.* Maintain token consistency and clean engineering handoff.`;
  }

  // =========================================================================
  // 6. NUVEDA 360 CASE STUDY (Prompt Card 1)
  // =========================================================================
  if (
    query.includes('nuveda 360') ||
    query.includes('nuveda') ||
    query.includes('360') ||
    query.includes('unbundling') ||
    query.includes('survey generator') ||
    query.includes('90%')
  ) {
    return `**NuVeda 360 — 0-to-1 SaaS Unbundling & AI Survey Generator**:
• **Problem**: Feedback tool was trapped in heavy LMS menus with blank table setup and zero white-label onboarding.
• **Solution**: Unbundled into a standalone SaaS with 3-step self-serve onboarding, a 3-tier builder (AI assistant, templates, manual), and pre-flight AI credit visibility.
• **Outcome**: Delivered full Figma tokens & edge-state specs to PM/engineering for standalone builds.
👉 [Read NuVeda 360 Case Study](/nuveda-360.html)`;
  }

  // =========================================================================
  // 7. CALF 2.0 CASE STUDY
  // =========================================================================
  if (
    query.includes('calf') ||
    query.includes('lms') ||
    query.includes('learning management') ||
    query.includes('roles')
  ) {
    return `**CALF 2.0 — Enterprise LMS Architecture Overhaul**:
• **Problem**: Unstandardized legacy hierarchy, shared role menus, and uncapped cloud storage/email spend.
• **Solution**: Two-phase rollout across 4 role workspaces (Admin, Manager, Facilitator, Learner), revamped course preview, and soft 80%/95% FinOps quota & top-up governance.
• **Outcome**: Shipped multi-tenant white-label architecture across enterprise deployments with unified Figma tokens.
👉 [Read CALF 2.0 Case Study](/calf.html)`;
  }

  // =========================================================================
  // 8. NU COACH & AI SYSTEMS DESIGN (Prompt Card 3)
  // =========================================================================
  if (
    query.includes('nu coach') ||
    query.includes('nucoach') ||
    query.includes('ai systems') ||
    query.includes('ai design') ||
    query.includes('voice') ||
    query.includes('roleplay') ||
    query.includes('conversational')
  ) {
    return `**NU Coach — AI Voice Coaching & Roleplay Platform**:
• **Problem**: PM Deepak's raw Lovable AI prototype had infinite scrolling, cluttered video grids, and no audio failure fallbacks.
• **Solution**: Fixed voice & scenario cockpits with live ASR transcript verification, thinking pauses, 1-tap keyboard fallback, verbatim rubric citations, and XP/streak loops.
• **Outcome**: Approved by CEO & leadership and shipped across Web, iOS, and Android (including TransformMe storytelling modes).
👉 [Read NU Coach Case Study](/nu-coach.html)`;
  }

  // =========================================================================
  // 9. METRICS & BUSINESS ROI (Prompt Card 4)
  // =========================================================================
  if (
    query.includes('metric') ||
    query.includes('roi') ||
    query.includes('impact') ||
    query.includes('result') ||
    query.includes('number') ||
    query.includes('business') ||
    query.includes('efficiency')
  ) {
    return `Key shipped deliverables & documented outcomes:
• **NuVeda 360**: Unbundled legacy LMS survey flow into 3-step self-serve onboarding, 3-tier AI/template builder & pre-flight credit wallet.
• **CALF 2.0**: Two-phase overhaul isolating 4 role workspaces with white-label tokens & FinOps quota alerts.
• **NU Coach**: 8-week ground-up redesign from Lovable PoC to live Web, iOS & Android release with executive greenlight.`;
  }

  // =========================================================================
  // 10. PHANTASM SOLUTIONS & WMS
  // =========================================================================
  if (
    query.includes('phantasm') ||
    query.includes('warehouse') ||
    query.includes('wms') ||
    query.includes('e-commerce') ||
    query.includes('ecommerce')
  ) {
    return `**Phantasm Solutions — Warehouse Management & E-Commerce**:
• **WMS**: High-contrast barcode intake, pick-lists, and fleet dispatch skeletons synced to storefront orders.
• **E-Commerce**: Zero-code storefront customizer, wholesale tier pricing, and session-persisted 21+ compliance across the shipped Flying Kush launch.
• **Role**: UX & Research Lead inside a 4-person pod with weekly frontend QA handoff.
👉 [View Phantasm Showcase](/phantasm.html)`;
  }

  // =========================================================================
  // 11. TOOLS & TECH STACK
  // =========================================================================
  if (
    query.includes('tool') ||
    query.includes('software') ||
    query.includes('figma') ||
    query.includes('stack') ||
    query.includes('code') ||
    query.includes('front-end') ||
    query.includes('development')
  ) {
    return `Naveen's core toolkit:
• **Design**: Figma (Tokens Studio, Variables, Auto-Layout), FigJam.
• **AI Tools**: Claude Code, Antigravity, Gemini.
• **Code & Tokens**: HTML5, Modern CSS3, JavaScript, Design Token JSON.
• **Strength**: Engineering foundation supporting structured Figma token systems and close dev QA pairing.`;
  }

  // =========================================================================
  // 12. CONTACT / HIRE NAVEEN / AVAILABILITY
  // =========================================================================
  if (
    query.includes('contact') ||
    query.includes('hire') ||
    query.includes('email') ||
    query.includes('phone') ||
    query.includes('reach') ||
    query.includes('available') ||
    query.includes('job') ||
    query.includes('resume')
  ) {
    return `Connect directly with Naveen:
• **Phone / WhatsApp**: [+91 90323 53678](tel:+919032353678)
• **Email**: [pullaguranaveen1011@gmail.com](mailto:pullaguranaveen1011@gmail.com)
• **Compose Email Draft**: [Open Contact Form](/contact.html)
• **LinkedIn**: [Naveen Pullagura](https://www.linkedin.com/in/naveen-pullagura-ab7217246/)
• **Resume**: Download the 1-page PDF from the **Resume** tab.`;
  }

  // =========================================================================
  // 13. OUT OF SCOPE / EXTRA QUESTIONS (Courteous Reply + Direct Contact Info)
  // =========================================================================
  return `I specialize in Naveen's product design work and portfolio case studies. For this question, extra inquiries, or project discussions, please reach out to Naveen directly:

• **Phone / WhatsApp**: [+91 90323 53678](tel:+919032353678)
• **Email**: [pullaguranaveen1011@gmail.com](mailto:pullaguranaveen1011@gmail.com)
• **Compose Email Draft**: [Open Contact Form](/contact.html)
• **LinkedIn**: [Naveen Pullagura](https://www.linkedin.com/in/naveen-pullagura-ab7217246/)

He'll be happy to assist you directly!`;
}

// =============================================================================
// AI Chat Interface Controller Class
// =============================================================================

export class PortfolioAIAssistant {
  constructor(options = {}) {
    this.container = document.getElementById('view-ai-chat');
    this.messagesContainer = document.getElementById('ai-chat-messages');
    this.inputField = document.getElementById('ai-chat-input');
    this.sendBtn = document.getElementById('ai-chat-send-btn');
    this.closeBtn = document.getElementById('ai-chat-close-btn');
    this.triggerBtn = document.getElementById('ai-chat-trigger-btn');
    this.clearBtn = document.getElementById('ai-chat-clear-btn');
    this.suggestedChips = document.querySelectorAll('.ai-prompt-chip');

    this.onViewChange = options.onViewChange || null;
    this.isResponding = false;

    this.init();
  }

  init() {
    if (!this.container) return;

    // Send button event
    if (this.sendBtn) {
      this.sendBtn.addEventListener('click', () => this.handleUserSubmit());
    }

    // Input Enter key event
    if (this.inputField) {
      this.inputField.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          this.handleUserSubmit();
        }
      });
    }

    // Clear chat button
    if (this.clearBtn) {
      this.clearBtn.addEventListener('click', () => this.resetConversation());
    }

    // Delegated click for suggestion prompt chips (even dynamically inserted ones)
    if (this.messagesContainer) {
      this.messagesContainer.addEventListener('click', (e) => {
        const chip = e.target.closest('.ai-prompt-chip');
        if (chip) {
          const query = chip.getAttribute('data-prompt') || chip.textContent.trim();
          this.submitQuery(query);
        }
      });
    }

    // External chips
    this.suggestedChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const query = chip.getAttribute('data-prompt') || chip.textContent.trim();
        this.submitQuery(query);
      });
    });
  }

  focusInput() {
    if (this.inputField) {
      setTimeout(() => {
        this.inputField.focus();
      }, 350);
    }
  }

  handleUserSubmit() {
    if (!this.inputField) return;
    const text = this.inputField.value.trim();
    if (!text || this.isResponding) return;

    this.inputField.value = '';
    this.submitQuery(text);
  }

  submitQuery(queryText) {
    if (!queryText || this.isResponding) return;
    this.isResponding = true;

    // Remove center welcome hero when active conversation begins
    if (this.messagesContainer) {
      const heroView = this.messagesContainer.querySelector('.ai-center-hero-view');
      if (heroView) {
        heroView.remove();
        this.messagesContainer.classList.add('has-messages');
      }
    }

    // 1. Append User Message
    this.appendMessage('user', queryText);

    // 2. Show Typing Indicator
    const typingIndicator = this.showTypingIndicator();

    // 3. Generate response with realistic human-like streaming delay
    const responseText = generateAIResponse(queryText);

    setTimeout(() => {
      // Remove typing indicator
      if (typingIndicator && typingIndicator.parentNode) {
        typingIndicator.parentNode.removeChild(typingIndicator);
      }

      // Stream the response token-by-token
      this.streamAIMessage(responseText);
    }, 450);
  }

  appendMessage(sender, text) {
    if (!this.messagesContainer) return null;

    const row = document.createElement('div');
    row.className = `ai-msg-row ai-msg-${sender}`;

    if (sender === 'user') {
      const bubble = document.createElement('div');
      bubble.className = 'ai-msg-bubble user-bubble';
      const content = document.createElement('div');
      content.className = 'ai-msg-content';
      content.textContent = text;
      bubble.appendChild(content);
      row.appendChild(bubble);
    } else {
      row.innerHTML = `
        <div class="ai-avatar-circle" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
        </div>
        <div class="ai-msg-bubble agent-bubble">
          <div class="ai-sender-tag">Naveen AI</div>
          <div class="ai-msg-content">${renderMarkdown(text)}</div>
        </div>
      `;
    }

    this.messagesContainer.appendChild(row);
    this.scrollToBottom();
    return row;
  }

  showTypingIndicator() {
    if (!this.messagesContainer) return null;

    const row = document.createElement('div');
    row.className = 'ai-msg-row ai-msg-agent ai-typing-indicator-row';
    row.innerHTML = `
      <div class="ai-avatar-circle" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
      </div>
      <div class="ai-msg-bubble agent-bubble is-typing">
        <span class="ai-dot"></span>
        <span class="ai-dot"></span>
        <span class="ai-dot"></span>
      </div>
    `;

    this.messagesContainer.appendChild(row);
    this.scrollToBottom();
    return row;
  }

  streamAIMessage(fullText) {
    if (!this.messagesContainer) {
      this.isResponding = false;
      return;
    }

    const row = document.createElement('div');
    row.className = 'ai-msg-row ai-msg-agent';
    row.innerHTML = `
      <div class="ai-avatar-circle" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
      </div>
      <div class="ai-msg-bubble agent-bubble">
        <div class="ai-sender-tag">Naveen AI</div>
        <div class="ai-msg-content" id="streaming-content"></div>
      </div>
    `;

    this.messagesContainer.appendChild(row);
    const contentEl = row.querySelector('#streaming-content');
    contentEl.removeAttribute('id');

    // Break into tokens / words for silky smooth streaming effect
    const words = fullText.split(' ');
    let currentIdx = 0;
    let accumulated = '';

    const streamInterval = setInterval(() => {
      if (currentIdx < words.length) {
        accumulated += (currentIdx === 0 ? '' : ' ') + words[currentIdx];
        contentEl.innerHTML = renderMarkdown(accumulated);
        currentIdx++;
        this.scrollToBottom();
      } else {
        clearInterval(streamInterval);
        this.isResponding = false;
        this.scrollToBottom();
      }
    }, 28);
  }

  scrollToBottom() {
    if (this.messagesContainer) {
      this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
  }

  resetConversation() {
    if (!this.messagesContainer) return;

    this.messagesContainer.classList.remove('has-messages');
    this.messagesContainer.innerHTML = `
      <!-- Center Hero Suggested Prompts Layout (Matches User Design Screenshot) -->
      <div class="ai-center-hero-view" id="ai-center-hero-view">
        <h2 class="ai-hero-headline">I can help you know more about Naveen</h2>
        
        <div class="ai-suggested-prompts-section">
          <span class="ai-suggested-kicker">SUGGESTED PROMPTS</span>
          <div class="ai-prompts-grid-2x2">
            <button type="button" class="ai-grid-card ai-prompt-chip" data-prompt="Tell me about the NuVeda 360 SaaS project">
              <h3 class="ai-grid-card-title">NuVeda 360</h3>
              <p class="ai-grid-card-desc">Ask about the 0-to-1 SaaS architecture.</p>
            </button>
            <button type="button" class="ai-grid-card ai-prompt-chip" data-prompt="What is Naveen's design philosophy and core principles?">
              <h3 class="ai-grid-card-title">Design Philosophy &amp; Principles</h3>
              <p class="ai-grid-card-desc">Explore Naveen's core design principles.</p>
            </button>
            <button type="button" class="ai-grid-card ai-prompt-chip" data-prompt="How does Naveen design AI interaction models in NU Coach?">
              <h3 class="ai-grid-card-title">AI Systems &amp; NU Coach</h3>
              <p class="ai-grid-card-desc">Ask about AI interaction models and NU Coach.</p>
            </button>
            <button type="button" class="ai-grid-card ai-prompt-chip" data-prompt="What are Naveen's key enterprise metrics and business outcomes?">
              <h3 class="ai-grid-card-title">Metrics &amp; Business ROI</h3>
              <p class="ai-grid-card-desc">Ask about impact and business outcomes.</p>
            </button>
          </div>
        </div>
      </div>
    `;
    this.scrollToBottom();
  }
}
