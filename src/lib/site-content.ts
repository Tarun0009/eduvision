import { pathways } from "./pathway-data";
import { agencyContent } from "./agency-content";

export const defaultContent = {
  ...agencyContent,
  brand: {
    name: "Eduvision Enterprises Pvt. Ltd.",
    logoUrl: "",
    email: "hpscontact@eduvision.co.in",
    phone: "+91 8796532223",
    whatsappNumber: "",
    socialLinks: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/uniselecteduvisionpvtltd/",
        visible: true,
      },
      {
        label: "Facebook",
        href: "https://www.facebook.com/profile.php?id=61590549114652",
        visible: true,
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/uniselect-eduvision/",
        visible: true,
      },
      { label: "YouTube", href: "", visible: true },
    ],
    address:
      "D-182, 2nd Floor, Pratap Nagar, Mayur Vihar Ph-1\nNear Mayur Vihar-1 Metro Station, Opp. Pillar No. 7\nDelhi – 110091, India",
    footerText:
      "New horizons for people. New possibilities for brands. Personal guidance and practical support for what comes next.",
    copyright: "© 2026 Uniselect Eduvision Pvt Ltd. All rights reserved.",
    announcement: "Personal guidance for your next chapter.",
    navigation: [
      { label: "Study abroad", href: "/study-abroad" },
      { label: "Work abroad", href: "/work-abroad" },
      { label: "Domestic Study", href: "/domestic-study" },
      { label: "Digital marketing", href: "/digital-marketing" },
      { label: "About us", href: "/about" },
    ],
    contactLabel: "Book a free call",
  },
  home: {
    hero: {
      eyebrow: "Your future, with a clear direction",
      title: "Your next chapter starts here.",
      description:
        "Find your course. Plan your career. Grow your business. Personal guidance for the decisions that matter.",
      buttonLabel: "Book a free call",
      secondaryLabel: "Explore services",
      imageUrl: "/images/students-campus.webp",
      imageAlt: "Students sharing ideas together on campus",
      note: "One-to-one advice, built around you.",
    },
    servicesTitle: "How can we help?",
    servicesDescription:
      "Choose a starting point. We’ll work through the details together.",
    services: [
      {
        title: "Study abroad",
        description:
          "Find the right country, course, and university. Get support from shortlisting to applications.",
        href: "/study-abroad",
        linkLabel: "Explore study options",
        imageUrl: "/images/study-abroad.webp",
        imageAlt: "Graduates celebrating together with their caps in the air",
        visible: true,
      },
      {
        title: "Work abroad",
        description:
          "Build a focused international job search with practical CV and interview support.",
        href: "/work-abroad",
        linkLabel: "Explore career support",
        imageUrl: "/images/work-abroad.webp",
        imageAlt: "Professionals collaborating around a table with laptops",
        visible: true,
      },
      {
        title: "Domestic Study",
        description:
          "Choose a course and college that fit your interests, goals, and budget.",
        href: "/domestic-study",
        linkLabel: "Find your direction",
        imageUrl: "/images/study-india.webp",
        imageAlt: "A group of students spending time together outdoors",
        visible: true,
      },
      {
        title: "Digital marketing",
        description:
          "Grow your business with thoughtful strategy, creative work, and campaign support.",
        href: "/digital-marketing",
        linkLabel: "Talk about your business",
        imageUrl: "/images/digital-marketing.webp",
        imageAlt: "Website analytics and campaign charts on a laptop",
        visible: true,
      },
    ],
    growth: {
      visible: true,
      eyebrow: "For your business",
      title: "Good businesses deserve to be seen.",
      description:
        "Build an online presence that helps the right people find you, understand what you offer, and get in touch.",
      digitalTitle: "A clear plan. Work you can measure.",
      digitalDescription:
        "Start with your audience and priorities. Agree the channels, creative work, and measures that make sense for your business.",
    },
    indiaFeature: {
      visible: true,
      eyebrow: "Domestic Study",
      title: "The right course. Right here in India.",
      description:
        "Compare undergraduate and postgraduate courses with your interests, budget, and future in mind. We’ll help you shortlist colleges and understand the application process.",
      buttonLabel: "Explore Domestic Study",
    },
    destinationsVisible: true,
    destinationsTitle: "Find a place that fits you.",
    destinationsDescription:
      "Compare destinations for your education or international career, and find the right fit for your goals.",
    approachVisible: true,
    approachTitle: "From a first conversation to a clear plan.",
    approachDescription:
      "You don’t need every answer before you start. We’ll work through your questions and agree what comes next.",
    steps: [
      {
        title: "Tell us your goals",
        description:
          "Start with a conversation about your interests, experience, budget, and timeline.",
      },
      {
        title: "Explore your options",
        description:
          "Compare the paths available to you with clear, personalised guidance.",
      },
      {
        title: "Take the next step",
        description:
          "Get a practical plan and support with applications, preparation, and decisions.",
      },
    ],
    sections: [
      {
        title: "Guidance that puts you first.",
        description:
          "Ask questions, explore possibilities, and make decisions at your own pace. We’re here to help you understand what comes next.",
        imageUrl: "",
        imageAlt: "",
        buttonLabel: "Talk to an advisor",
        href: "/#book",
        visible: false,
      },
    ],
    faqsTitle: "A few helpful answers",
    faqs: [
      {
        question: "Where do I start?",
        answer:
          "Book a free first conversation. Tell us a little about your goals and we’ll help you identify the next steps.",
      },
      {
        question: "Can I speak to someone before choosing a country?",
        answer:
          "Yes. You don’t need a destination or course in mind. We can help you compare your options.",
      },
      {
        question: "Do you help with applications?",
        answer:
          "We can help you prepare and organise your applications. Speak with an advisor about the support available for your chosen path.",
      },
      {
        question: "Do you help with college admissions in India?",
        answer:
          "Yes. We help you explore undergraduate and postgraduate courses, compare colleges, and prepare your applications. Final admission decisions remain with each institution.",
      },
      {
        question: "Can you help my business with marketing?",
        answer:
          "Yes. Our digital marketing services cover strategy, search, social, content, and campaigns. We’ll agree the right scope for your business.",
      },
      {
        question: "What does the first consultation cost?",
        answer:
          "The first conversation is free. Any ongoing service fees, third-party costs, and deliverables will be discussed before you commit to further work.",
      },
    ],
  },
  contact: {
    title: "Let’s plan your next step.",
    description:
      "A new course, a new country, or a new direction for your brand. Tell us what you have in mind. We’ll help you find a starting point.",
    formTitle: "Book a free consultation",
    submitLabel: "Send enquiry",
    privacyText: "We’ll only use your details to follow up about your enquiry.",
    successMessage:
      "Thank you. We’ve received your enquiry and will be in touch soon.",
    goals: [
      "Study abroad",
      "Work abroad",
      "Domestic Study",
      "Digital marketing",
      "Not sure yet",
    ],
  },
  study: {
    ...pathways.study,
    imageUrl: "/images/study-abroad.webp",
    imageAlt: "Graduates celebrating their next chapter together",
    introTitle: "Where would you like to study?",
    introDescription:
      "Explore a destination and choose a subject that interests you. We’ll help you research the course, institution and practical details that fit your plans.",
    stepsTitle: "Support at every step",
    steps: [
      {
        title: "Understand your goals",
        description:
          "Discuss your subjects, qualifications, budget and preferred timeline. Start with your questions, even if you haven’t chosen a destination.",
      },
      {
        title: "Build your shortlist",
        description:
          "Compare course modules, entry requirements, location and costs. Focus on the institutions and programmes that make sense for you.",
      },
      {
        title: "Prepare your application",
        description:
          "Organise documents and deadlines, work through the application requirements, and understand the steps to take when an offer arrives.",
      },
    ],
  },
  work: {
    ...pathways.work,
    imageUrl: "/images/work-abroad.webp",
    imageAlt: "A team collaborating on projects with their laptops",
    introTitle: "Where could your experience take you?",
    introDescription:
      "Explore destinations and areas of work, then discuss a focused search plan. The examples below are starting points for research, rather than current vacancies.",
    stepsTitle: "A practical plan for your career",
    steps: [
      {
        title: "Choose your direction",
        description:
          "Review your experience, transferable skills and preferred roles. Decide which destinations and employers are worth researching.",
      },
      {
        title: "Prepare your profile",
        description:
          "Present your achievements clearly in your CV and professional profile. Prepare examples of your work for applications and interviews.",
      },
      {
        title: "Build your search plan",
        description:
          "Create a realistic application and networking routine. Keep track of opportunities, follow-ups and what you learn from each conversation.",
      },
    ],
  },
  pages: [
    {
      slug: "about",
      title: "About EduVision",
      description: "Personal guidance for your education and career.",
      visible: false,
      sections: [
        {
          title: "Here for your next step",
          description:
            "We help you explore your options and make informed decisions.",
          imageUrl: "",
          imageAlt: "",
          buttonLabel: "Get in touch",
          href: "/#book",
          visible: true,
        },
      ],
    },
  ],
};

