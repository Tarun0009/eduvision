export type PathwayKind = "study" | "work";

export type Destination = {
  country: string;
  code: string;
  tagline: string;
  description: string;
  highlights: string[];
  interests: string[];
  examples: string[];
};

export const pathways: Record<PathwayKind, {
  label: string;
  title: string;
  eyebrow: string;
  description: string;
  cta: string;
  countries: Destination[];
}> = {
  study: {
    label: "Study abroad",
    title: "Find the course. Choose your future.",
    eyebrow: "Study abroad, with a clearer plan",
    description:
      "Compare countries, courses and universities around your interests and budget. Get practical support turning your options into a shortlist and preparing the next steps.",
    cta: "Explore study destinations",
    countries: [
      {
        country: "United Kingdom",
        code: "GB",
        tagline: "Centuries of learning. A future of possibilities.",
        description:
          "Explore globally recognised universities, a wide range of one-year master’s options, and student life shaped by cultures from around the world.",
        highlights: ["Undergraduate & postgraduate study", "Popular one-year master’s programmes", "University and course shortlisting"],
        interests: ["Business & management", "Data science & AI", "Computer science", "Engineering", "Public health"],
        examples: ["University of Manchester", "University of Edinburgh", "King’s College London"],
      },
      {
        country: "United States",
        code: "US",
        tagline: "Room to explore. Space to think bigger.",
        description:
          "Compare a broad choice of universities, flexible study options, research pathways, and campus communities across the country.",
        highlights: ["Undergraduate & postgraduate study", "Research and STEM pathways", "Scholarship and application planning"],
        interests: ["Computer science", "Business analytics", "Engineering", "Finance", "Life sciences"],
        examples: ["Arizona State University", "University of Illinois Chicago", "Northeastern University"],
      },
      {
        country: "Canada",
        code: "CA",
        tagline: "A welcoming place to learn and grow.",
        description:
          "Find a programme that fits your goals, explore vibrant student cities, and understand the practical steps involved in planning your studies.",
        highlights: ["College and university pathways", "Co-op and career-focused programmes", "Budget and application guidance"],
        interests: ["Business & management", "Computer science", "Health sciences", "Engineering", "Hospitality"],
        examples: ["University of Waterloo", "York University", "University of Calgary"],
      },
      {
        country: "Australia",
        code: "AU",
        tagline: "Big-sky thinking meets world-class learning.",
        description:
          "Explore welcoming study communities, career-focused degrees, and a wide range of subjects in Australia’s energetic cities.",
        highlights: ["Undergraduate & postgraduate study", "Practical, career-focused learning", "Course and city comparisons"],
        interests: ["Information technology", "Business", "Public health", "Engineering", "Environmental science"],
        examples: ["Monash University", "University of Queensland", "RMIT University"],
      },
      {
        country: "Germany",
        code: "DE",
        tagline: "A new perspective on education and opportunity.",
        description:
          "Discover a diverse academic landscape, strong technical programmes, and English-taught study options across Germany.",
        highlights: ["English-taught degree options", "Engineering and research pathways", "Application and document planning"],
        interests: ["Engineering", "Automotive & mobility", "Data science", "Business", "Renewable energy"],
        examples: ["Technical University of Munich", "RWTH Aachen University", "University of Freiburg"],
      },
      {
        country: "Ireland",
        code: "IE",
        tagline: "A close-knit community with a global outlook.",
        description:
          "Explore Ireland’s welcoming campuses, lively student cities, and programmes across technology, business, and the arts.",
        highlights: ["Undergraduate & postgraduate study", "Technology and business pathways", "Personalised course shortlisting"],
        interests: ["Technology", "Business analytics", "Pharmaceutical sciences", "Finance", "Arts & humanities"],
        examples: ["Trinity College Dublin", "University College Dublin", "University of Galway"],
      },
    ],
  },
  work: {
    label: "Work abroad",
    title: "A clearer plan for your career abroad.",
    eyebrow: "Your experience. More possibilities.",
    description:
      "Choose where to focus your job search and how to present your experience. Get practical guidance on your CV, professional profile, applications and interview preparation.",
    cta: "Explore career destinations",
    countries: [
      {
        country: "United Kingdom",
        code: "GB",
        tagline: "Bring your experience to a global hub.",
        description:
          "Explore roles across technology, finance, healthcare, and creative industries, and shape a focused job-search plan for the UK.",
        highlights: ["Role and market research", "CV and LinkedIn preparation", "Interview and application coaching"],
        interests: ["Software & technology", "Finance & accounting", "Healthcare", "Engineering", "Digital marketing"],
        examples: ["Software engineer", "Business analyst", "Project manager"],
      },
      {
        country: "Canada",
        code: "CA",
        tagline: "Find your next opportunity in a growing market.",
        description:
          "Map your experience to Canadian opportunities and prepare a practical approach to networking, applications, and interviews.",
        highlights: ["Career and location mapping", "Canadian-style CV guidance", "Networking and interview preparation"],
        interests: ["Technology", "Healthcare", "Engineering", "Finance", "Skilled trades"],
        examples: ["Data analyst", "Registered nurse", "Civil engineer"],
      },
      {
        country: "Australia",
        code: "AU",
        tagline: "Make your next move in a vibrant economy.",
        description:
          "Explore career directions across Australia and get help presenting your skills to employers with clarity and confidence.",
        highlights: ["Skills and role mapping", "Local CV and interview support", "Structured job-search planning"],
        interests: ["Information technology", "Healthcare", "Construction", "Education", "Hospitality"],
        examples: ["Cloud engineer", "Project coordinator", "Marketing specialist"],
      },
      {
        country: "Germany",
        code: "DE",
        tagline: "Put your expertise to work in Europe.",
        description:
          "Understand the roles, language expectations, and application conventions to consider when exploring German employers.",
        highlights: ["Industry and role research", "Application document guidance", "Interview preparation"],
        interests: ["Engineering", "Automotive", "Software", "Renewable energy", "Research"],
        examples: ["Mechanical engineer", "Product designer", "Research scientist"],
      },
      {
        country: "Ireland",
        code: "IE",
        tagline: "A new role in a connected, international community.",
        description:
          "Explore opportunities in Ireland’s internationally connected industries and prepare a confident, targeted application.",
        highlights: ["Career direction and employer research", "CV and LinkedIn review", "Interview practice"],
        interests: ["Technology", "Pharmaceuticals", "Finance", "Healthcare", "Customer success"],
        examples: ["Product manager", "Quality specialist", "Account executive"],
      },
      {
        country: "United Arab Emirates",
        code: "AE",
        tagline: "Build your next chapter in a fast-moving region.",
        description:
          "Explore a broad range of professional sectors and make a focused plan for presenting your experience to UAE employers.",
        highlights: ["Sector and employer shortlisting", "Role-focused CV and profile", "Interview and networking guidance"],
        interests: ["Business", "Technology", "Construction", "Hospitality", "Digital marketing"],
        examples: ["Operations manager", "Digital marketer", "Financial analyst"],
      },
    ],
  },
};

export function getDestination(kind: PathwayKind, country?: string) {
  const destinations = pathways[kind].countries;
  return destinations.find((destination) => destination.country === country) ?? destinations[0];
}

export function enquiryHref(kind: PathwayKind, country: string, interest: string) {
  const params = new URLSearchParams({
    section: `${kind}-abroad`,
    goal: `${kind === "study" ? "Study" : "Work"} abroad`,
    country,
    interest,
  });
  return `/?${params.toString()}#book`;
}
