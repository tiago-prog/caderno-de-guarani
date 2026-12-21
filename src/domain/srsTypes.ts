export type CardProgress = {
  cardId: string;
  state: "new" | "learning" | "review";
  level: number;
  dueDate: string | null;
  reviewCount: number;
  lapseCount: number;
  lastReviewedDate: string | null;
};
