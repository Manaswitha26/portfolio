export const projects = [
  {
    title: "Placement Round Planner",
    slug: "placement-round-planner",
    status: "Completed",
    description:
      "Finds the highest-priority combination of interviews a student can attend. Pinning a must-attend round shows how the selected interviews and total score change.",
    tech: ["JavaScript", "Node.js", "HTML", "CSS", "Dynamic Programming", "Binary Search"],
    highlights: [
      "Uses dynamic programming and binary search to recover the highest-priority schedule in O(n log n) time and O(n) space, including the list of rounds to attend.",
      "Verified both scheduling modes against exhaustive search on 500 generated schedules. All 1,000 scores matched, and every selection satisfied its time and attendance constraints.",
    ],
    benchmark: {
      label: "End-time comparisons on 2,000 fully overlapping rounds",
      backwardScan: 1999000,
      binarySearch: 19953,
    },
    // Add the direct repository and deployed-demo URLs when available.
    github: null,
    live: null,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000",
  },
  {
    title: "AI Research Assistant for PDFs",
    slug: "ai-research-assistant-for-pdfs",
    status: "In development",
    description:
      "A Python PDF question-answering assistant that retrieves passages relevant to a reader's question, with source references so readers can verify answers against the original document.",
    tech: ["Python", "Retrieval-Augmented Generation (RAG)"],
    highlights: [
      "Building a retrieval workflow to find relevant passages from uploaded PDFs.",
      "Working on source references that let readers check generated answers against the document.",
    ],
    github: null,
    live: null,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000",
  },
];
