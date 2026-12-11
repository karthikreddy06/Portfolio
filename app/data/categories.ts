export const categories = ["AI Engineering", "Backend", "Data Analytics", "Machine Learning", "Full Stack"] as const;
export type Category = (typeof categories)[number];
