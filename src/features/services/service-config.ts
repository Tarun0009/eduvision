export const serviceConfig = {
  india: {
    goal: "Domestic Study", section: "domestic-study", label: "Domestic Study",
    caption: "Undergraduate and postgraduate admissions in India.",
    note: "Course choices, college shortlists and application guidance.",
    focusLabel: "Choose a subject", focusEyebrow: "Your interests come first",
    focusCta: "Discuss this course",
    contact: { title: "Find your next step in India.", description: "Tell us about the subjects you enjoy and what you want from your college experience. We’ll help you work through your course and admission options." },
    processDescription: "Compare the details that matter to you, then work through the requirements for the courses and colleges on your shortlist.",
  },
  marketing: {
    goal: "Digital marketing", section: "digital-marketing", label: "Digital marketing",
    caption: "Search, social, websites and campaigns working together.",
    note: "A focused brief. An agreed scope. Progress you can review.",
    focusLabel: "Choose a business priority", focusEyebrow: "Start with the business need",
    focusCta: "Discuss this priority",
    contact: { title: "Let’s talk about your business.", description: "Share what you offer, who you want to reach and where you need support. We’ll discuss a focused starting point for your marketing." },
    processDescription: "Agree the audience, scope and measures before work begins. Review what is happening and decide what to improve next.",
  },
} as const;

export type ServiceKind = keyof typeof serviceConfig;
export type FocusArea = { title: string; description: string; courses?: string[] };
