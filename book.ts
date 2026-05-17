export type BookCategory = 'business' | 'psychology' | 'productivity' | 'finance';
export type Book = {
  id: string; title: string; author: string; cover_url: string; category: BookCategory;
  summary_text: string; key_takeaways: string[]; action_steps: string[]; created_at?: string;
};
