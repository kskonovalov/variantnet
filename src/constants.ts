import type { ColumnData } from "./types";

export const COLUMNS_DATA: ColumnData[] = [
  {
    title: "Last week",
    cards: [
      {
        title: "Fix login redirect",
        description:
          "Users sometimes land on / after OAuth instead of /dashboard.",
        tags: ["bug", "auth"],
        avatars: [
          "https://i.pravatar.cc/64?img=12",
          "https://i.pravatar.cc/64?img=32",
        ],
      },
      {
        title: "Refactor API client",
        description: "Unify fetch wrapper + error handling and retries.",
        tags: ["tech-debt", "frontend"],
        avatars: ["https://i.pravatar.cc/64?img=5"],
      },
    ],
  },
  {
    title: "This week",
    cards: [
      {
        title: "Board UI v1",
        description: "Columns + cards + basic spacing. No drag & drop yet.",
        tags: ["ui", "react"],
        avatars: [
          "https://i.pravatar.cc/64?img=15",
          "https://i.pravatar.cc/64?img=20",
        ],
      },
      {
        title: "Add tag filters",
        description: "Filter cards by tag and persist in URL query params.",
        tags: ["feature", "filters"],
        avatars: ["https://i.pravatar.cc/64?img=48"],
      },
      {
        title: "Write unit tests",
        description: "Cover Card and Column rendering; empty states.",
        tags: ["tests", "vitest"],
      },
    ],
  },
  {
    title: "Next week",
    cards: [
      {
        title: "Drag & drop",
        description: "Move cards between columns (dnd-kit).",
        tags: ["feature", "dnd"],
        avatars: ["https://i.pravatar.cc/64?img=7"],
      },
      {
        title: "Card details modal",
        description: "Open card, edit title/desc/tags, assign people.",
        tags: ["ux", "modal"],
        avatars: [
          "https://i.pravatar.cc/64?img=22",
          "https://i.pravatar.cc/64?img=28",
        ],
      },
    ],
  },
];
