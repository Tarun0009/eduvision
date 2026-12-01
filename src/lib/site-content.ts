import { pathways } from "./pathway-data";
import { agencyContent } from "./agency-content";

export const defaultContent = {
  ...agencyContent,
  brand: {
    name: "EduVision",
    logoUrl: "",
    email: "hello@eduvision.in",
    phone: "",
    whatsappNumber: "",
    socialLinks: [
      { label: "Instagram", href: "", visible: true },
      { label: "Facebook", href: "", visible: true },
      { label: "LinkedIn", href: "", visible: true },
      { label: "YouTube", href: "", visible: true },
    ],
    address: "",
    footerText: "Clear guidance. Confident next steps.",
    copyright: "© 2026 EduVision. All rights reserved.",
    announcement: "Personal guidance for your next chapter.",
    navigation: [
      { label: "Study abroad", href: "/study-abroad" },
      { label: "Work abroad", href: "/work-abroad" },
      { label: "About us", href: "/about" },
    ],
    contactLabel: "Book a free call",
  },
  home: {
    hero: {
      eyebrow: "Your future, with a clear direction",
      title: "Your next chapter starts here.",
      description: "Personal guidance for study abroad, global careers, and your next step in India.",
      buttonLabel: "Book a free call",
      secondaryLabel: "Explore services",
      imageUrl: "/images/students-campus.jpg",
      imageAlt: "Students sharing ideas together on campus",
      note: "One-to-one advice, built around you.",
    },
    servicesTitle: "How can we help?",
    servicesDescription: "Choose a starting point. We’ll work through the details together.",
    services: [
      { title: "Study abroad", description: "Find the right country, course, and university. Get support from shortlisting to applications.", href: "/study-abroad", linkLabel: "Explore study options", imageUrl: "/images/study-abroad.jpg", imageAlt: "Graduates celebrating together with their caps in the air", visible: true },
      { title: "Work abroad", description: "Build a focused international job search with practical CV and interview support.", href: "/work-abroad", linkLabel: "Explore career support", imageUrl: "/images/work-abroad.jpg", imageAlt: "Professionals collaborating around a table with laptops", visible: true },
      { title: "Study in India", description: "Choose a course and college that fit your interests, goals, and budget.", href: "/study-in-india", linkLabel: "Find your direction", imageUrl: "/images/study-india.jpg", imageAlt: "A group of students spending time together outdoors", visible: true },
      { title: "Digital marketing", description: "Grow your business with thoughtful strategy, creative work, and campaign support.", href: "/digital-marketing", linkLabel: "Talk about your business", imageUrl: "/images/digital-marketing.jpg", imageAlt: "Website analytics and campaign charts on a laptop", visible: true },
    ],
    destinationsVisible: true,
    destinationsTitle: "Find a place that fits you.",
    destinationsDescription: "Compare destinations for your education or international career, and find the right fit for your goals.",
    approachVisible: true,
    approachTitle: "Big decisions. Clear, practical support.",
    approachDescription: "We make time to understand your goals, explain your options, and help you move forward.",
    steps: [
      { title: "Tell us your goals", description: "Start with a conversation about your interests, experience, budget, and timeline." },
      { title: "Explore your options", description: "Compare the paths available to you with clear, personalised guidance." },
      { title: "Take the next step", description: "Get a practical plan and support with applications, preparation, and decisions." },
    ],
    sections: [{ title: "Guidance that puts you first.", description: "Ask questions, explore possibilities, and make decisions at your own pace. We’re here to help you understand what comes next.", imageUrl: "", imageAlt: "", buttonLabel: "Talk to an advisor", href: "/#book", visible: false }],
    faqsTitle: "A few helpful answers",
    faqs: [
      { question: "Where do I start?", answer: "Book a free first conversation. Tell us a little about your goals and we’ll help you identify the next steps." },
      { question: "Can I speak to someone before choosing a country?", answer: "Yes. You don’t need a destination or course in mind. We can help you compare your options." },
      { question: "Do you help with applications?", answer: "We can help you prepare and organise your applications. Speak with an advisor about the support available for your chosen path." },
    ],
  },
  contact: {
    title: "Let’s plan your next step.",
    description: "Share a few details and an advisor will get in touch to talk through your options.",
    formTitle: "Book a free consultation",
    submitLabel: "Send enquiry",
    privacyText: "We’ll only use your details to follow up about your enquiry.",
    successMessage: "Thank you. We’ve received your enquiry and will be in touch soon.",
    goals: ["Study abroad", "Work abroad", "Study in India", "Digital marketing", "Not sure yet"],
  },
  study: {
    ...pathways.study,
    imageUrl: "/images/study-abroad.jpg",
    imageAlt: "Graduates celebrating their next chapter together",
    introTitle: "A big decision. A clear next step.",
    introDescription: "Compare countries and courses, then build a plan around your academic background, budget, and ambitions.",
    stepsTitle: "Support at every step",
    steps: [
      { title: "Understand your goals", description: "Talk through your interests, academic background, budget, and plans." },
      { title: "Find your fit", description: "Compare countries, courses, and universities with a personalised shortlist." },
      { title: "Prepare your application", description: "Get support with documents, applications, and next steps." },
    ],
  },
  work: {
    ...pathways.work,
    imageUrl: "/images/work-abroad.jpg",
    imageAlt: "A team collaborating on projects with their laptops",
    introTitle: "Your experience. New possibilities.",
    introDescription: "Explore destinations and roles, then build a focused plan for your international job search.",
    stepsTitle: "A practical plan for your career",
    steps: [
      { title: "Choose your direction", description: "Match your experience and goals to the roles and places worth exploring." },
      { title: "Prepare your profile", description: "Strengthen your CV, professional profile, and interview skills." },
      { title: "Build your search plan", description: "Create a clear application and networking routine." },
    ],
  },
  pages: [{ slug: "about", title: "About EduVision", description: "Personal guidance for your education and career.", visible: false, sections: [{ title: "Here for your next step", description: "We help you explore your options and make informed decisions.", imageUrl: "", imageAlt: "", buttonLabel: "Get in touch", href: "/#book", visible: true }] }],
};

