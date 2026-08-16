/**
 * Blog / career-advice content for ResuMatch AI.
 * Structured content kept in-code (no markdown parser dependency).
 * Add new posts by appending to the array below.
 */

export interface BlogSection {
  heading?: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO date
  readTime: string;
  category: string;
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-beat-applicant-tracking-systems",
    title: "How to Beat Applicant Tracking Systems (ATS) in 2026",
    description:
      "Learn how ATS software filters resumes and the concrete steps you can take to ensure yours gets seen by a human recruiter.",
    date: "2026-07-20",
    readTime: "6 min read",
    category: "Resume Tips",
    sections: [
      {
        paragraphs: [
          "Most large companies now use Applicant Tracking Systems (ATS) to screen resumes before a human ever reads them. Studies suggest 75% of qualified applicants are rejected by automated filters before reaching a recruiter. The good news: ATS optimization is a learnable skill, not a lottery.",
        ],
      },
      {
        heading: "How ATS screening actually works",
        paragraphs: [
          "An ATS parses your resume into structured fields, then scores it against the job description using keyword matching. It looks for exact skills, job titles, and qualifications. If your resume doesn't mirror the language of the posting, it gets ranked low — regardless of your actual qualifications.",
        ],
      },
      {
        heading: "Match the job description keywords",
        paragraphs: [
          "The single highest-impact change is to mirror the exact keywords from the job posting. If the role asks for \"stakeholder management\" and your resume says \"managed clients,\" the ATS won't match them. Tailor each resume to the specific role.",
        ],
      },
      {
        heading: "Use a clean, parseable format",
        paragraphs: [
          "Avoid tables, text boxes, headers/footers, images, and multi-column layouts. ATS parsers struggle with these and may skip the content entirely. Use a single-column layout with standard section headings like Experience, Education, and Skills.",
        ],
      },
      {
        heading: "Quantify your impact",
        paragraphs: [
          "Replace vague bullets with measurable outcomes. \"Improved sales\" becomes \"Increased quarterly sales by 32% through a new lead-scoring system.\" Numbers are memorable to humans and add keyword density for machines.",
        ],
      },
      {
        heading: "The bottom line",
        paragraphs: [
          "ATS optimization is about alignment: use the job description as your checklist, keep the format simple, and quantify your results. Tools like ResuMatch AI automate the keyword-matching and rewriting so you can focus on the substance.",
        ],
      },
    ],
  },
  {
    slug: "resume-keywords-that-get-you-interviews",
    title: "The Resume Keywords That Actually Get You Interviews",
    description:
      "A data-driven look at which resume keywords matter most for technical, finance, and corporate roles — and how to find yours.",
    date: "2026-07-27",
    readTime: "5 min read",
    category: "Job Search",
    sections: [
      {
        paragraphs: [
          "Recruiters spend an average of 6–7 seconds on an initial resume scan. Keywords are what let both the ATS and the recruiter quickly confirm you're a fit. But not all keywords are equal.",
        ],
      },
      {
        heading: "Hard skills vs. soft skills",
        paragraphs: [
          "Hard skills (specific tools, languages, methodologies) are the strongest ATS signals — they're unambiguous and easy to match. Soft skills (\"team player,\" \"detail-oriented\") are table stakes and rarely differentiate you. Lead with hard skills.",
        ],
      },
      {
        heading: "Where to find your keywords",
        paragraphs: [
          "Your keywords live in the job description: the requirements, responsibilities, and preferred qualifications sections. Copy the exact phrasing — including acronyms — because that's what the ATS is searching for.",
        ],
      },
      {
        heading: "Industry-specific examples",
        paragraphs: [
          "For software roles, prioritize languages, frameworks, and cloud platforms (e.g., \"React,\" \"TypeScript,\" \"AWS\"). For finance, include modeling, analysis tools, and certifications (e.g., \"DCF modeling,\" \"Excel VBA,\" \"CFA\"). For corporate roles, emphasize processes and systems you've used.",
        ],
      },
      {
        heading: "Avoid keyword stuffing",
        paragraphs: [
          "Cramming keywords without context looks unnatural and can trigger rejection. Weave each keyword into an achievement bullet so it reads naturally while still registering with the parser.",
        ],
      },
    ],
  },
  {
    slug: "ai-cover-letters-dos-and-donts",
    title: "AI Cover Letters: The Do's and Don'ts",
    description:
      "How to use AI-generated cover letters without sounding generic — and when to personalize them further.",
    date: "2026-08-03",
    readTime: "4 min read",
    category: "Cover Letters",
    sections: [
      {
        paragraphs: [
          "AI can draft a solid cover letter in seconds, but a template-sounding letter can hurt more than help. The goal is to use AI as a starting point, then layer in genuine, role-specific detail.",
        ],
      },
      {
        heading: "Do: give the AI rich context",
        paragraphs: [
          "The quality of the output depends on the input. Provide the full job description and your tailored resume. The more specific the source material, the more specific the letter.",
        ],
      },
      {
        heading: "Do: personalize the opening",
        paragraphs: [
          "Replace generic openings like \"I'm writing to apply\" with a concrete hook: a relevant achievement, a shared connection, or a specific reason you're excited about the company.",
        ],
      },
      {
        heading: "Don't: let it sound robotic",
        paragraphs: [
          "Read the letter aloud. If any sentence sounds like it could apply to any candidate at any company, rewrite it. Recruiters spot generic AI phrasing quickly.",
        ],
      },
      {
        heading: "Don't: skip the proofread",
        paragraphs: [
          "AI occasionally introduces factual errors about your own experience. Verify every claim against your resume before sending.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
