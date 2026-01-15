import type { ColumnData } from "./types";

export const COLUMNS_DATA: ColumnData[] = [
  {
    title: "Last week",
    cards: [
      {
        title: "Review scope",
        description: "Review #390.",
        tags: ["Due 4/11", "Design"],
      },
      {
        title: "Team retro",
      },
    ],
  },
  {
    title: "This week",
    cards: [
      {
        title: "Usability test",
        description: "Research questions with Caring.",
        tags: ["Research"],
        avatars: ["/assets/images/avatar1.png", "/assets/images/avatar2.png"],
      },
      {
        title:
          "Some extremely long title extremely extremely extremely whythisspecifictitleisneededandwhyitissomuchverylong",
        description:
          "Make filterable cards (by tag, assignee, etc). Use Fuse.js? Also add search bar. whythisspecifictitleisneededandwhyitissomuchverylong See how Trello does it. Consider performance. Also consider UX. Also consider design.",
        tags: [
          "feature",
          "filters",
          "longtagname",
          "ux",
          "design",
          "performance",
          "researchoranotherreeeeeearschhhveryveryveryverylong",
        ],
        avatars: [
          "https://i.pravatar.cc/64?img=1",
          "https://i.pravatar.cc/64?img=2",
          "https://i.pravatar.cc/64?img=3",
          "https://i.pravatar.cc/64?img=4",
          "https://i.pravatar.cc/64?img=5",
          "https://i.pravatar.cc/64?img=6",
          "https://i.pravatar.cc/64?img=7",
          "https://i.pravatar.cc/64?img=8",
          "https://i.pravatar.cc/64?img=9",
          "https://i.pravatar.cc/64?img=10",
          "https://i.pravatar.cc/64?img=11",
          "https://i.pravatar.cc/64?img=12",
          "https://i.pravatar.cc/64?img=13",
          "https://i.pravatar.cc/64?img=14",
        ],
      },
    ],
  },
  {
    title: "Next week",
    cards: [
      {
        title: "Culture workshop",
        description: "Let’s build a great team.",
        tags: ["Due 24/11"],
        avatars: ["/assets/images/avatar1.png"],
      },
    ],
  },
];