export type SiteContent = typeof defaultContent;
export type ContentSection = SiteContent["home"]["sections"][number];

// Older saved content uses the supplied logo until a replacement is chosen.
export function withContentDefaults(content: SiteContent): SiteContent {
  return {
    ...content,
    about: content.about ?? structuredClone(agencyContent.about),
    india: content.india ?? structuredClone(agencyContent.india),
    marketing: content.marketing ?? structuredClone(agencyContent.marketing),
    testimonials: content.testimonials ?? structuredClone(agencyContent.testimonials),
    brand: { ...content.brand, logoUrl: content.brand.logoUrl ?? "", whatsappNumber: content.brand.whatsappNumber ?? "", socialLinks: content.brand.socialLinks ?? structuredClone(defaultContent.brand.socialLinks) },
    home: {
      ...content.home,
      hero: {
        ...content.home.hero,
        imageUrl: content.home.hero.imageUrl === "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85" ? defaultContent.home.hero.imageUrl : content.home.hero.imageUrl,
      },
      services: content.home.services.map((service) => {
        const href = service.href === "/?section=study-in-india#book" ? "/study-in-india" : service.href === "/?section=digital-marketing#book" ? "/digital-marketing" : service.href;
        const original = defaultContent.home.services.find((item) => item.href === href);
        return { ...service, href, imageUrl: service.imageUrl ?? original?.imageUrl ?? "", imageAlt: service.imageAlt ?? original?.imageAlt ?? "" };
      }),
    },
    study: { ...content.study, imageUrl: content.study.imageUrl ?? defaultContent.study.imageUrl, imageAlt: content.study.imageAlt ?? defaultContent.study.imageAlt },
    work: { ...content.work, imageUrl: content.work.imageUrl ?? defaultContent.work.imageUrl, imageAlt: content.work.imageAlt ?? defaultContent.work.imageAlt },
  };
}

export function safeHref(value: string) {
  return /^(\/(?![/\\])|#[\w-]|https:\/\/|mailto:|tel:)/i.test(value) && !/[\s\\\u0000-\u001f]/.test(value) ? value : "/#book";
}

export function socialHref(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password && !/\s/.test(value) ? url.href : "";
  } catch { return ""; }
}

export function whatsappHref(value: string) {
  if (!/^\+?[1-9][\d ()-]{6,24}$/.test(value)) return "";
  const digits = value.replace(/\D/g, "");
  return /^[1-9]\d{6,14}$/.test(digits) ? `https://wa.me/${digits}` : "";
}

export function safeImage(value: string) {
  if (!value) return "";
  if (/^\/images\/[a-z0-9-]+\.(jpg|jpeg|png|webp)$/i.test(value)) return value;
  try { const url = new URL(value); return url.protocol === "https:" ? url.href : ""; } catch { return ""; }
}

