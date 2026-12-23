import type { FAQ } from "@/lib/schema";

export const siteFaqs: FAQ[] = [
  {
    question: "What is an immigration expert witness?",
    answer:
      "An immigration expert witness provides independent country condition, persecution, human rights, or linguistic identity evidence for immigration tribunals. Unlike advocates, expert witnesses owe a paramount duty to the tribunal, not the instructing party, under CPR Part 35 and Ikarian Reefer principles.",
  },
  {
    question: "What is CPR Part 35 in immigration appeals?",
    answer:
      "CPR Part 35 governs expert evidence and is applied by analogy in immigration tribunal proceedings. It establishes the expert's duty to the tribunal, report content requirements, and procedures for joint experts and oral evidence.",
  },
  {
    question: "What is the expert's duty to the tribunal?",
    answer:
      "Under Ikarian Reefer and CPR Part 35, an expert witness owes a paramount duty to the tribunal to provide independent, objective evidence, regardless of who instructs or pays them. The expert must assist the tribunal, not advocate for the instructing party.",
  },
  {
    question: "How does Practice Direction 2024 affect expert reports?",
    answer:
      // Replaced 23 Dec 2026: "The Immigration Tribunal Practice Direction 2024 sets mandatory requirements including a default 20-page report limit, report structure standards, independence requirements, and exchange deadlines. Longer reports require tribunal permission.",
      "The Immigration Tribunal Practice Direction 2024 sets mandatory requirements including a 20-page report limit, a list of required contents, a statement of duty to the tribunal and a statement of truth. Longer reports require tribunal permission. Deadlines come from the tribunal's directions in each case.",
  },
  {
    question: "What is the Adam Pipe 2025 guidance?",
    answer:
      // Replaced 23 Dec 2026: "The Adam Pipe expert report guide (October 2025) provides tribunal expectations on report structure, identifying assumptions and limitations, distinguishing expert opinion from assumed facts, and ensuring reports address the specific issues in the appeal.",
      "It is a practical guide, Expert Reports in the Immigration Tribunal, by barrister Adam Pipe of No.8 Chambers. It sets out the Practice Direction's rules on expert evidence alongside the leading cases. It is not issued by the tribunal and adds no rules of its own.",
  },
  {
    question: "Expert witness vs immigration expert report: what's the difference?",
    answer:
      "immigrationexpertwitnesses.com covers the witness role, qualifications, oral evidence, tribunal appearance, and CPR Part 35 duties. immigrationexpertreports.com covers report standards, report types, and CPIN framework. Witnesses may produce reports but also attend hearings and face cross-examination.",
  },
  {
    question: "When is oral evidence required at tribunal?",
    answer:
      "The tribunal may direct oral evidence where the expert's credibility, methodology, or specific findings are in dispute. Experts should be prepared to attend FTT or UT hearings unless specifically excused by the tribunal.",
  },
  {
    question: "How do I instruct under Legal Aid?",
    answer:
      "Obtain LAA prior authority before instructing the expert. Submit the expert's fee estimate, qualifications, specific issues for analysis, and explanation of necessity. Do not instruct the expert to begin work until authority is granted.",
  },
  {
    question: "Country condition witness vs persecution witness?",
    answer:
      "Country condition witnesses assess conditions on the ground, security, human rights, state protection. Persecution witnesses apply Refugee Convention methodology: nexus, well-founded fear, Convention grounds. Many cases require both.",
  },
  {
    question: "How do I find the right country expert witness?",
    answer:
      "Use the network directory to match the appellant's country and profile to jurisdiction-specific witness sites, Somalia Expert, Nigeria Expert, Pakistan Country Expert, Afghanistan Country Expert, and others.",
  },
  {
    question: "Can expert witnesses challenge Home Office CPINs?",
    answer:
      "Yes. Expert witnesses provide independent analysis with dated primary sources that may post-date or contradict CPIN findings. Tribunals regularly accept expert evidence challenging generic CPIN analysis on profile-specific or regional grounds.",
  },
  {
    question: "What are joint expert meetings?",
    answer:
      "Meetings between experts instructed by different parties to identify areas of agreement and disagreement, producing a joint statement that reduces hearing time and focuses cross-examination on genuinely disputed issues.",
  },
];