export type SiteContent = typeof defaultContent;
export type ContentSection = SiteContent["home"]["sections"][number];

// Keep previously published content compatible with the current service offering.
export function withContentDefaults(content: SiteContent): SiteContent {
  const current = { ...content };
  Reflect.deleteProperty(current, "trade");
  const domesticLabel = (label: string) =>
    /^(study in india|domestic admissions in india)$/i.test(label)
      ? "Domestic Study"
      : label;
  const domesticHref = (href: string) =>
    href.replace(/^\/study-in-india(?=[?#]|$)/, "/domestic-study");
  const retiredLink = (href: string) =>
    /^\/trade-marketing(?:[?#]|$)/.test(href);
  const legacyNavigation =
    !content.india?.focusAreas ||
    content.india.focusAreas.some((area) => area.courses === undefined);
  const navigation = content.brand.navigation
    .filter((link) => !retiredLink(link.href))
    .map((link) => ({
      ...link,
      label: domesticLabel(link.label),
      href: domesticHref(link.href),
    }));
  if (legacyNavigation)
    for (const link of defaultContent.brand.navigation) {
      if (!navigation.some((item) => item.href === link.href))
        navigation.push({ ...link });
    }
  const india = { ...structuredClone(agencyContent.india), ...content.india };
  india.eyebrow = /^(Study in India|Domestic admissions.*)$/i.test(
    india.eyebrow,
  )
    ? agencyContent.india.eyebrow
    : india.eyebrow;
  india.focusAreas = india.focusAreas.map((area, index) => ({
    ...area,
    courses:
      area.courses ??
      structuredClone(
        agencyContent.india.focusAreas.find((item) => item.title === area.title)
          ?.courses ??
          agencyContent.india.focusAreas[index]?.courses ??
          [],
      ),
  }));
  const growth = {
    ...structuredClone(defaultContent.home.growth),
    ...content.home.growth,
  };
  Reflect.deleteProperty(growth, "tradeTitle");
  Reflect.deleteProperty(growth, "tradeDescription");
  if (growth.description.includes("on-ground marketing"))
    growth.description = defaultContent.home.growth.description;
  const indiaFeature = {
    ...structuredClone(defaultContent.home.indiaFeature),
    ...content.home.indiaFeature,
  };
  indiaFeature.eyebrow = domesticLabel(indiaFeature.eyebrow);
  if (indiaFeature.buttonLabel === "Explore admissions in India")
    indiaFeature.buttonLabel = defaultContent.home.indiaFeature.buttonLabel;
  return {
    ...current,
    about: content.about ?? structuredClone(agencyContent.about),
    india,
    marketing: {
      ...structuredClone(agencyContent.marketing),
      ...content.marketing,
    },
    testimonials:
      content.testimonials ?? structuredClone(agencyContent.testimonials),
    brand: {
      ...content.brand,
      logoUrl: content.brand.logoUrl ?? "",
      whatsappNumber: content.brand.whatsappNumber ?? "",
      socialLinks:
        content.brand.socialLinks ??
        structuredClone(defaultContent.brand.socialLinks),
      navigation,
    },
    contact: {
      ...content.contact,
      goals: [
        ...new Set(
          content.contact.goals
            .filter((goal) => goal !== "Trade marketing")
            .map(domesticLabel),
        ),
      ],
    },
    home: {
      ...content.home,
      growth,
      indiaFeature,
      hero: {
        ...content.home.hero,
        imageUrl:
          content.home.hero.imageUrl ===
          "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85"
            ? defaultContent.home.hero.imageUrl
            : content.home.hero.imageUrl,
      },
      faqs: content.home.faqs.map((faq) => ({
        ...faq,
        answer: faq.answer.replace(
          " Trade marketing focuses on retail visibility, channel support, and on-ground activations.",
          "",
        ),
      })),
      services: content.home.services
        .filter((service) => !retiredLink(service.href))
        .map((service) => {
          const href =
            service.href === "/?section=study-in-india#book"
              ? "/domestic-study"
              : service.href === "/?section=digital-marketing#book"
                ? "/digital-marketing"
                : domesticHref(service.href);
          const original = defaultContent.home.services.find(
            (item) => item.href === href,
          );
          return {
            ...service,
            title: domesticLabel(service.title),
            href,
            imageUrl: service.imageUrl ?? original?.imageUrl ?? "",
            imageAlt: service.imageAlt ?? original?.imageAlt ?? "",
          };
        }),
    },
    study: {
      ...content.study,
      imageUrl: content.study.imageUrl ?? defaultContent.study.imageUrl,
      imageAlt: content.study.imageAlt ?? defaultContent.study.imageAlt,
    },
    work: {
      ...content.work,
      imageUrl: content.work.imageUrl ?? defaultContent.work.imageUrl,
      imageAlt: content.work.imageAlt ?? defaultContent.work.imageAlt,
    },
  };
}

export function safeHref(value: string) {
  return /^(\/(?![/\\])|#[\w-]|https:\/\/|mailto:|tel:)/i.test(value) &&
    !/[\s\\\u0000-\u001f]/.test(value)
    ? value
    : "/#book";
}

export function socialHref(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      !/\s/.test(value)
      ? url.href
      : "";
  } catch {
    return "";
  }
}

export function whatsappHref(value: string) {
  if (!/^\+?[1-9][\d ()-]{6,24}$/.test(value)) return "";
  const digits = value.replace(/\D/g, "");
  return /^[1-9]\d{6,14}$/.test(digits) ? `https://wa.me/${digits}` : "";
}

export function safeImage(value: string) {
  if (!value) return "";
  if (
    /^\/images\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.(jpg|jpeg|png|webp)$/i.test(value)
  )
    return value;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

// Validate stored data as well as editor input before it reaches public components.
export function validateContent(value: unknown): string[] {
  const errors: string[] = [];
  function walk(current: unknown, template: unknown, path: string) {
    if (
      current === undefined &&
      /^Website\.(about|india|marketing|testimonials)$/.test(path)
    )
      return;
    if (
      current === undefined &&
      /^Website\.home\.(growth|indiaFeature)$/.test(path)
    )
      return;
    if (
      current === undefined &&
      /^Website\.(india|marketing)\.(focusTitle|focusDescription|focusAreas|faqsTitle|faqs)$/.test(
        path,
      )
    )
      return;
    if (
      current === undefined &&
      /^Website\.india\.focusAreas \d+\.courses$/.test(path)
    )
      return;
    if (path === "Website.brand.logoUrl" && current === undefined) return;
    if (
      /^Website\.brand\.(whatsappNumber|socialLinks)$/.test(path) &&
      current === undefined
    )
      return;
    if (
      current === undefined &&
      /^Website\.(home\.services \d+|study|work)\.(imageUrl|imageAlt)$/.test(
        path,
      )
    )
      return;
    if (Array.isArray(template)) {
      if (!Array.isArray(current) || current.length > 50) {
        errors.push(`${path}: use a list with at most 50 items.`);
        return;
      }
      current.forEach((item, index) =>
        walk(item, template[0], `${path} ${index + 1}`),
      );
    } else if (template !== null && typeof template === "object") {
      if (!current || typeof current !== "object" || Array.isArray(current)) {
        errors.push(`${path}: missing content.`);
        return;
      }
      for (const [key, field] of Object.entries(template))
        walk(
          (current as Record<string, unknown>)[key],
          field,
          `${path}.${key}`,
        );
    } else if (typeof current !== typeof template) {
      errors.push(`${path}: invalid value.`);
    } else if (typeof current === "string") {
      if (current.length > 5000)
        errors.push(`${path}: keep text under 5,000 characters.`);
      if (
        /\.(title|label|name|country|question|slug|buttonLabel|linkLabel|contactLabel|submitLabel|formTitle)$/.test(
          path,
        ) &&
        !current.trim() &&
        !/^Website\.(about\.team|testimonials\.items) \d+\.name$/.test(path)
      )
        errors.push(`${path}: add text.`);
      if (/\.(sourceUrl|mapUrl)$/.test(path) && current && !socialHref(current))
        errors.push(`${path}: use a valid https:// link or leave blank.`);
      if (/^Website\.brand\.socialLinks \d+\.href$/.test(path)) {
        if (current && !socialHref(current))
          errors.push(
            `${path}: use a valid https:// profile URL, or leave blank to hide it.`,
          );
      } else if (path.endsWith(".href") && safeHref(current) !== current)
        errors.push(
          `${path}: use a site path, https://, mailto:, or tel: link without spaces.`,
        );
      if (path.endsWith(".whatsappNumber") && current && !whatsappHref(current))
        errors.push(
          "WhatsApp: enter a phone number with country code (7–15 digits), or leave blank to hide the button.",
        );
      if (
        (path.endsWith(".imageUrl") || path.endsWith(".logoUrl")) &&
        current &&
        !safeImage(current)
      )
        errors.push(
          `${path}: use a secure https:// image URL or a bundled /images/ file.`,
        );
      if (path.endsWith(".country") && current.length > 80)
        errors.push(`${path}: keep country names under 80 characters.`);
      if (
        /\.interests \d+$/.test(path) &&
        (!current.trim() || current.length > 120)
      )
        errors.push(`${path}: use 1–120 characters.`);
    }
  }
  walk(value, defaultContent, "Website");
  if (errors.length) return errors;
  const content = withContentDefaults(value as SiteContent);
  for (const member of content.about.team) {
    if (
      member.visible &&
      (!member.name.trim() || !member.role.trim() || !member.bio.trim())
    )
      errors.push(
        "Team: add a real name, role, and biography before showing a profile.",
      );
  }
  for (const item of content.testimonials.items) {
    if (
      item.visible &&
      (!item.name.trim() ||
        !item.quote.trim() ||
        !item.detail.trim() ||
        !item.consentConfirmed)
    )
      errors.push(
        "Testimonials: add the person's name, context, quote, and confirm permission before showing a story.",
      );
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(content.brand.email))
    errors.push("Brand: enter a valid contact email.");
  if (
    !content.contact.goals.length ||
    content.contact.goals.some((goal) => !goal.trim() || goal.length > 100)
  )
    errors.push(
      "Enquiry options: add at least one option; use 1–100 characters each.",
    );
  if (new Set(content.contact.goals).size !== content.contact.goals.length)
    errors.push("Enquiry options must be unique.");
  for (const kind of ["study", "work"] as const) {
    if (!content[kind].countries.length)
      errors.push(`${kind}: keep at least one destination.`);
    const names = content[kind].countries.map((item) =>
      item.country.trim().toLowerCase(),
    );
    if (new Set(names).size !== names.length)
      errors.push(`${kind}: destination names must be unique.`);
    for (const country of content[kind].countries) {
      if (!country.interests.length)
        errors.push(`${country.country}: add at least one course or role.`);
      if (new Set(country.interests).size !== country.interests.length)
        errors.push(`${country.country}: course or role names must be unique.`);
    }
  }
  const slugs = content.pages.map((page) => page.slug);
  if (new Set(slugs).size !== slugs.length)
    errors.push("Pages: each page needs a unique address.");
  if (slugs.some((slug) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)))
    errors.push("Page addresses: use lowercase letters, numbers, and hyphens.");
  for (const section of [
    content.home.hero,
    ...content.home.services,
    content.study,
    content.work,
    content.about,
    content.india,
    content.marketing,
    ...content.about.team,
    ...content.testimonials.items,
    ...content.home.sections,
    ...content.pages.flatMap((page) => page.sections),
  ]) {
    if (section.imageUrl && !section.imageAlt?.trim())
      errors.push("Images: add alternative text describing each image.");
  }
  for (const kind of ["india", "marketing"] as const) {
    if (content[kind].focusAreas.some((item) => item.title.length > 120))
      errors.push(
        `${kind}: keep focus area titles under 120 characters for enquiries.`,
      );
  }
  for (const area of content.india.focusAreas) {
    if (area.courses.some((course) => !course.trim() || course.length > 120))
      errors.push("Domestic courses: use 1–120 characters.");
    if (new Set(area.courses).size !== area.courses.length)
      errors.push("Domestic courses must be unique within each subject area.");
  }
  if (new TextEncoder().encode(JSON.stringify(value)).length > 700_000)
    errors.push("Content is too large. Shorten text or remove unused items.");
  return errors;
}
