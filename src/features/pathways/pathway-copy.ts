import type { PathwayKind } from "@/lib/pathway-data";

type PathwayCopy = {
  caption: string;
  note: string;
  processDescription: string;
  preparation: string[];
  scopeTitle: string;
  scope: string;
  faqsTitle: string;
  faqs: { question: string; answer: string }[];
  contact: { title: string; description: string };
};

/** Supporting editorial copy; destination and service content remain in site-content. */
export const pathwayCopy: Record<PathwayKind, PathwayCopy> = {
  study: {
    contact: { title: "Let’s talk about your study plans.", description: "Share your interests, current qualifications and the questions on your mind. We’ll help you find a useful starting point for your studies abroad." },
    caption: "Course choices, applications and the decisions in between.",
    note: "Undergraduate and postgraduate guidance, built around your plans.",
    processDescription: "A considered shortlist starts with your interests, academic background and budget. We’ll work through the practical details together.",
    preparation: ["Your current qualification and recent academic results", "Subjects you enjoy and any courses or countries on your shortlist", "An approximate budget and when you would like to start"],
    scopeTitle: "Know what you are choosing",
    scope: "We help you compare options and prepare your applications. Entry requirements, tuition fees, scholarship terms and deadlines should be checked directly with each institution. Admission decisions remain with the university or college.",
    faqsTitle: "Before you plan your studies",
    faqs: [
      { question: "Do I need to choose a country before we speak?", answer: "No. Start with your subject interests, qualifications, budget and preferred start date. We can help you decide which destinations are worth researching before you build a university shortlist." },
      { question: "How do we compare courses and universities?", answer: "Look at the actual course modules, entry requirements, teaching format, location and total cost. Your shortlist should reflect how you want to learn and what you want to do next, alongside the institution’s reputation." },
      { question: "Can you help me prepare an application?", answer: "We can help you organise the requirements and supporting documents for your chosen courses. Your advisor will confirm the support available, responsibilities and any fees before work begins." },
      { question: "Can we discuss scholarships and study costs?", answer: "Yes. Bring your approximate budget so we can discuss tuition, living costs and funding opportunities to research. Scholarships have their own eligibility criteria and deadlines; an award cannot be guaranteed." },
      { question: "What if I am still waiting for my results?", answer: "You can start exploring subjects and institutions using your current academic information. Any application or offer conditions will depend on the course and institution." },
    ],
  },
  work: {
    contact: { title: "Plan your next career move.", description: "Tell us about your experience and the roles you want to explore. We’ll discuss where to focus and how to prepare for your international job search." },
    caption: "A focused search starts with a clear professional story.",
    note: "Career guidance, CV preparation and interview support.",
    processDescription: "Turn a broad ambition into a manageable search: choose relevant roles, strengthen your profile and prepare for conversations with employers.",
    preparation: ["Your current CV or a summary of your work experience", "A few roles, industries or destinations you are considering", "Your qualifications, language skills and preferred timeline"],
    scopeTitle: "Practical support. Clear expectations.",
    scope: "Our support focuses on career planning and job-search preparation. Example roles are starting points for research, not advertised vacancies. Employers make hiring decisions; a job offer or work permission is not guaranteed.",
    faqsTitle: "Planning an international career",
    faqs: [
      { question: "Is this a job vacancy or placement service?", answer: "This page introduces our career guidance and preparation services. The roles shown are examples to research, not current vacancies. Talk to us about the support available for your background and goals." },
      { question: "Can you help with my CV and professional profile?", answer: "Yes. We can discuss how to present your experience, achievements and skills for the roles you want to pursue, alongside your professional profile and application approach." },
      { question: "What if I am unsure which country to consider?", answer: "Start with the work you want to do, your experience and your priorities. We can help you organise your research around relevant roles, language expectations, qualifications and practical constraints." },
      { question: "Do you offer interview preparation?", answer: "Interview preparation can cover explaining your experience, structuring examples of your work and preparing questions for an employer. Agree the format and scope with your advisor." },
      { question: "Will you guarantee an offer or a visa?", answer: "No. Hiring decisions are made by employers and permission to work is determined by the relevant authorities. Verify current requirements through official sources before making commitments." },
    ],
  },
};