// Validate stored data as well as editor input before it reaches public components.
export function validateContent(value: unknown): string[] {
  const errors: string[] = [];
  function walk(current: unknown, template: unknown, path: string) {
    if (current === undefined && /^Website\.(about|india|marketing|testimonials)$/.test(path)) return;
    if (path === "Website.brand.logoUrl" && current === undefined) return;
    if (/^Website\.brand\.(whatsappNumber|socialLinks)$/.test(path) && current === undefined) return;
    if (current === undefined && /^Website\.(home\.services \d+|study|work)\.(imageUrl|imageAlt)$/.test(path)) return;
    if (Array.isArray(template)) {
      if (!Array.isArray(current) || current.length > 50) { errors.push(`${path}: use a list with at most 50 items.`); return; }
      current.forEach((item, index) => walk(item, template[0], `${path} ${index + 1}`));
    } else if (template !== null && typeof template === "object") {
      if (!current || typeof current !== "object" || Array.isArray(current)) { errors.push(`${path}: missing content.`); return; }
      for (const [key, field] of Object.entries(template)) walk((current as Record<string, unknown>)[key], field, `${path}.${key}`);
    } else if (typeof current !== typeof template) {
      errors.push(`${path}: invalid value.`);
    } else if (typeof current === "string") {
      if (current.length > 5000) errors.push(`${path}: keep text under 5,000 characters.`);
      if (/\.(title|label|name|country|question|slug|buttonLabel|linkLabel|contactLabel|submitLabel|formTitle)$/.test(path) && !current.trim() && !/^Website\.(about\.team|testimonials\.items) \d+\.name$/.test(path)) errors.push(`${path}: add text.`);
      if (/\.(sourceUrl|mapUrl)$/.test(path) && current && !socialHref(current)) errors.push(`${path}: use a valid https:// link or leave blank.`);
      if (/^Website\.brand\.socialLinks \d+\.href$/.test(path)) {
        if (current && !socialHref(current)) errors.push(`${path}: use a valid https:// profile URL, or leave blank to hide it.`);
      } else if (path.endsWith(".href") && safeHref(current) !== current) errors.push(`${path}: use a site path, https://, mailto:, or tel: link without spaces.`);
      if (path.endsWith(".whatsappNumber") && current && !whatsappHref(current)) errors.push("WhatsApp: enter a phone number with country code (7–15 digits), or leave blank to hide the button.");
      if ((path.endsWith(".imageUrl") || path.endsWith(".logoUrl")) && current && !safeImage(current)) errors.push(`${path}: use a secure https:// image URL or a bundled /images/ file.`);
      if (path.endsWith(".country") && current.length > 80) errors.push(`${path}: keep country names under 80 characters.`);
      if (/\.interests \d+$/.test(path) && (!current.trim() || current.length > 120)) errors.push(`${path}: use 1–120 characters.`);
    }
  }
  walk(value, defaultContent, "Website");
  if (errors.length) return errors;
  const content = withContentDefaults(value as SiteContent);
  for (const member of content.about.team) {
    if (member.visible && (!member.name.trim() || !member.role.trim() || !member.bio.trim())) errors.push("Team: add a real name, role, and biography before showing a profile.");
  }
  for (const item of content.testimonials.items) {
    if (item.visible && (!item.name.trim() || !item.quote.trim() || !item.detail.trim() || !item.consentConfirmed)) errors.push("Testimonials: add the person's name, context, quote, and confirm permission before showing a story.");
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(content.brand.email)) errors.push("Brand: enter a valid contact email.");
  if (!content.contact.goals.length || content.contact.goals.some((goal) => !goal.trim() || goal.length > 100)) errors.push("Enquiry options: add at least one option; use 1–100 characters each.");
  if (new Set(content.contact.goals).size !== content.contact.goals.length) errors.push("Enquiry options must be unique.");
  for (const kind of ["study", "work"] as const) {
    if (!content[kind].countries.length) errors.push(`${kind}: keep at least one destination.`);
    const names = content[kind].countries.map((item) => item.country.trim().toLowerCase());
    if (new Set(names).size !== names.length) errors.push(`${kind}: destination names must be unique.`);
    for (const country of content[kind].countries) {
      if (!country.interests.length) errors.push(`${country.country}: add at least one course or role.`);
      if (new Set(country.interests).size !== country.interests.length) errors.push(`${country.country}: course or role names must be unique.`);
    }
  }
  const slugs = content.pages.map((page) => page.slug);
  if (new Set(slugs).size !== slugs.length) errors.push("Pages: each page needs a unique address.");
  if (slugs.some((slug) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))) errors.push("Page addresses: use lowercase letters, numbers, and hyphens.");
  for (const section of [content.home.hero, ...content.home.services, content.study, content.work, content.about, content.india, content.marketing, ...content.about.team, ...content.testimonials.items, ...content.home.sections, ...content.pages.flatMap((page) => page.sections)]) {
    if (section.imageUrl && !section.imageAlt?.trim()) errors.push("Images: add alternative text describing each image.");
  }
  if (new TextEncoder().encode(JSON.stringify(value)).length > 700_000) errors.push("Content is too large. Shorten text or remove unused items.");
  return errors;
}
